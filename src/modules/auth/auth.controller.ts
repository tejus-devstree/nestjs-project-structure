import { MESSAGE_CODE } from "@common/constants/message-codes";
import { ApiResponseDto, ResponseType } from "@common/decorators/api-response-dto.decorator";
import { ChangePasswordDto } from "@common/dtos/request/change-password.dto";
import { ForgotPasswordDto } from "@common/dtos/request/forgot-password.dto";
import { LoginDto } from "@common/dtos/request/login.dto";
import { LoginResponseDto } from "@common/dtos/response/login-response.dto";
import { SessionInfoDto } from "@common/dtos/response/session-info.dto";
import { Body, Controller, Delete, Get, HttpStatus, Ip, Post, Req, UseGuards } from "@nestjs/common";
import { ApiBearerAuth, ApiOperation, ApiTags } from "@nestjs/swagger";
import type { Request } from "express";

import { AuthService } from "./services/auth.service";
import { JwtAuthGuard } from "./guards/jwt-auth.guard";

@ApiTags("Auth")
@Controller("auth")
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post("login")
  @ApiOperation({ summary: "Login with entra token" })
  @ApiOperation({ summary: "Create a new lender" })
  @ApiResponseDto(LoginResponseDto, HttpStatus.OK, MESSAGE_CODE.SUCCESS)
  async login(@Body() dto: LoginDto, @Ip() ip: string, @Req() req: Request) {
    const userAgent = req.headers["user-agent"];
    const result = await this.authService.login(dto, ip, userAgent);
    return { data: result };
  }

  @Post("logout")
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: "Logout from current session" })
  @ApiResponseDto(Object, HttpStatus.OK, MESSAGE_CODE.SUCCESS)
  async logout(@Req() req: any) {
    const userId = req.user.id;
    const token = req.headers.authorization?.split(" ")[1];
    const result = await this.authService.logout(userId, token);
    return { data: result };
  }

  @Post("logout-all")
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: "Logout from all devices/sessions" })
  @ApiResponseDto(Object, HttpStatus.OK, MESSAGE_CODE.SUCCESS)
  async logoutAll(@Req() req: any) {
    const userId = req.user.id;
    const result = await this.authService.logoutAll(userId);
    return { data: result };
  }

  @Get("sessions")
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: "Get all active sessions for current user" })
  @ApiResponseDto(SessionInfoDto, HttpStatus.OK, MESSAGE_CODE.SUCCESS, ResponseType.ARRAY)
  async getSessions(@Req() req: any) {
    const userId = req.user.id;
    const result = await this.authService.getActiveSessions(userId);
    return { data: result };
  }

  @Delete("sessions/:sessionId")
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: "Revoke a specific session" })
  @ApiResponseDto(Object, HttpStatus.OK, MESSAGE_CODE.SUCCESS)
  async revokeSession(@Req() req: any) {
    const userId = req.user.id;
    const sessionId = req.params.sessionId;
    const result = await this.authService.revokeSession(userId, sessionId);
    return { data: result };
  }
}
