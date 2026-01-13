import { ApiPropertyOptional } from "@nestjs/swagger";
import { IsOptional, IsString, Matches, MaxLength } from "class-validator";

export class UpdateSurveyCaseAnswerDto {
  @ApiPropertyOptional({ description: "Answer type", example: "single_choice" })
  @IsOptional()
  @IsString({ message: "Answer type must be a string" })
  @MaxLength(50, { message: "Answer type must not exceed 50 characters" })
  answerType?: string;

  @ApiPropertyOptional({ description: "Answer ID (for predefined answers)", example: "550e8400-e29b-41d4-a716-446655440000" })
  @IsOptional()
  @Matches(/^[0-9A-Fa-f]{8}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{12}$/, {
    message: "Answer ID must be a valid UUID",
  })
  answerId?: string;

  @ApiPropertyOptional({ description: "Answer text (for text-based answers)" })
  @IsOptional()
  @IsString({ message: "Answer text must be a string" })
  answerText?: string;

  @ApiPropertyOptional({ description: "When the question was answered", example: "2024-01-01T10:00:00Z" })
  @IsOptional()
  @IsString({ message: "Answered at must be a string" })
  answeredAt?: string;

  @ApiPropertyOptional({ description: "User ID who answered" })
  @IsOptional()
  @Matches(/^[0-9A-Fa-f]{8}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{12}$/, {
    message: "Answered by must be a valid UUID",
  })
  answeredBy?: string;
}
