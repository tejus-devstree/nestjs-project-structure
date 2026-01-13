import { ApiPropertyOptional } from "@nestjs/swagger";
import { IsNumber, IsOptional, IsString, Matches, MaxLength, Min } from "class-validator";

export class UpdateSurveyCaseAttachmentDto {
  @ApiPropertyOptional({ description: "Question ID (if attached to a specific question)" })
  @IsOptional()
  @Matches(/^[0-9A-Fa-f]{8}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{12}$/, {
    message: "Question ID must be a valid UUID",
  })
  questionId?: string;

  @ApiPropertyOptional({ description: "Attachment file name", example: "document.pdf" })
  @IsOptional()
  @IsString({ message: "Attachment name must be a string" })
  @MaxLength(255, { message: "Attachment name must not exceed 255 characters" })
  attachmentName?: string;

  @ApiPropertyOptional({ description: "File type/MIME type", example: "application/pdf" })
  @IsOptional()
  @IsString({ message: "File type must be a string" })
  @MaxLength(100, { message: "File type must not exceed 100 characters" })
  fileType?: string;

  @ApiPropertyOptional({ description: "File size in bytes", example: 1024000 })
  @IsOptional()
  @IsNumber({}, { message: "File size must be a number" })
  @Min(0, { message: "File size must be at least 0" })
  fileSize?: number;

  @ApiPropertyOptional({ description: "Storage path of the file", example: "/uploads/2024/01/document.pdf" })
  @IsOptional()
  @IsString({ message: "Storage path must be a string" })
  storagePath?: string;

  @ApiPropertyOptional({ description: "Thumbnail path (for images/videos)" })
  @IsOptional()
  @IsString({ message: "Thumbnail path must be a string" })
  thumbnailPath?: string;

  @ApiPropertyOptional({ description: "User ID who uploaded" })
  @IsOptional()
  @Matches(/^[0-9A-Fa-f]{8}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{12}$/, {
    message: "Uploaded by must be a valid UUID",
  })
  uploadedBy?: string;
}
