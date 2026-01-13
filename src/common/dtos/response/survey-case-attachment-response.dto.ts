import { ApiExpose } from "@common/decorators/api-expose.decorator";
import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";

export class SurveyCaseAttachmentResponseDto {
  @ApiProperty()
  @ApiExpose()
  id: string;

  @ApiProperty()
  @ApiExpose()
  sessionId: string;

  @ApiPropertyOptional()
  @ApiExpose()
  questionId?: string;

  @ApiProperty()
  @ApiExpose()
  attachmentName: string;

  @ApiProperty()
  @ApiExpose()
  fileType: string;

  @ApiProperty()
  @ApiExpose()
  fileSize: number;

  @ApiProperty()
  @ApiExpose()
  storagePath: string;

  @ApiPropertyOptional()
  @ApiExpose()
  thumbnailPath?: string;

  @ApiPropertyOptional()
  @ApiExpose()
  uploadedBy?: string;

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
