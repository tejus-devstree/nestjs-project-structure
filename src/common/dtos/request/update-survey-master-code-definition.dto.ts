import { ApiProperty } from "@nestjs/swagger";
import { IsOptional, IsString, Matches } from "class-validator";

export class UpdateSurveyMasterCodeDefinitionDto {
  @ApiProperty({
    description: "Survey master config ID",
    example: "550e8400-e29b-41d4-a716-446655440000",
    required: false,
  })
  @IsOptional()
  @IsString()
  @Matches(/^[0-9A-Fa-f]{8}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{12}$/, {
    message: "surveyMasterConfigId must be a valid UUID format",
  })
  surveyMasterConfigId?: string;

  @ApiProperty({
    description: "Code identifier",
    example: "Q1",
    required: false,
  })
  @IsOptional()
  @IsString()
  code?: string;

  @ApiProperty({
    description: "Code description",
    example: "Question 1 - Customer Satisfaction",
    required: false,
  })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({
    description: "Default value",
    example: "Default value for this code",
    required: false,
  })
  @IsOptional()
  @IsString()
  default?: string;
}
