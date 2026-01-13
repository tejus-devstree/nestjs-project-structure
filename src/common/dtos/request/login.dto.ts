import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { IsEmail, IsNotEmpty, IsOptional, IsString, Length } from "class-validator";

export class LoginDto {
  @ApiProperty({ example: "eyJhbGciOiJIUzI1NiIsInR5cCI6..." })
  @IsString()
  entraToken: string;

  @ApiPropertyOptional({
    example: "device-uuid-12345",
    description: "Unique device identifier",
  })
  @IsString()
  @IsOptional()
  deviceId?: string;

  @ApiPropertyOptional({
    example: { platform: "ios", version: "15.0", model: "iPhone 13" },
    description: "Device information",
    type: Object,
  })
  @IsOptional()
  deviceInfo?: Record<string, any>;
}
