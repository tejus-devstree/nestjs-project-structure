import { ApiPropertyOptional } from "@nestjs/swagger";
import { IsOptional, IsString, IsUUID } from "class-validator";

/**
 * DTO for survey export query parameters
 */
export class ExportSurveyQueryDto {
  @ApiPropertyOptional({
    description: "Survey config ID to export",
    example: "123e4567-e89b-12d3-a456-426614174000",
  })
  @IsOptional()
  @IsUUID()
  surveyConfigId?: string;

  @ApiPropertyOptional({
    description: "Lender code to filter by",
    example: "HSBC",
  })
  @IsOptional()
  @IsString()
  lenderCode?: string;
}
