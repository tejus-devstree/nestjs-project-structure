import { ApiExpose } from "@common/decorators/api-expose.decorator";
import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";

export class SurveyCaseSessionResponseDto {
  @ApiProperty()
  @ApiExpose()
  id: string;

  @ApiProperty()
  @ApiExpose()
  clientId: string;

  @ApiProperty()
  @ApiExpose()
  userId: string;

  @ApiPropertyOptional()
  @ApiExpose()
  currentSectionId?: string;

  @ApiProperty()
  @ApiExpose()
  status: string;

  @ApiPropertyOptional({ type: [String] })
  @ApiExpose()
  completedSections?: string[];

  @ApiPropertyOptional()
  @ApiExpose()
  progressPercentage?: number;

  @ApiPropertyOptional()
  @ApiExpose()
  deviceId?: string;

  @ApiPropertyOptional()
  @ApiExpose()
  startedAt?: string;

  @ApiPropertyOptional()
  @ApiExpose()
  completedAt?: string;

  @ApiPropertyOptional()
  @ApiExpose()
  submittedAt?: string;

  @ApiPropertyOptional()
  @ApiExpose()
  syncedAt?: string;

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
