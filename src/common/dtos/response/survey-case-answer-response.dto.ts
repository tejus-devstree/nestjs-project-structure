import { ApiExpose } from "@common/decorators/api-expose.decorator";
import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";

export class SurveyCaseAnswerResponseDto {
  @ApiProperty()
  @ApiExpose()
  id: string;

  @ApiProperty()
  @ApiExpose()
  sessionId: string;

  @ApiProperty()
  @ApiExpose()
  questionId: string;

  @ApiProperty()
  @ApiExpose()
  answerType: string;

  @ApiPropertyOptional()
  @ApiExpose()
  answerId?: string;

  @ApiPropertyOptional()
  @ApiExpose()
  answerText?: string;

  @ApiPropertyOptional()
  @ApiExpose()
  answeredAt?: string;

  @ApiPropertyOptional()
  @ApiExpose()
  answeredBy?: string;

  @ApiProperty()
  @ApiExpose()
  createdAt: Date;

  @ApiProperty()
  @ApiExpose()
  lastUpdatedAt: Date;

  @ApiPropertyOptional()
  @ApiExpose()
  createdBy?: string;

  @ApiPropertyOptional()
  @ApiExpose()
  lastUpdatedBy?: string;
}

export class SurveyCaseAnswersBulkResponseDto {
  @ApiProperty({
    type: [SurveyCaseAnswerResponseDto],
    description: "Stored survey answers",
  })
  data: SurveyCaseAnswerResponseDto[];

  @ApiProperty({
    description: "Total answers stored",
    example: 3,
  })
  count: number;
}
