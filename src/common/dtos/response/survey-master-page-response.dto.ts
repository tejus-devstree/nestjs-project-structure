import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { Expose, Type } from "class-transformer";

export class SurveyMasterPageResponseDto {
  @ApiProperty({ example: "550e8400-e29b-41d4-a716-446655440000", description: "Page ID" })
  @Expose()
  id: string;

  @ApiProperty({ example: "550e8400-e29b-41d4-a716-446655440000", description: "Survey master config ID" })
  @Expose()
  surveyMasterConfigId: string;

  @ApiProperty({ example: "Demographics", description: "Page name" })
  @Expose()
  name: string;

  @ApiPropertyOptional({ example: "Basic demographic information", description: "Page description" })
  @Expose()
  description?: string;

  @ApiProperty({ example: 1, description: "Page order index" })
  @Expose()
  orderIndex: number;

  @ApiProperty({ example: "2024-01-01T00:00:00.000Z", description: "Creation timestamp", type: String })
  @Expose()
  @Type(() => Date)
  createdAt: Date;

  @ApiProperty({ example: "2024-01-01T00:00:00.000Z", description: "Last update timestamp", type: String })
  @Expose()
  @Type(() => Date)
  lastUpdatedAt: Date;
}
