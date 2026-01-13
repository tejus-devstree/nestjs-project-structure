import { PaginationDto } from "@common/dtos/common-dtos/pagination.dto";
import { ApiPropertyOptional } from "@nestjs/swagger";
import { IsEnum, IsIn, IsOptional, IsString, IsUUID } from "class-validator";

export class SurveyMasterAnswerQueryDto extends PaginationDto {
  @ApiPropertyOptional({ example: "550e8400-e29b-41d4-a716-446655440000", description: "Filter by session ID" })
  @IsOptional()
  @IsUUID("4", { message: "Invalid session ID format" })
  sessionId?: string;

  @ApiPropertyOptional({ example: "q-12345", description: "Filter by question ID" })
  @IsOptional()
  @IsString()
  questionId?: string;

  @ApiPropertyOptional({ example: "ss-12345", description: "Filter by section ID" })
  @IsOptional()
  @IsString()
  sectionId?: string;

  @ApiPropertyOptional({
    example: "text",
    enum: ["text", "multiple_choice", "single_choice", "rating", "date", "number"],
    description: "Filter by question answer type",
  })
  @IsOptional()
  @IsIn(["text", "multiple_choice", "single_choice", "rating", "date", "number"])
  questionAnswerType?: string;

  @ApiPropertyOptional({ example: "550e8400-e29b-41d4-a716-446655440000", description: "Filter by answered by user ID" })
  @IsOptional()
  @IsUUID("4", { message: "Invalid answered by user ID format" })
  answeredBy?: string;

  @ApiPropertyOptional({ example: "answeredAt", description: "Sort by field", default: "answeredAt" })
  @IsOptional()
  @IsString()
  sortBy?: string = "answeredAt";

  @ApiPropertyOptional({ example: "DESC", enum: ["ASC", "DESC"], description: "Sort order", default: "DESC" })
  @IsOptional()
  @IsEnum(["ASC", "DESC"])
  sortOrder?: "ASC" | "DESC" = "DESC";
}
