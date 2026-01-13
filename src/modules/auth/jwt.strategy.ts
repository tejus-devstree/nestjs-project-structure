// import { UserSession } from "@common/modules/database/entities/user-session.entity";
import { UserSession } from "@common/modules/database";
import { UsersService } from "@modules/users/users.service";
import { Inject, Injectable, UnauthorizedException } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { PassportStrategy } from "@nestjs/passport";
import { InjectRepository } from "@nestjs/typeorm";
import { createHash } from "crypto";
import { ExtractJwt, Strategy } from "passport-jwt";
import { Repository } from "typeorm";

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy, "jwt") {
  constructor(
    private readonly configService: ConfigService,
    @Inject(UsersService) private readonly usersService: UsersService,
    @InjectRepository(UserSession)
    private readonly sessionRepository: Repository<UserSession>,
  ) {
    const secret = configService.get<string>("JWT_SECRET");
    if (!secret) {
      // Fail fast with a clear error rather than passing undefined
      throw new Error("JWT_SECRET is not set in environment/config");
    }

    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: secret,
      passReqToCallback: true, // Pass request to validate method to get raw token
    });
  }

  async validate(req: any, payload: any) {
    const userId = payload?.sub;
    const sessionId = payload?.sessionId;
    const tokenType = payload?.type;

    if (!userId || !sessionId) {
      throw new UnauthorizedException("Invalid token payload");
    }

    // Validate only access tokens in this strategy
    if (tokenType !== "access") {
      throw new UnauthorizedException("Invalid token type");
    }

    try {
      // Get user
      const user = await this.usersService.findOne(userId);

      if (!user || user.isDeleted || !user.isActive) {
        throw new UnauthorizedException("User not found or inactive");
      }

      // Extract raw token from Authorization header
      const authHeader = req.headers.authorization;
      if (!authHeader) {
        throw new UnauthorizedException("No authorization header");
      }

      const token = authHeader.replace("Bearer ", "");
      const tokenHash = createHash("sha256").update(token).digest("hex");

      // Validate session
      const session = await this.sessionRepository.findOne({
        where: { id: sessionId, userId: user.id },
      });

      if (!session) {
        throw new UnauthorizedException("Session not found");
      }

      if (session.isRevoked) {
        throw new UnauthorizedException("Session has been revoked");
      }

      if (session.accessTokenHash !== tokenHash) {
        throw new UnauthorizedException("Token mismatch");
      }

      if (new Date() > session.accessTokenExpiresAt) {
        throw new UnauthorizedException("Token expired");
      }

      // Update last used timestamp
      await this.sessionRepository.update(session.id, { lastUsedAt: new Date() });
      return {
        id: user.id,
        email: user.email,
        role: user.role,
        sessionId: session.id,
      };
    } catch (error) {
      if (error instanceof UnauthorizedException) {
        throw error;
      }
      throw new UnauthorizedException("Authentication failed");
    }
  }
}
