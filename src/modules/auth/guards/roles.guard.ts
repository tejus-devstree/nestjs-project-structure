import { USER_ROLE } from "@common/constants/constants";
import { ROLES_KEY } from "@common/decorators/roles.decorator";
import { CanActivate, ExecutionContext, ForbiddenException, Injectable } from "@nestjs/common";
import { Reflector } from "@nestjs/core";

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredRoles = this.reflector.getAllAndOverride<USER_ROLE[]>(ROLES_KEY, [context.getHandler(), context.getClass()]);
    if (!requiredRoles || requiredRoles.length === 0) {
      return true;
    }

    const request = context.switchToHttp().getRequest();
    const user = request.user;

    if (!user?.role) {
      throw new ForbiddenException("Access denied: role missing");
    }

    if (!requiredRoles.includes(user.role as USER_ROLE)) {
      throw new ForbiddenException("Access denied: insufficient role");
    }

    return true;
  }
}
