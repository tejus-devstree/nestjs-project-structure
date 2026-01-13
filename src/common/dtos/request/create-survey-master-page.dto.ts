import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { IsInt, IsNotEmpty, IsOptional, IsString, Matches, Min } from "class-validator";

export class CreateSurveyMasterPageDto {
  @ApiProperty({ example: "550e8400-e29b-41d4-a716-446655440000", description: "Survey master config ID" })
  @IsString()
  @Matches(/^[0-9A-Fa-f]{8}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{12}$/, {
    message: "surveyMasterConfigId must be a valid UUID format",
  })
  @IsNotEmpty({ message: "Survey master config ID is required" })
  surveyMasterConfigId: string;

  @ApiProperty({ example: "Demographics", description: "Page name" })
  @IsString()
  @IsNotEmpty({ message: "Name is required" })
  name: string;

  @ApiPropertyOptional({ example: "Basic demographic information", description: "Page description" })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({ example: 1, description: "Page order index" })
  @IsInt({ message: "Order index must be an integer" })
  @Min(0, { message: "Order index must be at least 0" })
  @IsNotEmpty({ message: "Order index is required" })
  orderIndex: number;
}
