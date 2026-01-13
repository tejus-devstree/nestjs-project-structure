/**
 * TypeORM Configuration for CLI
 * This file is used by TypeORM CLI commands for migrations
 *
 * The actual DataSource is defined in src/common/modules/database/datasource.ts
 * and shared between the application and CLI
 */
export { AppDataSource as default } from "./src/common/modules/database/datasource";
