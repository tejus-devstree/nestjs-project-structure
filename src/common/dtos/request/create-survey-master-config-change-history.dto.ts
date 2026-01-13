import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { IsNotEmpty, IsOptional, IsString, Matches } from "class-validator";

export class CreateSurveyMasterConfigChangeHistoryDto {
  @ApiProperty({
    description: "Survey master config ID",
    example: "550e8400-e29b-41d4-a716-446655440000",
  })
  @IsNotEmpty()
  @IsString()
  @Matches(/^[0-9A-Fa-f]{8}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{12}$/, {
    message: "surveyMasterConfigId must be a valid UUID format",
  })
  surveyMasterConfigId: string;

  @ApiProperty({
    description: "Version number",
    example: "1.0.1",
  })
  @IsNotEmpty()
  @IsString()
  version: string;

  @ApiPropertyOptional({
    description: "Changed by user ID (auto-populated from authenticated user if not provided)",
    example: "550e8400-e29b-41d4-a716-446655440000",
  })
  @IsOptional()
  @IsString()
  @Matches(/^[0-9A-Fa-f]{8}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{12}$/, {
    message: "changedBy must be a valid UUID format",
  })
  changedBy?: string;

  @ApiProperty({
    description: "Summary of changes made",
    example: "Updated question 5 validation rules",
  })
  @IsNotEmpty()
  @IsString()
  changeSummary: string;
}
