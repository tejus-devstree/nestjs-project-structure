import { ApiProperty } from "@nestjs/swagger";
import { IsOptional, IsString, Matches } from "class-validator";

export class UpdateSurveyMasterSectionDto {
  @ApiProperty({
    description: "Survey master config ID",
    example: "550e8400-e29b-41d4-a716-446655440000",
    required: false,
  })
  @IsOptional()
  @IsString()
  @Matches(/^[0-9A-Fa-f]{8}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{12}$/, {
    message: "surveyMasterConfigId must be a valid UUID format",
  })
  surveyMasterConfigId?: string;

  @ApiProperty({
    description: "Section ID",
    example: "SECTION_01",
    maxLength: 100,
    required: false,
  })
  @IsOptional()
  @IsString()
  sectionId?: string;

  @ApiProperty({
    description: "Section name",
    example: "Personal Information",
    required: false,
  })
  @IsOptional()
  @IsString()
  name?: string;

  @ApiProperty({
    description: "Section description",
    example: "Details about personal information",
    required: false,
  })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({
    description: "Display order index",
    example: 1,
    required: false,
  })
  @IsOptional()
  orderIndex?: number;

  @ApiProperty({
    description: "Is this section required",
    example: true,
    required: false,
  })
  @IsOptional()
  isRequired?: boolean;
}
