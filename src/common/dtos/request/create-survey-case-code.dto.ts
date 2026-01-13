import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { IsNotEmpty, IsOptional, IsString, Matches, MaxLength } from "class-validator";

export class CreateSurveyCaseCodeDto {
  @ApiProperty({ description: "Session ID", example: "550e8400-e29b-41d4-a716-446655440000" })
  @IsNotEmpty({ message: "Session ID is required" })
  @Matches(/^[0-9A-Fa-f]{8}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{12}$/, {
    message: "Session ID must be a valid UUID",
  })
  sessionId: string;

  @ApiProperty({ description: "Code identifier", example: "total_score" })
  @IsNotEmpty({ message: "Code is required" })
  @IsString({ message: "Code must be a string" })
  @MaxLength(100, { message: "Code must not exceed 100 characters" })
  code: string;

  @ApiProperty({ description: "Computed value (can be any JSON type)", example: { score: 85, grade: "A" } })
  @IsNotEmpty({ message: "Value is required" })
  value: any;

  @ApiPropertyOptional({ description: "When the code was computed", example: "2024-01-01T10:00:00Z" })
  @IsOptional()
  @IsString({ message: "Computed at must be a string" })
  computedAt?: string;
}
