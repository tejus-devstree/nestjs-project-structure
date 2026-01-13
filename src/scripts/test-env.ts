import { ConfigService } from "@nestjs/config";
import { NestFactory } from "@nestjs/core";

import { AppModule } from "../app.module";

async function testEnv() {
  console.log("🧪 Testing environment configuration...");

  try {
    const app = await NestFactory.createApplicationContext(AppModule);
    const configService = app.get(ConfigService);

    const requiredVars = ["DATABASE_URL", "SUPER_ADMIN_EMAIL", "SUPER_ADMIN_PASSWORD", "SUPER_ADMIN_FIRST_NAME", "SUPER_ADMIN_LAST_NAME", "SUPER_ADMIN_PHONE"];

    console.log("📋 Environment Variables:");
    for (const varName of requiredVars) {
      const value = configService.get<string>(varName);
      if (varName === "SUPER_ADMIN_PASSWORD") {
        console.log(`   ${varName}: ${value ? "*".repeat(value.length) : "NOT SET"}`);
      } else {
        console.log(`   ${varName}: ${value || "NOT SET"}`);
      }
    }

    await app.close();
    console.log("✅ Test completed successfully");
  } catch (error) {
    console.error("❌ Test failed:", error);
  }
}

testEnv();
