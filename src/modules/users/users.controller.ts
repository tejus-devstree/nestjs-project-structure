import { MESSAGE_CODE } from "@common/constants/message-codes";
import { ApiResponseDto, ResponseType } from "@common/decorators/api-response-dto.decorator";
import { CreateUserDto } from "@common/dtos/request/create-user.dto";
import { UpdateUserDto } from "@common/dtos/response/update-user.dto";
import { UserQueryDto } from "@common/dtos/response/user-query.dto";
import { UserResponseDto } from "@common/dtos/response/user-response.dto";
import { Body, Controller, Get, HttpCode, HttpStatus, Param, ParseUUIDPipe, Post, Put, Query, Req, UseGuards } from "@nestjs/common";
import { ApiBearerAuth, ApiOperation, ApiParam, ApiTags } from "@nestjs/swagger";

import { JwtAuthGuard } from "@modules/auth/guards/jwt-auth.guard";
import { RolesGuard } from "@modules/auth/guards/roles.guard";
import { UsersService } from "./users.service";

@ApiTags("User Management")
@Controller("users")
@ApiBearerAuth("access-token")
@UseGuards(JwtAuthGuard, RolesGuard)
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: "Create a new user" })
  @ApiResponseDto(UserResponseDto, HttpStatus.CREATED, MESSAGE_CODE.USER_CREATED, ResponseType.OBJECT, [HttpStatus.BAD_REQUEST, HttpStatus.CONFLICT])
  async create(@Body() createUserDto: CreateUserDto, @Req() req: any) {
    const createdBy = req.user.id;
    return { data: await this.usersService.create(createUserDto, createdBy) };
  }

  @Get()
  @ApiOperation({ summary: "Get all users with pagination and filters" })
  @ApiResponseDto(UserResponseDto, HttpStatus.OK, MESSAGE_CODE.USER_FETCHED, ResponseType.PAGINATED)
  async findAll(@Query() queryDto: UserQueryDto) {
    const { data, metadata } = await this.usersService.findAll(queryDto);
    return { data, metadata };
  }

  @Get(":id")
  @ApiOperation({ summary: "Get user by ID" })
  @ApiParam({ name: "id", description: "User ID", type: "string" })
  @ApiResponseDto(UserResponseDto, HttpStatus.OK, MESSAGE_CODE.USER_FETCHED)
  async findOne(@Param("id", ParseUUIDPipe) id: string, @Query("withRelations") withRelations?: boolean) {
    return { data: await this.usersService.findOne(id, withRelations) };
  }

  @Put(":id")
  @ApiOperation({ summary: "Update user" })
  @ApiParam({ name: "id", description: "User ID", type: "string" })
  @ApiResponseDto(UserResponseDto, HttpStatus.OK, MESSAGE_CODE.USER_UPDATED)
  async update(@Param("id", ParseUUIDPipe) id: string, @Body() updateUserDto: UpdateUserDto, @Req() req: any) {
    const updatedBy = req.user.id;
    return { data: await this.usersService.update(id, updateUserDto, updatedBy) };
  }
}
