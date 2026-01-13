import { ApiPropertyOptional } from "@nestjs/swagger";
import { IsInt, IsOptional, IsString, Matches, Min } from "class-validator";

export class UpdateSurveyMasterPageDto {
  @ApiPropertyOptional({ example: "550e8400-e29b-41d4-a716-446655440000", description: "Survey master config ID" })
  @IsOptional()
  @IsString()
  @Matches(/^[0-9A-Fa-f]{8}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{12}$/, {
    message: "surveyMasterConfigId must be a valid UUID format",
  })
  surveyMasterConfigId?: string;

  @ApiPropertyOptional({ example: "Demographics", description: "Page name" })
  @IsOptional()
  @IsString()
  name?: string;

  @ApiPropertyOptional({ example: "Basic demographic information", description: "Page description" })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiPropertyOptional({ example: 1, description: "Page order index" })
  @IsOptional()
  @IsInt({ message: "Order index must be an integer" })
  @Min(0, { message: "Order index must be at least 0" })
  orderIndex?: number;
}
