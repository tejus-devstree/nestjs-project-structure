import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { IsNotEmpty, IsNumber, IsOptional, IsString, Matches, MaxLength, Min } from "class-validator";

export class CreateSurveyCaseAttachmentDto {
  @ApiProperty({ description: "Session ID", example: "550e8400-e29b-41d4-a716-446655440000" })
  @IsNotEmpty({ message: "Session ID is required" })
  @Matches(/^[0-9A-Fa-f]{8}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{12}$/, {
    message: "Session ID must be a valid UUID",
  })
  sessionId: string;

  @ApiPropertyOptional({ description: "Question ID (if attached to a specific question)" })
  @IsOptional()
  @Matches(/^[0-9A-Fa-f]{8}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{12}$/, {
    message: "Question ID must be a valid UUID",
  })
  questionId?: string;

  @ApiProperty({ description: "Attachment file name", example: "document.pdf" })
  @IsNotEmpty({ message: "Attachment name is required" })
  @IsString({ message: "Attachment name must be a string" })
  @MaxLength(255, { message: "Attachment name must not exceed 255 characters" })
  attachmentName: string;

  @ApiProperty({ description: "File type/MIME type", example: "application/pdf" })
  @IsNotEmpty({ message: "File type is required" })
  @IsString({ message: "File type must be a string" })
  @MaxLength(100, { message: "File type must not exceed 100 characters" })
  fileType: string;

  @ApiProperty({ description: "File size in bytes", example: 1024000 })
  @IsNotEmpty({ message: "File size is required" })
  @IsNumber({}, { message: "File size must be a number" })
  @Min(0, { message: "File size must be at least 0" })
  fileSize: number;

  @ApiProperty({ description: "Storage path of the file", example: "/uploads/2024/01/document.pdf" })
  @IsNotEmpty({ message: "Storage path is required" })
  @IsString({ message: "Storage path must be a string" })
  storagePath: string;

  @ApiPropertyOptional({ description: "Thumbnail path (for images/videos)" })
  @IsOptional()
  @IsString({ message: "Thumbnail path must be a string" })
  thumbnailPath?: string;

  @ApiPropertyOptional({ description: "User ID who uploaded (auto-populated from authenticated user)" })
  @IsOptional()
  @Matches(/^[0-9A-Fa-f]{8}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{12}$/, {
    message: "Uploaded by must be a valid UUID",
  })
  uploadedBy?: string;
}
