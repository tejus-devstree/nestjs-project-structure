import { ApiProperty } from "@nestjs/swagger";
import { IsBoolean, IsEnum, IsOptional, IsString, Matches } from "class-validator";

export enum SurveyStatus {
  DRAFT = "draft",
  PUBLISHED = "published",
  ARCHIVED = "archived",
}

export class UpdateSurveyMasterConfigDto {
  @ApiProperty({
    description: "Lender ID",
    example: "550e8400-e29b-41d4-a716-446655440000",
    required: false,
  })
  @IsOptional()
  @IsString()
  @Matches(/^[0-9A-Fa-f]{8}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{12}$/, {
    message: "lenderId must be a valid UUID format",
  })
  lenderId?: string;

  @ApiProperty({
    description: "Survey config name",
    example: "Customer Satisfaction Survey",
    required: false,
  })
  @IsOptional()
  @IsString()
  name?: string;

  @ApiProperty({
    description: "Survey config version",
    example: "1.0.0",
    required: false,
  })
  @IsOptional()
  @IsString()
  version?: string;

  @ApiProperty({
    description: "Survey config description",
    example: "Annual customer satisfaction survey",
    required: false,
  })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({
    description: "Estimated time to complete",
    example: "15-20 minutes",
    required: false,
  })
  @IsOptional()
  @IsString()
  estimatedTime?: string;

  @ApiProperty({
    description: "Survey status",
    enum: SurveyStatus,
    example: SurveyStatus.DRAFT,
    required: false,
  })
  @IsOptional()
  @IsEnum(SurveyStatus)
  status?: SurveyStatus;

  @ApiProperty({
    description: "Is this the latest version",
    example: true,
    required: false,
  })
  @IsOptional()
  @IsBoolean()
  isLatest?: boolean;

  @ApiProperty({
    description: "Published by user ID",
    example: "550e8400-e29b-41d4-a716-446655440000",
    required: false,
  })
  @IsOptional()
  @IsString()
  @Matches(/^[0-9A-Fa-f]{8}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{12}$/, {
    message: "publishedBy must be a valid UUID format",
  })
  publishedBy?: string;
}
