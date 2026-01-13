// tests/reset-db.ts
import { DataSource } from "typeorm";

export async function resetTestDatabase(ds: DataSource) {
  if (process.env.NODE_ENV !== "test") {
    throw new Error("resetTestDatabase called outside test environment");
  }

  console.log("Synchronizing test database...");

  // Just recreate schema based on entities
  await ds.synchronize();

  console.log("Test database is ready.");
}
