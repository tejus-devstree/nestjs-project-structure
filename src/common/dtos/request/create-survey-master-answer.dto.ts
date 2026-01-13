import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { IsIn, IsNotEmpty, IsOptional, IsString, Matches } from "class-validator";

export class CreateSurveyMasterAnswerDto {
  @ApiProperty({ example: "550e8400-e29b-41d4-a716-446655440000", description: "Session ID" })
  @IsString()
  @Matches(/^[0-9A-Fa-f]{8}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{12}$/, {
    message: "sessionId must be a valid UUID format",
  })
  @IsNotEmpty({ message: "Session ID is required" })
  sessionId: string;

  @ApiProperty({ example: "q-12345", description: "Question ID" })
  @IsString()
  @IsNotEmpty({ message: "Question ID is required" })
  questionId: string;

  @ApiProperty({ example: "ss-12345", description: "Section ID" })
  @IsString()
  @IsNotEmpty({ message: "Section ID is required" })
  sectionId: string;

  @ApiProperty({
    example: "text",
    enum: ["text", "multiple_choice", "single_choice", "rating", "date", "number"],
    description: "Question answer type",
  })
  @IsIn(["text", "multiple_choice", "single_choice", "rating", "date", "number"], { message: "Invalid question answer type" })
  @IsNotEmpty({ message: "Question answer type is required" })
  questionAnswerType: string;

  @ApiProperty({ example: "ans-12345", description: "Answer ID" })
  @IsString()
  @IsNotEmpty({ message: "Answer ID is required" })
  answerId: string;

  @ApiPropertyOptional({ example: "This is my answer text", description: "Answer text content" })
  @IsOptional()
  @IsString()
  answerText?: string;

  @ApiPropertyOptional({ example: "2024-01-01T00:00:00.000Z", description: "Device timestamp when answer was recorded" })
  @IsOptional()
  @IsString()
  deviceTimestamp?: string;

  @ApiPropertyOptional({
    example: "550e8400-e29b-41d4-a716-446655440000",
    description: "User ID who answered (auto-populated from authenticated user if not provided)",
  })
  @IsOptional()
  @IsString()
  @Matches(/^[0-9A-Fa-f]{8}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{12}$/, {
    message: "answeredBy must be a valid UUID format",
  })
  answeredBy?: string;
}
