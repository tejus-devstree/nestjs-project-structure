import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { Expose, Type } from "class-transformer";

export class SurveyMasterAnswerResponseDto {
  @ApiProperty({ example: "550e8400-e29b-41d4-a716-446655440000", description: "Answer ID" })
  @Expose()
  id: string;

  @ApiProperty({ example: "550e8400-e29b-41d4-a716-446655440000", description: "Session ID" })
  @Expose()
  sessionId: string;

  @ApiProperty({ example: "q-12345", description: "Question ID" })
  @Expose()
  questionId: string;

  @ApiProperty({ example: "ss-12345", description: "Section ID" })
  @Expose()
  sectionId: string;

  @ApiProperty({
    example: "text",
    enum: ["text", "multiple_choice", "single_choice", "rating", "date", "number"],
    description: "Question answer type",
  })
  @Expose()
  questionAnswerType: string;

  @ApiProperty({ example: "ans-12345", description: "Answer ID" })
  @Expose()
  answerId: string;

  @ApiPropertyOptional({ example: "This is my answer text", description: "Answer text content" })
  @Expose()
  answerText?: string;

  @ApiProperty({ example: "2024-01-01T00:00:00.000Z", description: "Timestamp when answer was recorded", type: String })
  @Expose()
  @Type(() => Date)
  answeredAt: Date;

  @ApiPropertyOptional({ example: "2024-01-01T00:00:00.000Z", description: "Device timestamp", type: String })
  @Expose()
  @Type(() => Date)
  deviceTimestamp?: Date;

  @ApiPropertyOptional({ example: "550e8400-e29b-41d4-a716-446655440000", description: "User ID who answered" })
  @Expose()
  answeredBy?: string;

  @ApiProperty({ example: "2024-01-01T00:00:00.000Z", description: "Creation timestamp", type: String })
  @Expose()
  @Type(() => Date)
  createdAt: Date;

  @ApiProperty({ example: "2024-01-01T00:00:00.000Z", description: "Last update timestamp", type: String })
  @Expose()
  @Type(() => Date)
  lastUpdatedAt: Date;
}
