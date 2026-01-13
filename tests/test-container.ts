import { MSSQLServerContainer, StartedMSSQLServerContainer } from "@testcontainers/mssqlserver";
import { DataSource } from "typeorm";
import * as Entities from "../src/common/modules/database/entities";

let container: StartedMSSQLServerContainer;
let dataSource: DataSource;

function getEntityClasses(): Function[] {
  const entities = Object.values(Entities).filter(
    (v: any) => typeof v === "function" && v.prototype && v.name !== "BaseEntity" && !v.name.includes("Fields") && !v.name.includes("Enum"),
  );
  console.log(`🔍 TestContainer: Found ${entities.length} entity classes`);
  return entities;
}

export async function setupTestContainer() {
  console.log("🚀 Starting TestContainer...");

  container = await new MSSQLServerContainer("mcr.microsoft.com/mssql/server:2022-CU13-ubuntu-22.04").acceptLicense().start();

  const host = container.getHost();
  const port = container.getMappedPort(1433);
  const username = "sa";
  const password = "Passw0rd";
  const database = "master";

  process.env.DATABASE_HOST = host;
  process.env.DATABASE_PORT = port.toString();
  process.env.DATABASE_USER = username;
  process.env.DATABASE_PASSWORD = password;
  process.env.DATABASE_NAME = database;

  console.log("✅ TestContainer started");
  console.log(`   📍 Host: ${host}:${port}`);
  console.log(`   🔗 DB: ${database}, User: ${username}`);
  console.log(`   ⚠️  Using TestContainer (NOT real database)`);
  console.log(`url: mssql://${username}:********@${host}:${port}/${database}`);

  dataSource = new DataSource({
    type: "mssql",
    host,
    port,
    username,
    password,
    database,
    options: { encrypt: false },
    synchronize: true,
    logging: false,
    entities: getEntityClasses(),
  });

  await dataSource.initialize();
  console.log("✅ TestContainer DB connected\n");
}

export async function teardownTestContainer() {
  console.log("\n🧹 Stopping TestContainer...");
  if (dataSource?.isInitialized) {
    await dataSource.destroy();
    console.log("   ✅ DataSource closed");
  }
  if (container) {
    await container.stop();
    console.log("   ✅ Container stopped");
  }
}

export function getDataSource() {
  if (!dataSource) {
    console.error("❌ DataSource not initialized!");
  }
  return dataSource;
}
