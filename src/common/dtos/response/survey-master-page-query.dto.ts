import { PaginationDto } from "@common/dtos/common-dtos/pagination.dto";
import { ApiPropertyOptional } from "@nestjs/swagger";
import { IsEnum, IsOptional, IsString, IsUUID } from "class-validator";

export class SurveyMasterPageQueryDto extends PaginationDto {
  @ApiPropertyOptional({ example: "550e8400-e29b-41d4-a716-446655440000", description: "Filter by survey master config ID" })
  @IsOptional()
  @IsUUID("4", { message: "Invalid survey master config ID format" })
  surveyMasterConfigId?: string;

  @ApiPropertyOptional({ example: "createdAt", description: "Sort by field", default: "createdAt" })
  @IsOptional()
  @IsString()
  sortBy?: string = "createdAt";

  @ApiPropertyOptional({ example: "DESC", enum: ["ASC", "DESC"], description: "Sort order", default: "DESC" })
  @IsOptional()
  @IsEnum(["ASC", "DESC"])
  sortOrder?: "ASC" | "DESC" = "DESC";
}
