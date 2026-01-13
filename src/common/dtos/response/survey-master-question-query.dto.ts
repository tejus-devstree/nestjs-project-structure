import { QUESTION_TYPE } from "@common/constants/constants";
import { PaginationDto } from "@common/dtos/common-dtos/pagination.dto";
import { ApiPropertyOptional } from "@nestjs/swagger";
import { IsEnum, IsIn, IsOptional, IsString, IsUUID } from "class-validator";

export class SurveyMasterQuestionQueryDto extends PaginationDto {
  @ApiPropertyOptional({ example: "550e8400-e29b-41d4-a716-446655440000", description: "Filter by section ID" })
  @IsOptional()
  @IsUUID("4", { message: "Invalid section ID format" })
  sectionId?: string;

  @ApiPropertyOptional({ example: QUESTION_TYPE.TEXT, enum: QUESTION_TYPE, description: "Filter by question type" })
  @IsOptional()
  @IsEnum(QUESTION_TYPE)
  type?: QUESTION_TYPE;

  @ApiPropertyOptional({ example: "true", description: "Filter by required status" })
  @IsOptional()
  @IsIn(["true", "false"])
  isRequired?: string;

  @ApiPropertyOptional({ example: "createdAt", description: "Sort by field", default: "createdAt" })
  @IsOptional()
  @IsString()
  sortBy?: string = "createdAt";

  @ApiPropertyOptional({ example: "DESC", enum: ["ASC", "DESC"], description: "Sort order", default: "DESC" })
  @IsOptional()
  @IsEnum(["ASC", "DESC"])
  sortOrder?: "ASC" | "DESC" = "DESC";
}
