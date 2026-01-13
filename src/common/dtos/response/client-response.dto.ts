import { ApiProperty } from "@nestjs/swagger";
import { Expose, Type } from "class-transformer";

export class ClientResponseDto {
  @ApiProperty({ description: "Client ID", example: "550e8400-e29b-41d4-a716-446655440000" })
  @Expose()
  id: string;

  @ApiProperty({ description: "Client name", example: "Acme Corporation" })
  @Expose()
  name: string;

  @ApiProperty({ description: "Client code", example: "ACME" })
  @Expose()
  code: string;

  @ApiProperty({ description: "Client type", example: "Enterprise", required: false })
  @Expose()
  type?: string;

  @ApiProperty({ description: "Contact person name", example: "John Doe", required: false })
  @Expose()
  contactPerson?: string;

  @ApiProperty({ description: "Client email", example: "contact@acme.com", required: false })
  @Expose()
  email?: string;

  @ApiProperty({ description: "Client phone", example: "+1234567890", required: false })
  @Expose()
  phone?: string;

  @ApiProperty({ description: "Client address", example: "123 Main St, City, State", required: false })
  @Expose()
  address?: string;

  @ApiProperty({ description: "Client logo URL", example: "https://example.com/logo.png", required: false })
  @Expose()
  logoUrl?: string;

  @ApiProperty({ description: "Is client active", example: true })
  @Expose()
  isActive: boolean;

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
