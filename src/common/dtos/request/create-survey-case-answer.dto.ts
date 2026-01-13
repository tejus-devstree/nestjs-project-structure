import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { Type } from "class-transformer";
import { ArrayMinSize, IsNotEmpty, IsOptional, IsString, Matches, MaxLength, ValidateNested } from "class-validator";

export class CreateSurveyCaseAnswerDto {
  @ApiProperty({ description: "Session ID", example: "550e8400-e29b-41d4-a716-446655440000" })
  @IsNotEmpty({ message: "Session ID is required" })
  @Matches(/^[0-9A-Fa-f]{8}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{12}$/, {
    message: "Session ID must be a valid UUID",
  })
  sessionId: string;

  @ApiProperty({ description: "Question ID", example: "550e8400-e29b-41d4-a716-446655440000" })
  @IsNotEmpty({ message: "Question ID is required" })
  @Matches(/^[0-9A-Fa-f]{8}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{12}$/, {
    message: "Question ID must be a valid UUID",
  })
  questionId: string;

  @ApiProperty({ description: "Answer type", example: "single_choice" })
  @IsNotEmpty({ message: "Answer type is required" })
  @IsString({ message: "Answer type must be a string" })
  @MaxLength(50, { message: "Answer type must not exceed 50 characters" })
  answerType: string;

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

  @ApiPropertyOptional({ description: "User ID who answered (auto-populated from authenticated user)" })
  @IsOptional()
  @Matches(/^[0-9A-Fa-f]{8}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{12}$/, {
    message: "Answered by must be a valid UUID",
  })
  answeredBy?: string;
}

export class SurveyAnswerOptionDto {
  @ApiPropertyOptional()
  @IsOptional()
  @Matches(/^[0-9A-Fa-f-]{36}$/)
  answerId?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  answerValue?: string;
}
export class CreateSurveyQuestionAnswerDto {
  @ApiProperty()
  @IsNotEmpty()
  processId: string;

  @ApiProperty({ type: [SurveyAnswerOptionDto] })
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => SurveyAnswerOptionDto)
  answers: SurveyAnswerOptionDto[];
}

export class CreateSurveyAnswersBulkDto {
  @ApiProperty({ description: "Survey Case ID", example: "550e8400-e29b-41d4-a716-446655440000" })
  @IsNotEmpty({ message: "Survey Case ID is required" })
  @Matches(/^[0-9A-Fa-f]{8}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{12}$/, {
    message: "Survey Case ID must be a valid UUID",
  })
  surveyCaseId: string;

  @ApiProperty({ type: [CreateSurveyQuestionAnswerDto] })
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => CreateSurveyQuestionAnswerDto)
  questions: CreateSurveyQuestionAnswerDto[];
}
