#!/usr/bin/env node

/**
 * Usage:
 *   node scripts/gen-module.js users
 *   or with npm: npm run gen:module -- users
 */

const { execSync } = require("node:child_process");

const args = process.argv.slice(2);

if (!args[0]) {
  console.error("Please provide a module name, e.g., 'users'");
  process.exit(1);
}

const moduleName = args[0];
const path = `modules/${moduleName}`;

try {
  console.log(`Generating module: ${moduleName}...`);

  execSync(`nest g module ${path}`, { stdio: "inherit" });
  execSync(`nest g service ${path} --no-spec`, { stdio: "inherit" });
  execSync(`nest g controller ${path} --no-spec`, { stdio: "inherit" });

  console.log(`✅ Module '${moduleName}' generated successfully in src/${path}`);
} catch (err) {
  console.error("❌ Error generating module:", err.message);
  process.exit(1);
}
