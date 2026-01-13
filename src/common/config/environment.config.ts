import { plainToInstance, Type } from "class-transformer";
import { IsNotEmpty, IsNumber, IsOptional, IsString, Max, Min, validateSync } from "class-validator";

export class EnvironmentVariables {
  // Database
  @IsString()
  @IsNotEmpty()
  DATABASE_URL: string;

  // JWT
  @IsString()
  @IsNotEmpty()
  JWT_SECRET: string;

  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(60)
  JWT_EXPIRES_IN?: number = 3600; // 1 hour default

  // Server
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(1000)
  @Max(65535)
  PORT?: number = 3000;

  @IsOptional()
  @IsString()
  NODE_ENV?: string = "development";

  // AWS S3
  @IsOptional()
  @IsString()
  AWS_ACCESS_KEY_ID?: string;

  @IsOptional()
  @IsString()
  AWS_SECRET_ACCESS_KEY?: string;

  @IsOptional()
  @IsString()
  AWS_REGION?: string;

  @IsOptional()
  @IsString()
  AWS_S3_BUCKET_NAME?: string;

  // CORS
  @IsOptional()
  @IsString()
  CORS_ORIGIN?: string = "*";

  // Rate Limiting
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(1)
  RATE_LIMIT_TTL?: number = 60000; // 1 minute

  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(1)
  RATE_LIMIT_MAX?: number = 100;

  // Stripe Configuration
  @IsString()
  @IsOptional()
  STRIPE_API_KEY?: string;

  @IsString()
  @IsOptional()
  STRIPE_PUBLISHABLE_KEY?: string;

  // Super Admin Configuration
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  SUPER_ADMIN_EMAIL?: string;

  @IsOptional()
  @IsString()
  @IsNotEmpty()
  SUPER_ADMIN_PASSWORD?: string;

  @IsOptional()
  @IsString()
  @IsNotEmpty()
  SUPER_ADMIN_FIRST_NAME?: string;

  @IsOptional()
  @IsString()
  @IsNotEmpty()
  SUPER_ADMIN_LAST_NAME?: string;

  @IsOptional()
  @IsString()
  @IsNotEmpty()
  SUPER_ADMIN_PHONE?: string;
}

export function validateEnvironment(config: Record<string, unknown>) {
  const validatedConfig = plainToInstance(EnvironmentVariables, config, {
    enableImplicitConversion: true,
  });

  const errors = validateSync(validatedConfig, {
    skipMissingProperties: false,
  });

  if (errors.length > 0) {
    const errorMessages = errors.map((error) => Object.values(error.constraints || {}).join(", ")).join("; ");
    throw new Error(`Environment validation failed: ${errorMessages}`);
  }

  return validatedConfig;
}
