import { USER_ROLE } from "@common/constants/constants";
import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { Expose, Type } from "class-transformer";

export class UserResponseDto {
  @ApiProperty({ example: "550e8400-e29b-41d4-a716-446655440000", description: "User ID" })
  @Expose()
  id: string;

  @ApiProperty({ example: "john.doe@example.com", description: "User email" })
  @Expose()
  email: string;

  @ApiProperty({ example: "John Doe", description: "User full name" })
  @Expose()
  fullName: string;

  @ApiPropertyOptional({ example: "+1234567890", description: "User phone number" })
  @Expose()
  phone?: string;

  @ApiProperty({ example: USER_ROLE.SURVEYOR, enum: USER_ROLE, description: "User role" })
  @Expose()
  role: USER_ROLE;

  @ApiProperty({ example: true, description: "Is user active" })
  @Expose()
  isActive: boolean;

  @ApiPropertyOptional({ example: "2024-01-01T00:00:00.000Z", description: "Last login timestamp", type: String })
  @Expose()
  @Type(() => Date)
  lastLoginAt?: Date;

  @ApiProperty({ example: "2024-01-01T00:00:00.000Z", description: "Creation timestamp", type: String })
  @Expose()
  @Type(() => Date)
  createdAt: Date;

  @ApiProperty({ example: "2024-01-01T00:00:00.000Z", description: "Last update timestamp", type: String })
  @Expose()
  @Type(() => Date)
  updatedAt: Date;
}
