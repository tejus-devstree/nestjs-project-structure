import { config } from "dotenv";
import { join } from "path";
import { DataSource, DataSourceOptions } from "typeorm";

import * as Entities from "./entities";

// Load environment variables
config();

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL is not defined in environment variables");
}

/**
 * Get all entity classes from the entities module
 * This ensures TypeORM can find them regardless of glob pattern issues
 */
function getEntityClasses(): Function[] {
  const entityClasses: Function[] = [];

  // Extract all exported entity classes
  for (const key in Entities) {
    const exported = (Entities as any)[key];
    if (typeof exported === "function" && exported.prototype) {
      if (key !== "BaseEntity" && !key.includes("Fields") && !key.includes("Enum")) {
        entityClasses.push(exported);
      }
    }
  }

  console.log(`🔍 Found ${entityClasses.length} entity classes`);
  return entityClasses;
}

export const dataSourceOptions: DataSourceOptions = {
  type: "mssql",
  url: process.env.DATABASE_URL,

  // Use explicit entity classes to avoid glob pattern issues with ts-node
  entities: getEntityClasses(),

  // Migration paths
  migrations: [join(__dirname, "migrations", "*{.ts,.js}")],

  // Migration settings
  migrationsTableName: "typeorm_migrations",
  migrationsRun: true,
  synchronize: false,

  options: {
    encrypt: true,
    trustServerCertificate: true,
  },

  // Logging
  logging: process.env.NODE_ENV === "development" ? ["error", "warn", "schema"] : ["error"],

  // Connection pool settings
  extra: {
    max: 10, // Maximum number of connections in the pool
    min: 2, // Minimum number of connections in the pool
    idleTimeoutMillis: 30000, // Close idle connections after 30 seconds
    connectionTimeoutMillis: 10000, // Connection timeout
  },
};

/**
 * DataSource instance for TypeORM CLI
 * Used for running migrations via CLI commands
 */
export const AppDataSource = new DataSource(dataSourceOptions);

/**
 * Initialize the DataSource
 * This is called by TypeORM CLI
 */
if (require.main === module) {
  AppDataSource.initialize()
    .then(() => {
      console.log("✅ Data Source has been initialized successfully!");
      // Exit after logging
      process.exit(0);
    })
    .catch((error) => {
      console.error("❌ Error during Data Source initialization:", error);
      process.exit(1);
    });
}
