import { DataSource } from "typeorm";
import * as Entities from "../src/common/modules/database/entities";

export const TestDataSource = new DataSource({
  type: "mssql",
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT || 1433),
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,

  entities: Object.values(Entities).filter((v: any) => typeof v === "function"),

  synchronize: true, // ✅ OK ONLY IN TEST
  dropSchema: true, // ✅ Clears DB every run
  logging: false,

  options: {
    encrypt: false,
    trustServerCertificate: true,
  },
});
