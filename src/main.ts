// import "./tracing";

import { GlobalExceptionFilter } from "@common/filters/unified-exception.filter";
import { StartupService } from "@common/services/startup.service";
import { ValidationPipe } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import { DocumentBuilder, SwaggerModule } from "@nestjs/swagger";
import express, { Request, Response } from "express";
import fileUpload from "express-fileupload";
import { Logger, LoggerErrorInterceptor } from "nestjs-pino";

import { AppModule } from "./app.module";

async function bootstrap() {
  try {
    const app = await NestFactory.create(AppModule);
    app.useGlobalFilters(new GlobalExceptionFilter(process.env.DEBUG));
    app.enableCors();

    const startupService = app.get(StartupService);
    const canContinue = startupService.displayStartupInfo();

    if (!canContinue) {
      console.log("\x1b[31m%s\x1b[0m", "🛑 Exiting application...\n");
      process.exit(1);
    }

    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: false,
        transform: true,
        transformOptions: { enableImplicitConversion: true },
      }),
    );

    const config = new DocumentBuilder()
      .setTitle("HomeWorth API")
      .setDescription("API documentation for HomeWorth application")
      .setVersion("1.0")
      .addServer("/api/v1")
      .addTag("HomeWorth")
      .addBearerAuth(
        {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
        },
        "access-token",
      )
      .build();

    const document = SwaggerModule.createDocument(app, config);

    // Add tag groups for better organization
    document["x-tagGroups"] = [
      {
        name: "Authentication",
        tags: ["Auth"],
      },
      {
        name: "Users",
        tags: ["User Management", "Lenders"],
      },
      {
        name: "Surveys & Master Data",
        tags: ["Pages", "Sections", "Questions", "Answers", "Configs", "Code Definitions", "Config Change Histories"],
      },
      {
        name: "Survey Case",
        tags: ["Survey Cases", "Sessions", "Answers", "Codes", "Attachments", "Inbox"],
      },
    ];

    // Setup Swagger UI
    SwaggerModule.setup("api", app, document);

    // Setup Scalar API Reference (alternative approach)
    const httpAdapter = app.getHttpAdapter();
    httpAdapter.get("/reference", (req: Request, res: Response) => {
      res.send(`
<!doctype html>
<html>
  <head>
    <title>API Reference</title>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
  </head>
  <body>
    <script
      id="api-reference"
      data-url="/api-json"
      data-configuration='{"theme":"moon"}'></script>
    <script src="https://cdn.jsdelivr.net/npm/@scalar/api-reference"></script>
  </body>
</html> 
      `);
    });

    httpAdapter.get("/health_check", (req: Request, res: Response) => res.send());
    httpAdapter.get("/ping", (req: Request, res: Response) => res.json({ success: true, statusCode: 200, message: "pong" }));

    app.setGlobalPrefix("api/v1");
    app.useLogger(app.get(Logger));
    app.useGlobalInterceptors(new LoggerErrorInterceptor());

    // Increase JSON payload size limit
    app.use(express.json());
    app.use(express.urlencoded({ extended: true }));

    app.use(fileUpload({ limits: { fileSize: 20 * 1024 * 1024 }, abortOnLimit: true, createParentPath: true }));

    await app.listen(process.env.PORT ?? 3000);
  } catch (error) {
    console.log(error);
    console.log("\x1b[31m%s\x1b[0m", "\n❌ Critical Error during application startup:");
    console.log("═".repeat(50));
    console.log("\x1b[31m%s\x1b[0m", `💥 ${error.message}`);

    if (error.message.includes("Environment validation failed")) {
      console.log("\x1b[33m%s\x1b[0m", "\n💡 Environment validation failed. Please check:");
      console.log("\x1b[33m%s\x1b[0m", "   • Your .env file exists");
      console.log("\x1b[33m%s\x1b[0m", "   • All required variables are set");
      console.log("\x1b[33m%s\x1b[0m", "   • Variable values are valid (correct format, ranges)");
      console.log("\x1b[33m%s\x1b[0m", "   • See .env.example for reference");
    }

    console.log("\x1b[31m%s\x1b[0m", "\n🛑 Application startup failed. Exiting...\n");
    process.exit(1);
  }
}

process.on("SIGINT", () => {
  console.log("Application shutting down (SIGINT)...");
  process.exit(0);
});

process.on("SIGTERM", () => {
  console.log("Application shutting down (SIGTERM)...");
  process.exit(0);
});
bootstrap();
