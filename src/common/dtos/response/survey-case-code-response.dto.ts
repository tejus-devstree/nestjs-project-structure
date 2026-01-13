import { ApiExpose } from "@common/decorators/api-expose.decorator";
import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";

export class SurveyCaseCodeResponseDto {
  @ApiProperty()
  @ApiExpose()
  id: string;

  @ApiProperty()
  @ApiExpose()
  sessionId: string;

  @ApiProperty()
  @ApiExpose()
  code: string;

  @ApiProperty()
  @ApiExpose()
  value: any;

  @ApiPropertyOptional()
  @ApiExpose()
  computedAt?: string;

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
