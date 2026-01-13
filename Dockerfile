# ============================================================================
# STAGE 1: Base - Common base image with pnpm installed
# ============================================================================
FROM node:22-slim AS base

RUN npm install -g pnpm

# ============================================================================
# STAGE 2: Dependencies - Install production dependencies
# ============================================================================
FROM base AS dependencies

WORKDIR /app

# Copy only package files first
COPY package.json pnpm-lock.yaml ./

# Install production dependencies only (ignore prepare script for husky)
RUN pnpm install --frozen-lockfile --prod --ignore-scripts

# ============================================================================
# STAGE 3: Build - Compile TypeScript to JavaScript
# ============================================================================
FROM base AS builder

WORKDIR /app

# Copy package files
COPY package.json pnpm-lock.yaml ./

# Install all dependencies (including devDependencies), skip husky prepare
RUN pnpm install --frozen-lockfile --ignore-scripts

# Copy source files
COPY . .

# Build the application
RUN pnpm run build

# ============================================================================
# STAGE 4: Production - Minimal runtime image
# ============================================================================
FROM node:22-slim AS production

WORKDIR /app

# Install dumb-init for proper signal handling
RUN apt-get update && apt-get install -y --no-install-recommends dumb-init && \
    rm -rf /var/lib/apt/lists/*

# Create non-root user for security
RUN groupadd -g 1001 nodejs && \
    useradd -u 1001 -g nodejs -s /bin/bash -m nestjs

# Copy production dependencies from dependencies stage
COPY --from=dependencies --chown=nestjs:nodejs /app/node_modules ./node_modules

# Copy built application from builder stage
COPY --from=builder --chown=nestjs:nodejs /app/dist ./dist
COPY --from=builder --chown=nestjs:nodejs /app/package.json ./package.json

# Switch to non-root user
USER nestjs

# Expose port (update if different)
EXPOSE 9500

# Health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
    CMD node -e "require('http').get('http://localhost:9500/ping', (r) => {if (r.statusCode !== 200) throw new Error(r.statusCode)})"
# Use dumb-init to handle signals properly
ENTRYPOINT ["dumb-init", "--"]

# Start application
CMD ["node", "dist/main"]
