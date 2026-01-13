import { ApiPropertyOptional } from "@nestjs/swagger";
import { IsIn, IsOptional, IsString, Matches } from "class-validator";

export class UpdateSurveyMasterAnswerDto {
  @ApiPropertyOptional({ example: "550e8400-e29b-41d4-a716-446655440000", description: "Session ID" })
  @IsOptional()
  @IsString()
  @Matches(/^[0-9A-Fa-f]{8}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{12}$/, {
    message: "sessionId must be a valid UUID format",
  })
  sessionId?: string;

  @ApiPropertyOptional({ example: "q-12345", description: "Question ID" })
  @IsOptional()
  @IsString()
  questionId?: string;

  @ApiPropertyOptional({ example: "ss-12345", description: "Section ID" })
  @IsOptional()
  @IsString()
  sectionId?: string;

  @ApiPropertyOptional({
    example: "text",
    enum: ["text", "multiple_choice", "single_choice", "rating", "date", "number"],
    description: "Question answer type",
  })
  @IsOptional()
  @IsIn(["text", "multiple_choice", "single_choice", "rating", "date", "number"], { message: "Invalid question answer type" })
  questionAnswerType?: string;

  @ApiPropertyOptional({ example: "ans-12345", description: "Answer ID" })
  @IsOptional()
  @IsString()
  answerId?: string;

  @ApiPropertyOptional({ example: "This is my answer text", description: "Answer text content" })
  @IsOptional()
  @IsString()
  answerText?: string;

  @ApiPropertyOptional({ example: "2024-01-01T00:00:00.000Z", description: "Device timestamp when answer was recorded" })
  @IsOptional()
  @IsString()
  deviceTimestamp?: string;

  @ApiPropertyOptional({ example: "550e8400-e29b-41d4-a716-446655440000", description: "User ID who answered" })
  @IsOptional()
  @IsString()
  @Matches(/^[0-9A-Fa-f]{8}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{12}$/, {
    message: "answeredBy must be a valid UUID format",
  })
  answeredBy?: string;
}
