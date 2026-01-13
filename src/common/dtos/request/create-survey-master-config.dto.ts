import { ApiProperty } from "@nestjs/swagger";
import { Type } from "class-transformer";
import { IsEnum, IsInt, IsNotEmpty, IsOptional, IsString, Matches } from "class-validator";

export enum SurveyStatus {
  DRAFT = "draft",
  PUBLISHED = "published",
  ARCHIVED = "archived",
}

export class CreateSurveyMasterConfigDto {
  @ApiProperty({
    description: "Lender ID",
    example: "550e8400-e29b-41d4-a716-446655440000",
  })
  @IsNotEmpty()
  @IsString()
  @Matches(/^[0-9A-Fa-f]{8}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{12}$/, {
    message: "lenderId must be a valid UUID format",
  })
  lenderId: string;

  @ApiProperty({ description: "Flow ID", example: 1001 })
  @IsNotEmpty()
  @Type(() => Number)
  @IsInt()
  flowId: number;

  @ApiProperty({
    description: "Survey config name",
    example: "Customer Satisfaction Survey",
  })
  @IsNotEmpty()
  @IsString()
  name: string;

  @ApiProperty({
    description: "Survey config version",
    example: "1.0.0",
  })
  @IsNotEmpty()
  @IsString()
  version: string;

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
}
