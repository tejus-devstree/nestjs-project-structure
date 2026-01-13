import { SURVEY_STATUS } from "@common/constants/constants";
import { ApiPropertyOptional } from "@nestjs/swagger";
import { IsArray, IsEnum, IsNumber, IsOptional, IsString, Matches, Max, Min } from "class-validator";

export class CreateSurveyCaseSessionDto {
  @ApiPropertyOptional({
    description: "Client ID",
    example: "550e8400-e29b-41d4-a716-446655440000",
  })
  @IsOptional()
  @IsString()
  @Matches(/^[0-9A-Fa-f]{8}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{12}$/, {
    message: "lenderId must be a valid UUID format",
  })
  lenderId?: string;

  @ApiPropertyOptional({
    description: "User ID (auto-populated from authenticated user if not provided)",
    example: "550e8400-e29b-41d4-a716-446655440000",
  })
  @IsOptional()
  @IsString()
  @Matches(/^[0-9A-Fa-f]{8}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{12}$/, {
    message: "userId must be a valid UUID format",
  })
  userId?: string;

  @ApiPropertyOptional({
    description: "Current section ID",
    example: "SECTION_01",
  })
  @IsOptional()
  @IsString()
  currentSectionId?: string;

  @ApiPropertyOptional({
    description: "Session status",
    enum: SURVEY_STATUS,
    example: SURVEY_STATUS.ACTIVE,
    default: SURVEY_STATUS.ACTIVE,
  })
  @IsOptional()
  @IsEnum(SURVEY_STATUS)
  status?: SURVEY_STATUS;

  @ApiPropertyOptional({
    description: "Completed sections",
    example: ["SECTION_01", "SECTION_02"],
    type: [String],
  })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  completedSections?: string[];

  @ApiPropertyOptional({
    description: "Progress percentage (0-100)",
    example: 45.5,
    default: 0,
  })
  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(100)
  progressPercentage?: number;

  @ApiPropertyOptional({
    description: "Device ID",
    example: "DEVICE_12345",
  })
  @IsOptional()
  @IsString()
  deviceId?: string;
}
