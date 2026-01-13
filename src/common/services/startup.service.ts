import { EnvironmentVariables } from "@common/config/environment.config";
import { Injectable, Logger } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";

@Injectable()
export class StartupService {
  private readonly logger = new Logger(StartupService.name);

  constructor(private readonly configService: ConfigService<EnvironmentVariables>) {}

  displayStartupInfo(): boolean {
    this.displayAsciiArt();
    const hasErrors = this.displayEnvironmentInfo();
    this.displayServerInfo();

    if (hasErrors) {
      console.log("\x1b[31m%s\x1b[0m", "❌ Server cannot start due to missing required environment variables.");
      console.log("\x1b[33m%s\x1b[0m", "💡 Please check your .env file and ensure all required variables are set.");
      console.log("\x1b[33m%s\x1b[0m", "📝 See .env.example for reference.\n");
      return false; // Indicates the app should exit
    }

    return true; // Indicates the app can continue
  }

  private displayAsciiArt(): void {
    const asciiArt = `
 █████   █████                                   █████   ███   █████                     █████    █████     
░░███   ░░███                                   ░░███   ░███  ░░███                     ░░███    ░░███      
 ░███    ░███   ██████  █████████████    ██████  ░███   ░███   ░███   ██████  ████████  ███████   ░███████  
 ░███████████  ███░░███░░███░░███░░███  ███░░███ ░███   ░███   ░███  ███░░███░░███░░███░░░███░    ░███░░███ 
 ░███░░░░░███ ░███ ░███ ░███ ░███ ░███ ░███████  ░░███  █████  ███  ░███ ░███ ░███ ░░░   ░███     ░███ ░███ 
 ░███    ░███ ░███ ░███ ░███ ░███ ░███ ░███░░░    ░░░█████░█████░   ░███ ░███ ░███       ░███ ███ ░███ ░███ 
 █████   █████░░██████  █████░███ █████░░██████     ░░███ ░░███     ░░██████  █████      ░░█████  ████ █████
░░░░░   ░░░░░  ░░░░░░  ░░░░░ ░░░ ░░░░░  ░░░░░░       ░░░   ░░░       ░░░░░░  ░░░░░        ░░░░░  ░░░░ ░░░░░ 
    `;

    console.log("\x1b[36m%s\x1b[0m", asciiArt);
    console.log("\x1b[32m%s\x1b[0m", "🚀 HomeWorth Server Starting...\n");
  }

  private displayEnvironmentInfo(): boolean {
    const requiredKeys = ["DATABASE_URL", "JWT_SECRET"];

    const optionalKeys = [
      "PORT",
      "NODE_ENV",
      "JWT_EXPIRES_IN",
      "CORS_ORIGIN",
      "RATE_LIMIT_TTL",
      "RATE_LIMIT_MAX",
      "AWS_ACCESS_KEY_ID",
      "AWS_SECRET_ACCESS_KEY",
      "AWS_REGION",
      "AWS_S3_BUCKET_NAME",
    ];

    const availableKeys: string[] = [];
    const missingRequired: string[] = [];
    const availableOptional: string[] = [];

    // Check required keys
    for (const key of requiredKeys) {
      const value = this.configService.get(key as keyof EnvironmentVariables);

      if (value) {
        availableKeys.push(key);
      } else {
        missingRequired.push(key);
      }
    }
    // Check optional keys
    for (const key of optionalKeys) {
      const value = this.configService.get(key as keyof EnvironmentVariables);

      if (value !== undefined) {
        availableOptional.push(key);
      }
    }

    console.log("\x1b[33m%s\x1b[0m", "📋 Environment Variables Status:");
    console.log("═".repeat(60));

    // Display available environment variables in table format
    if (availableKeys.length > 0 || availableOptional.length > 0) {
      console.log("\x1b[32m%s\x1b[0m", "✅ Available Variables:");
      console.log("┌─────────────────────────────────┬────────────┐");
      console.log("│ Variable Name                   │ Status     │");
      console.log("├─────────────────────────────────┼────────────┤");

      for (const key of [...availableKeys, ...availableOptional]) {
        const isRequired = requiredKeys.includes(key);
        const status = isRequired ? "\x1b[32mRequired\x1b[0m" : "\x1b[36mOptional\x1b[0m";

        const paddedKey = key.padEnd(31, " ");

        console.log(`│ ${paddedKey} │ ${status}   │`);
      }
      console.log("└─────────────────────────────────┴────────────┘\n");
    }

    // Display missing required variables
    if (missingRequired.length > 0) {
      console.log("\x1b[31m%s\x1b[0m", "❌ Missing Required Variables:");
      console.log("┌─────────────────────────────────┬─────────────┐");
      console.log("│ Variable Name                   │ Status      │");
      console.log("├─────────────────────────────────┼─────────────┤");

      for (const key of missingRequired) {
        const paddedKey = key.padEnd(31, " ");
        console.log(`│ ${paddedKey} │ \x1b[31mMISSING\x1b[0m    │`);
      }

      console.log("└─────────────────────────────────┴────────────┘\n");
    }

    // Display missing optional variables (that have defaults)
    const allOptionalKeys = optionalKeys;
    const missingOptional = allOptionalKeys.filter((key) => !availableOptional.includes(key));

    // Return true if there are missing required variables (indicating errors)
    return missingRequired.length > 0;
  }

  private displayServerInfo(): void {
    const port = this.configService.get("PORT") || 3000;
    const nodeEnv = this.configService.get("NODE_ENV") || "development";

    console.log("\x1b[34m%s\x1b[0m", "🌟 Server Configuration:");
    console.log("═".repeat(40));
    console.log(`🔧 Environment: \x1b[36m${nodeEnv}\x1b[0m`);
    console.log(`🚪 Port: \x1b[36m${port}\x1b[0m`);
    console.log("═".repeat(40));
    console.log(`\x1b[32m✨ HomeWorth Server ready at: http://localhost:${port}\x1b[0m\n`);
    console.log(`\x1b[32m✨ HomeWorth Swagger UI ready at: http://localhost:${port}/api\x1b[0m\n`);
    console.log(`\x1b[32m✨ HomeWorth Scaler UI ready at: http://localhost:${port}/reference\x1b[0m\n`);
  }
}
