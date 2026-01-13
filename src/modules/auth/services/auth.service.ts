import { LoginDto } from "@common/dtos/request/login.dto";
import { User, UserSession } from "@common/modules/database";
import { JwtVerificationService } from "@modules/auth/services/jwt-verification.service";
import { TokenHandlerService } from "@modules/auth/services/token-handler.service";
import { UserLookupService } from "@modules/auth/services/user-lookup.service";
// import { User } from "@common/modules/database/entities/user.entity";
// import { UserSession } from "@common/modules/database/entities/user-session.entity";
import { BadRequestException, Injectable, Logger, NotFoundException, UnauthorizedException } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { JwtService } from "@nestjs/jwt";
import { InjectRepository } from "@nestjs/typeorm";
import * as bcrypt from "bcrypt";
import * as crypto from "crypto";
import { Repository } from "typeorm";

interface TokenPayload {
  sub: string;
  email: string;
  role: string;
  sessionId: string;
  type: "access";
}

interface AuthTokens {
  accessToken: string;
  expiresIn: number;
}

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    @InjectRepository(UserSession)
    private readonly sessionRepository: Repository<UserSession>,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
    private readonly jwtVerification: JwtVerificationService,
    private readonly tokenHandler: TokenHandlerService,
  ) {}
  private readonly logger = new Logger(TokenHandlerService.name);
  /**
   * Hash password using bcrypt
   */
  async hashPassword(password: string): Promise<string> {
    const saltRounds = 10;
    return bcrypt.hash(password, saltRounds);
  }

  /**
   * Verify password against hash
   */
  async verifyPassword(password: string, hash: string): Promise<boolean> {
    return bcrypt.compare(password, hash);
  }

  /**
   * Hash token for storage (SHA-256)
   */
  hashToken(token: string): string {
    return crypto.createHash("sha256").update(token).digest("hex");
  }

  /**
   * Generate JWT tokens (access)
   */
  async generateTokens(user: User, sessionId: string): Promise<AuthTokens> {
    const accessExpiresIn = this.configService.get<number>("JWT_EXPIRES_IN", 3600);

    const payload: Omit<TokenPayload, "type"> = {
      sub: user.id,
      email: user.email,
      role: user.role,
      sessionId,
    };
    console.log("🚀 ~ AuthService ~ generateTokens ~ payload:", payload);

    const accessToken = this.jwtService.sign(
      { ...payload, type: "access" },
      {
        secret: this.configService.get<string>("JWT_SECRET"),
        expiresIn: accessExpiresIn,
      },
    );
    console.log("🚀 ~ AuthService ~ generateTokens ~ accessToken:", accessToken);

    return {
      accessToken,
      expiresIn: accessExpiresIn,
    };
  }

  /**
   * Create session record in database
   */
  async createSession(
    user: User,
    sessionId: string,
    tokens: AuthTokens,
    ipAddress?: string,
    userAgent?: string,
    deviceId?: string,
    deviceInfo?: Record<string, any>,
  ): Promise<UserSession> {
    const now = new Date();
    const accessTokenExpiresAt = new Date(now.getTime() + tokens.expiresIn * 1000);

    const session = this.sessionRepository.create({
      id: sessionId,
      userId: user.id,
      accessTokenHash: this.hashToken(tokens.accessToken),
      accessTokenExpiresAt,
      ipAddress,
      userAgent,
      deviceId,
      deviceInfo,
      isRevoked: false,
      lastUsedAt: now,
    });

    return this.sessionRepository.save(session);
  }

  /**
   * Login with email and password
   */
  async login(loginDto: LoginDto, ipAddress?: string, userAgent?: string) {
    const { entraToken, deviceId, deviceInfo } = loginDto;
    let payload;

    // Step 1: Verify JWT signature and claims
    if (process.env.IGNORE_JWT_VERIFY === "true") {
      payload = this.jwtVerification.decodeToken(entraToken);
    } else {
      payload = await this.jwtVerification.verifyToken(entraToken);
    }

    this.logger.debug(`Token verified; payload keys: ${Object.keys(payload).join(",")}`);

    // Step 2: Handle token (determine type, lookup user, enrich claims)
    const user = await this.tokenHandler.handleTokenValidated(payload);

    const sessionId = crypto.randomUUID();
    const tokens = await this.generateTokens(user, sessionId);

    // Create session
    await this.createSession(user, sessionId, tokens, ipAddress, userAgent, deviceId, deviceInfo);

    // Update last login
    await this.userRepository.update(user.id, { lastLoginAt: new Date() });

    return {
      user: {
        id: user.id,
        email: user.email,
        fullName: user.fullName,
        role: user.role,
        phone: user.phone,
        isActive: user.isActive,
      },
      ...tokens,
    };
  }

  /**
   * Logout - revoke session
   */
  async logout(userId: string, accessToken: string) {
    const accessTokenHash = this.hashToken(accessToken);
    const session = await this.sessionRepository.findOne({ where: { userId, accessTokenHash, isRevoked: false, isDeleted: false } });
    if (session) await this.sessionRepository.update(session.id, { isRevoked: true });
    return {};
  }

  /**
   * Logout from all devices
   */
  async logoutAll(userId: string) {
    await this.sessionRepository.update({ userId, isRevoked: false, isDeleted: false }, { isRevoked: true });
    return {};
  }

  /**
   * Validate user (for JWT strategy)
   */
  async validateUser(userId: string): Promise<User> {
    const user = await this.userRepository.findOne({ where: { id: userId, isDeleted: false, isActive: true } });
    if (!user) throw new UnauthorizedException("User not found or inactive");
    return user;
  }

  /**
   * Get active sessions for user
   */
  async getActiveSessions(userId: string) {
    const sessions = await this.sessionRepository.find({
      where: { userId, isRevoked: false, isDeleted: false },
      order: { createdAt: "DESC" },
    });

    return sessions.map((session) => ({
      id: session.id,
      deviceId: session.deviceId,
      deviceInfo: session.deviceInfo,
      ipAddress: session.ipAddress,
      lastUsedAt: session.lastUsedAt,
      createdAt: session.createdAt,
      expiresAt: session.accessTokenExpiresAt,
    }));
  }

  /**
   * Revoke specific session
   */
  async revokeSession(userId: string, sessionId: string) {
    const session = await this.sessionRepository.findOne({ where: { id: sessionId, userId, isDeleted: false } });
    if (!session) throw new NotFoundException("Session not found");

    await this.sessionRepository.update(sessionId, { isRevoked: true });
    return {};
  }
}
