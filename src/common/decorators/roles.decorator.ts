import { USER_ROLE } from "@common/constants/constants";
import { SetMetadata } from "@nestjs/common";

export const ROLES_KEY = "roles";
export const Roles = (...roles: USER_ROLE[]) => SetMetadata(ROLES_KEY, roles);
