import { QUESTION_TYPE } from "@common/constants/constants";
import { ApiPropertyOptional } from "@nestjs/swagger";
import { IsBoolean, IsEnum, IsInt, IsObject, IsOptional, IsString, Matches, Min } from "class-validator";

export class UpdateSurveyMasterQuestionDto {
  @ApiPropertyOptional({ example: "550e8400-e29b-41d4-a716-446655440000", description: "Section ID" })
  @IsOptional()
  @IsString()
  @Matches(/^[0-9A-Fa-f]{8}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{12}$/, {
    message: "sectionId must be a valid UUID format",
  })
  sectionId?: string;

  @ApiPropertyOptional({ example: "What is your name?", description: "Question text" })
  @IsOptional()
  @IsString()
  text?: string;

  @ApiPropertyOptional({ example: QUESTION_TYPE.TEXT, enum: QUESTION_TYPE, description: "Question type" })
  @IsOptional()
  @IsEnum(QUESTION_TYPE, { message: "Invalid question type" })
  type?: QUESTION_TYPE;

  @ApiPropertyOptional({ example: 1, description: "Question order index" })
  @IsOptional()
  @IsInt({ message: "Order index must be an integer" })
  @Min(0, { message: "Order index must be at least 0" })
  orderIndex?: number;

  @ApiPropertyOptional({ example: true, description: "Is question required" })
  @IsOptional()
  @IsBoolean()
  isRequired?: boolean;

  @ApiPropertyOptional({ example: { min: 5, max: 100 }, description: "Validation rules as JSON object", type: Object })
  @IsOptional()
  @IsObject()
  validationRules?: Record<string, any>;

  @ApiPropertyOptional({ example: { showIf: { questionId: "uuid", answer: "yes" } }, description: "Conditional display rules", type: Object })
  @IsOptional()
  @IsObject()
  conditionalDisplay?: Record<string, any>;

  @ApiPropertyOptional({ example: "Please enter your full name", description: "Help text for the question" })
  @IsOptional()
  @IsString()
  helpText?: string;

  @ApiPropertyOptional({ example: "Enter your answer here", description: "Placeholder text" })
  @IsOptional()
  @IsString()
  placeholder?: string;
}
