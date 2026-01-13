#!/usr/bin/env node

/**
 * Migration Helper Script
 * Simplifies TypeORM migration commands
 *
 * Usage:
 *   node scripts/migration.js generate AddUserFields
 *   node scripts/migration.js create AddUserFields
 *   node scripts/migration.js run
 *   node scripts/migration.js revert
 *   node scripts/migration.js show
 */

const { execSync } = require("child_process");
const path = require("path");

const MIGRATIONS_PATH = "src/common/modules/database/migrations";

const command = process.argv[2];
const name = process.argv[3];

const commands = {
  generate: (name) => {
    if (!name) {
      console.error("❌ Error: Migration name is required");
      console.log("Usage: node scripts/migration.js generate <MigrationName>");
      process.exit(1);
    }
    const migrationPath = path.join(MIGRATIONS_PATH, name);
    console.log(`🔄 Generating migration: ${name}`);
    execSync(`npm run typeorm -- migration:generate ${migrationPath}`, { stdio: "inherit" });
  },

  create: (name) => {
    if (!name) {
      console.error("❌ Error: Migration name is required");
      console.log("Usage: node scripts/migration.js create <MigrationName>");
      process.exit(1);
    }
    const migrationPath = path.join(MIGRATIONS_PATH, name);
    console.log(`📝 Creating empty migration: ${name}`);
    execSync(`npm run typeorm -- migration:create ${migrationPath}`, { stdio: "inherit" });
  },

  run: () => {
    console.log("🚀 Running pending migrations...");
    execSync("npm run typeorm -- migration:run", { stdio: "inherit" });
  },

  revert: () => {
    console.log("⏪ Reverting last migration...");
    execSync("npm run typeorm -- migration:revert", { stdio: "inherit" });
  },

  show: () => {
    console.log("📋 Showing migration status...");
    execSync("npm run typeorm -- migration:show", { stdio: "inherit" });
  },

  help: () => {
    console.log(`
🔧 Migration Helper

Usage:
  npm run migration <command> [name]

Commands:
  generate <name>   Generate migration from entity changes
  create <name>     Create empty migration file
  run               Run all pending migrations
  revert            Revert the last migration
  show              Show migration status
  help              Show this help message

Examples:
  npm run migration generate AddUserFields
  npm run migration create CreateIndexes
  npm run migration run
  npm run migration revert
  npm run migration show

📁 Migrations are saved to: ${MIGRATIONS_PATH}
    `);
  },
};

if (!command || command === "help" || command === "--help" || command === "-h") {
  commands.help();
  process.exit(0);
}

if (!commands[command]) {
  console.error(`❌ Error: Unknown command "${command}"`);
  commands.help();
  process.exit(1);
}

try {
  commands[command](name);
} catch (error) {
  console.error("❌ Migration command failed");
  process.exit(1);
}
