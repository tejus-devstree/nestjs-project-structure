import { ApiProperty } from "@nestjs/swagger";
import { Expose, Type } from "class-transformer";

export class SurveyMasterCodeDefinitionResponseDto {
  @ApiProperty({ description: "Code definition ID", example: "550e8400-e29b-41d4-a716-446655440000" })
  @Expose()
  id: string;

  @ApiProperty({ description: "Survey master config ID", example: "550e8400-e29b-41d4-a716-446655440000" })
  @Expose()
  surveyMasterConfigId: string;

  @ApiProperty({ description: "Code identifier", example: "Q1" })
  @Expose()
  code: string;

  @ApiProperty({ description: "Code description", example: "Question 1 - Customer Satisfaction", required: false })
  @Expose()
  description?: string;

  @ApiProperty({ description: "Default value", example: "Default value for this code", required: false })
  @Expose()
  default?: string;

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
