import { ApiProperty } from "@nestjs/swagger";
import { Expose, Type } from "class-transformer";

export class SurveyMasterSectionResponseDto {
  @ApiProperty({ description: "Section ID", example: "550e8400-e29b-41d4-a716-446655440000" })
  @Expose()
  id: string;

  @ApiProperty({ description: "Survey master config ID", example: "550e8400-e29b-41d4-a716-446655440000" })
  @Expose()
  surveyMasterConfigId: string;

  @ApiProperty({ description: "Section ID", example: "SECTION_01" })
  @Expose()
  sectionId: string;

  @ApiProperty({ description: "Section name", example: "Personal Information" })
  @Expose()
  name: string;

  @ApiProperty({ description: "Section description", example: "Details about personal information", required: false })
  @Expose()
  description?: string;

  @ApiProperty({ description: "Display order index", example: 1, required: false })
  @Expose()
  orderIndex?: number;

  @ApiProperty({ description: "Is this section required", example: true })
  @Expose()
  isRequired: boolean;

  @ApiProperty({ description: "Is deleted flag", example: false })
  @Expose()
  isDeleted: boolean;

  @ApiProperty({ description: "Deleted at timestamp", type: String, required: false })
  @Expose()
  @Type(() => Date)
  deletedAt?: Date;

  @ApiProperty({ description: "Created by user ID", required: false })
  @Expose()
  createdBy?: string;

  @ApiProperty({ description: "Last updated by user ID", required: false })
  @Expose()
  lastUpdatedBy?: string;

  @ApiProperty({ description: "Created at timestamp", type: String })
  @Expose()
  @Type(() => Date)
  createdAt: Date;

  @ApiProperty({ description: "Last updated at timestamp", type: String })
  @Expose()
  @Type(() => Date)
  lastUpdatedAt: Date;
}
