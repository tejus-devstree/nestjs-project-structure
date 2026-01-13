import { ExecutionContext, Injectable, UnauthorizedException } from "@nestjs/common";
import { AuthGuard } from "@nestjs/passport";

@Injectable()
export class JwtAuthGuard extends AuthGuard("jwt") {
  canActivate(context: ExecutionContext) {
    const req = context.switchToHttp().getRequest();
    console.log(`🔒 [JwtAuthGuard] Processing request: ${req.method} ${req.url}`);

    // Check if Authorization header exists
    const authHeader = req.headers.authorization;
    if (!authHeader) {
      console.log(`🔒 [JwtAuthGuard] ERROR: No Authorization header found`);
      throw new UnauthorizedException("No authorization header found");
    }

    // Check if format is correct (Bearer TOKEN)
    const parts = authHeader.split(" ");
    if (parts.length !== 2 || parts[0] !== "Bearer") {
      console.log(`🔒 [JwtAuthGuard] ERROR: Invalid Authorization format`);
      throw new UnauthorizedException("Invalid authorization format");
    }

    console.log(`🔒 [JwtAuthGuard] Authorization header present, delegating to JWT strategy`);
    return super.canActivate(context);
  }

  handleRequest(err, user, info) {
    if (err) {
      console.log(`🔒 [JwtAuthGuard] ERROR: Exception during authentication:`, err.message);
      throw err;
    }

    if (!user) {
      console.log(`🔒 [JwtAuthGuard] ERROR: User not found or invalid token`);
      if (info) {
        console.log(`🔒 [JwtAuthGuard] JWT Error details:`, info.message);
      }
      throw new UnauthorizedException("Invalid token or user not found");
    }

    console.log(`🔒 [JwtAuthGuard] User successfully authenticated: ${user.email}`);
    return user;
  }
}
