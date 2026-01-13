import { ApiProperty } from "@nestjs/swagger";
import { Expose, Type } from "class-transformer";

export class SurveyMasterConfigChangeHistoryResponseDto {
  @ApiProperty({ description: "Change history ID", example: "550e8400-e29b-41d4-a716-446655440000" })
  @Expose()
  id: string;

  @ApiProperty({ description: "Survey master config ID", example: "550e8400-e29b-41d4-a716-446655440000" })
  @Expose()
  surveyMasterConfigId: string;

  @ApiProperty({ description: "Version number", example: "1.0.1" })
  @Expose()
  version: string;

  @ApiProperty({ description: "Changed by user ID", example: "550e8400-e29b-41d4-a716-446655440000" })
  @Expose()
  changedBy: string;

  @ApiProperty({ description: "Summary of changes made", example: "Updated question 5 validation rules" })
  @Expose()
  changeSummary: string;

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
