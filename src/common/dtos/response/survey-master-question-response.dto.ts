import { QUESTION_TYPE } from "@common/constants/constants";
import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { Expose, Type } from "class-transformer";

export class SurveyMasterQuestionResponseDto {
  @ApiProperty({ example: "550e8400-e29b-41d4-a716-446655440000", description: "Question ID" })
  @Expose()
  id: string;

  @ApiProperty({ example: "550e8400-e29b-41d4-a716-446655440000", description: "Section ID" })
  @Expose()
  sectionId: string;

  @ApiProperty({ example: "What is your name?", description: "Question text" })
  @Expose()
  text: string;

  @ApiProperty({ example: QUESTION_TYPE.TEXT, enum: QUESTION_TYPE, description: "Question type" })
  @Expose()
  type: QUESTION_TYPE;

  @ApiProperty({ example: 1, description: "Question order index" })
  @Expose()
  orderIndex: number;

  @ApiProperty({ example: true, description: "Is question required" })
  @Expose()
  isRequired: boolean;

  @ApiPropertyOptional({ example: { min: 5, max: 100 }, description: "Validation rules", type: Object })
  @Expose()
  validationRules?: Record<string, any>;

  @ApiPropertyOptional({ example: { showIf: { questionId: "uuid", answer: "yes" } }, description: "Conditional display rules", type: Object })
  @Expose()
  conditionalDisplay?: Record<string, any>;

  @ApiPropertyOptional({ example: "Please enter your full name", description: "Help text" })
  @Expose()
  helpText?: string;

  @ApiPropertyOptional({ example: "Enter your answer here", description: "Placeholder text" })
  @Expose()
  placeholder?: string;

  @ApiProperty({ example: "2024-01-01T00:00:00.000Z", description: "Creation timestamp", type: String })
  @Expose()
  @Type(() => Date)
  createdAt: Date;

  @ApiProperty({ example: "2024-01-01T00:00:00.000Z", description: "Last update timestamp", type: String })
  @Expose()
  @Type(() => Date)
  lastUpdatedAt: Date;
}
