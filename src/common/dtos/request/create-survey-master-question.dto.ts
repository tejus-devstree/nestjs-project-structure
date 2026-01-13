import { QUESTION_TYPE } from "@common/constants/constants";
import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { IsBoolean, IsEnum, IsInt, IsNotEmpty, IsObject, IsOptional, IsString, Matches, Min } from "class-validator";

export class CreateSurveyMasterQuestionDto {
  @ApiProperty({ example: "550e8400-e29b-41d4-a716-446655440000", description: "Section ID" })
  @IsString()
  @Matches(/^[0-9A-Fa-f]{8}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{12}$/, {
    message: "sectionId must be a valid UUID format",
  })
  @IsNotEmpty({ message: "Section ID is required" })
  sectionId: string;

  @ApiProperty({ example: "What is your name?", description: "Question text" })
  @IsString()
  @IsNotEmpty({ message: "Question text is required" })
  text: string;

  @ApiProperty({ example: QUESTION_TYPE.TEXT, enum: QUESTION_TYPE, description: "Question type" })
  @IsEnum(QUESTION_TYPE, { message: "Invalid question type" })
  @IsNotEmpty({ message: "Question type is required" })
  type: QUESTION_TYPE;

  @ApiProperty({ example: 1, description: "Question order index" })
  @IsInt({ message: "Order index must be an integer" })
  @Min(0, { message: "Order index must be at least 0" })
  @IsNotEmpty({ message: "Order index is required" })
  orderIndex: number;

  @ApiPropertyOptional({ example: true, description: "Is question required", default: true })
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
