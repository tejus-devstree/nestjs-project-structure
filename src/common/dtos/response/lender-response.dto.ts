import { ApiProperty } from "@nestjs/swagger";
import { Expose } from "class-transformer";

export class LenderResponseDto {
  @ApiProperty({ description: "Lender ID", example: "550e8400-e29b-41d4-a716-446655440000" })
  @Expose()
  id: string;

  @ApiProperty({ description: "Lender name", example: "Acme Corporation" })
  @Expose()
  name: string;

  @ApiProperty({ description: "Lender code", example: "ACME" })
  @Expose()
  code: string;

  @ApiProperty({ description: "Lender type", example: "Enterprise", required: false })
  @Expose()
  type?: string;

  @ApiProperty({ description: "Contact person name", example: "John Doe", required: false })
  @Expose()
  contactPerson?: string;

  @ApiProperty({ description: "Lender email", example: "contact@acme.com", required: false })
  @Expose()
  email?: string;

  @ApiProperty({ description: "Lender phone", example: "+1234567890", required: false })
  @Expose()
  phone?: string;

  @ApiProperty({ description: "Lender address", example: "123 Main St, City, State", required: false })
  @Expose()
  address?: string;

  @ApiProperty({ description: "Lender logo URL", example: "https://example.com/logo.png", required: false })
  @Expose()
  logoUrl?: string;

  @ApiProperty({ description: "Is lender active", example: true })
  @Expose()
  isActive: boolean;
}
