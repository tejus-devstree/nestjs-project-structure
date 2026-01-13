import { Column, Entity, Index, Unique } from "typeorm";

import { USER_ROLE } from "../../../../constants/constants";
import { BaseEntity } from "../common/base.entity";

/**
 * User fields - column definitions only
 * Not exported - for internal organization only
 */
class UserFields extends BaseEntity {
  @Column({ type: "nvarchar", length: 255, unique: true, nullable: false })
  email: string;

  @Column({ type: "nvarchar", length: 255, name: "provider_user_id", nullable: true })
  providerUserId: string;

  @Column({ type: "nvarchar", length: 255, name: "password_hash", nullable: false })
  passwordHash: string;

  @Column({ type: "nvarchar", length: 255, name: "full_name", nullable: false })
  fullName: string;

  @Column({ type: "nvarchar", length: 20, nullable: true })
  phone: string;

  @Column({ type: "nvarchar", length: 50, enum: USER_ROLE, default: USER_ROLE.SURVEYOR, nullable: false })
  role: USER_ROLE;

  @Column({ type: "bit", name: "is_active", default: true })
  isActive: boolean;

  @Column({ type: "datetime2", name: "last_login_at", nullable: true })
  lastLoginAt: Date;

  @Column({ type: "datetime2", name: "last_activity_date", nullable: true })
  lastActivityDate: Date;

  @Column({ type: "bit", name: "is_active_within_app", default: true })
  isActiveWithinApp: boolean;
}

/**
 * User entity - TypeORM entity with relations
 */
@Entity("users")
@Unique("UQ_users_email", ["email"])
@Index("IDX_users_email", ["email"])
@Index("IDX_users_role", ["role"])
@Index("IDX_users_is_active", ["isActive"])
export class User extends UserFields {}
