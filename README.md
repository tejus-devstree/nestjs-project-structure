# HomeWorth Backend

<div align="center">
<!--   
  <img src="docs/nestjs.png" alt="NestJS" height="60">
  <img src="docs/nodejs.png" alt="Node.js" height="60">
  <img src="docs/db.png" alt="Database" height="60">
  <img src="docs/swagger.png" alt="Swagger" height="60"> -->

**A robust, scalable backend API for company resource planning and management platform**

[![TypeScript](https://img.shields.io/badge/TypeScript-5.7+-blue.svg)](https://www.typescriptlang.org/)
[![NestJS](https://img.shields.io/badge/NestJS-11.0+-red.svg)](https://nestjs.com/)
[![Node.js](https://img.shields.io/badge/Node.js-22.0+-green.svg)](https://nodejs.org/)
[![MSSQL](https://img.shields.io/badge/MSSQL-2022+-blue.svg)](https://www.microsoft.com/en-us/sql-server/)

</div>

## 📖 Overview

HomeWorth Backend is a comprehensive NestJS-powered API for surveying properties. Built with modern TypeScript.

## 🚀 Key Features

## 🛠️ Technology Stack

### Core Framework

- **[NestJS](https://nestjs.com/)** - Progressive Node.js framework
- **[TypeScript](https://www.typescriptlang.org/)** - Type-safe JavaScript
- **[Node.js](https://nodejs.org/)** - JavaScript runtime

### Database & ORM

- **[MSSQL](https://www.microsoft.com/en-us/sql-server/)** - Microsoft SQL Server relational database
- **[TypeORM](https://typeorm.io/)** - TypeScript ORM with Active Record and Data Mapper patterns

### Development Tools

- **[Swagger](https://swagger.io/)** - API documentation
- **[ESLint](https://eslint.org/)** + **[Prettier](https://prettier.io/)** - Code quality
- **[Husky](https://typicode.github.io/husky/)** - Git hooks
- **[Jest](https://jestjs.io/)** - Testing framework

## 📁 Project Structure

```
src/
├── 📂 common/                  # Shared utilities and constants
│ ├── 📂 config/                # Environment configuration
│ ├── 📂 constants/             # Message codes and constants
│ ├── 📂 decorators/            # Custom decorators (ApiResponseDto)
│ ├── 📂 dtos/                  # Data Transfer Objects
│ ├── 📂 interceptors/          # Response transformation
│ ├── 📂 services/              # Shared services
│ └── 📂 utils/                 # Utility functions
│ └── 📂modules/                # Common NestJS Modules
|       └── 📂 database/        # Database module with TypeORM
│         └── 📂 entities/      # Database entities
├── 📂 modules/                 # Feature NestJS Modules
  ├── 📂 auth/                  # Authentication & authorization
  ├── 📂 users/                 # User and developer management
```

## 🚀 Quick Start

### Prerequisites

- **Node.js** 22.0+
- **pnpm** 10.15.0+
- **MSSQL** 2022+

### Installation

1. **Clone the repository**

2. **Install dependencies**

   ```bash
   pnpm install
   ```

3. **Environment Setup**

   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

4. **Database Setup**

   ```bash
   pnpm migration:run
   ```

5. **Start Development Server**
   ```bash
   pnpm start:dev
   ```

The server will start on `http://localhost:9500` with automatic environment validation and startup logs.

## 📝 Environment Variables

The application includes comprehensive environment validation with helpful error messages:

### Required Variables

- `DATABASE_URL` - MSSQL connection string
- `JWT_SECRET` - JWT signing secret

### Optional Variables

- `PORT` - Server port (default: 3000)
- `NODE_ENV` - Environment mode (default: development)

## 📚 API Documentation

Once the server is running, access the interactive API documentation:

- **Swagger UI**: `http://localhost:9500/api`
- **Scalar UI**: `http://localhost:9500/reference`

## 🗄️ Database

### Schema Management

The project uses TypeORM with a three-layer entity pattern for better organization and performance:

- **Fields Layer**: Column definitions extending BaseEntity
- **Base Layer**: Lightweight entities without relations (for fast queries)
- **Relations Layer**: Full entities with relationships (for complex queries)

```bash
# Development: Auto-synchronization enabled (tables auto-created)
pnpm start:dev

# Production: Use migrations
pnpm migration:generate -- -n MigrationName
pnpm migration:run
pnpm migration:revert
```

## 🔧 Available Scripts

```bash
# Development
pnpm start:dev          # Start with hot reload
pnpm start:debug        # Start with debugger

# Production
pnpm build              # Build for production
pnpm start:prod         # Start production server

# Code Quality
pnpm lint               # Run ESLint with auto-fix
pnpm format             # Format code with Prettier


# Database

# Generate migration
pnpm migration:gen src/common/modules/database/migrations/MigrationName

# Create empty migration
pnpm migration:create src/common/modules/database/migrations/MigrationName

# Run migrations
pnpm migration:run

# Revert migration
pnpm migration:revert

# Show migrations
pnpm migration:show

# Utilities
pnpm gen:module         # Generate new module scaffold
```

## 🏗️ Architecture Highlights

## 🔍 API Response Format

All API responses follow a standardized format:

```json
{
  "success": true,
  "statusCode": 200,
  "message": "Operation completed successfully",
  "data": {
    /* response data */
  },
  "metadata": {
    /* pagination info for lists */
  }
}
```
