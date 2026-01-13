import { USER_ROLE } from "@common/constants/constants";
import { PaginationDto } from "@common/dtos/common-dtos/pagination.dto";
import { ApiPropertyOptional } from "@nestjs/swagger";
import { IsEnum, IsIn, IsOptional, IsString } from "class-validator";

export class UserQueryDto extends PaginationDto {
  @ApiPropertyOptional({ example: USER_ROLE.SURVEYOR, enum: USER_ROLE, description: "Filter by user role" })
  @IsOptional()
  @IsEnum(USER_ROLE)
  role?: USER_ROLE;

  @ApiPropertyOptional({ example: "true", description: "Filter by active status" })
  @IsOptional()
  @IsIn(["true", "false"])
  isActive?: string;

  @ApiPropertyOptional({ example: "createdAt", description: "Sort by field", default: "createdAt" })
  @IsOptional()
  @IsString()
  sortBy?: string = "createdAt";

  @ApiPropertyOptional({ example: "DESC", enum: ["ASC", "DESC"], description: "Sort order", default: "DESC" })
  @IsOptional()
  @IsEnum(["ASC", "DESC"])
  sortOrder?: "ASC" | "DESC" = "DESC";
}
