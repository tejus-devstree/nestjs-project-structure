import dotenv from "dotenv";
dotenv.config({ path: ".env.test" });

import { Test } from "@nestjs/testing";
import { INestApplication, ValidationPipe } from "@nestjs/common";
import * as request from "supertest";
import { DataSource, DataSourceOptions } from "typeorm";
import { AppModule } from "../../src/app.module";
import { createAdminUser } from "../../src/scripts/seed-admin";
import { USER_ROLE } from "../../src/common/constants/constants";

jest.setTimeout(120_000);

describe("Auth E2E - Login Tests", () => {
  let app: INestApplication;
  let httpServer: any;
  let dataSource: DataSource;

  const adminEmail = process.env.TEST_ADMIN_EMAIL || "admin@homeworth.com";
  const adminPassword = process.env.TEST_ADMIN_PASSWORD || "Admin@123456";

  beforeAll(async () => {
    console.log("🧪 Using local test database:", process.env.DB_NAME);

    // Create test DataSource with dropSchema: true
    const testDataSourceOptions: DataSourceOptions = {
      type: "mssql",
      host: process.env.DB_HOST,
      port: parseInt(process.env.DB_PORT || "1433"),
      username: process.env.DB_USERNAME,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      options: {
        encrypt: true,
        trustServerCertificate: process.env.DB_TRUST_CERT === "true",
      },
      entities: [__dirname + "/../../src/**/*.entity.{ts,js}"],
      synchronize: true, // auto-sync entities
      dropSchema: true, // drop all tables at start
    };

    dataSource = new DataSource(testDataSourceOptions);
    await dataSource.initialize();
    console.log("✅ Test database schema dropped and recreated");

    // STEP 2: Boot Nest app (it will use the same DB with clean schema)
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleRef.createNestApplication();
    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
      }),
    );
    app.setGlobalPrefix("api/v1");
    await app.init();

    httpServer = app.getHttpServer();

    // STEP 3: Seed admin user
    await createAdminUser(dataSource, {
      email: adminEmail,
      password: adminPassword,
      fullName: "E2E Admin",
      phone: "+1234567890",
      role: USER_ROLE.SUPER_ADMIN,
    });

    console.log("✅ E2E app ready with admin user");
  });

  afterAll(async () => {
    if (dataSource?.isInitialized) await dataSource.destroy();
    if (app) await app.close();
    console.log("✅ E2E teardown complete");
  });

  describe("POST /api/v1/auth/login", () => {
    it("should login successfully with valid credentials", async () => {
      const res = await request(httpServer).post("/api/v1/auth/login").send({
        email: adminEmail,
        password: adminPassword,
      });

      expect(res.status).toBe(200);
      expect(res.body).toHaveProperty("accessToken");
      expect(res.body).toHaveProperty("refreshToken");
      expect(res.body).toHaveProperty("user");
      expect(res.body.user.email).toBe(adminEmail);
    });
  });
});
