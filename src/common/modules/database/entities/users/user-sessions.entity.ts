import { Column, Entity, Index, JoinColumn, ManyToOne } from "typeorm";

import { JsonTransformer } from "../../transformers/json.transformer";
import { BaseEntity } from "../common/base.entity";
import { User } from "./user.entity";

/**
 * User-session fields - column definitions only
 * Not exported - for internal organization only
 */
class UserSessionFields extends BaseEntity {
  @Column({ type: "uniqueidentifier", name: "user_id", nullable: false })
  userId: string;

  @Column({ type: "nvarchar", length: 255, name: "device_id", nullable: true })
  deviceId: string;

  @Column({ type: "nvarchar", length: "MAX", name: "device_info", nullable: true, transformer: new JsonTransformer() })
  deviceInfo: Record<string, any>;

  @Column({ type: "nvarchar", length: 500, name: "access_token_hash", nullable: true })
  accessTokenHash: string;

  @Column({ type: "nvarchar", length: 45, name: "ip_address", nullable: true })
  ipAddress: string;

  @Column({ type: "nvarchar", length: "MAX", name: "user_agent", nullable: true })
  userAgent: string;

  @Column({ type: "datetime2", name: "access_token_expires_at", nullable: true })
  accessTokenExpiresAt: Date;

  @Column({ type: "bit", name: "is_revoked", default: false })
  isRevoked: boolean;

  @Column({ type: "datetime2", name: "last_used_at", nullable: true })
  lastUsedAt: Date;
}

/**
 * User session entity - TypeORM entity with relations
 */
@Entity("user_sessions")
@Index("IDX_user_sessions_user_id", ["userId"])
@Index("IDX_user_sessions_access_token_hash", ["accessTokenHash"])
@Index("IDX_user_sessions_access_token_expires_at", ["accessTokenExpiresAt"])
@Index("IDX_user_sessions_is_revoked", ["isRevoked"])
export class UserSession extends UserSessionFields {
  @ManyToOne(() => User)
  @JoinColumn({ name: "user_id", foreignKeyConstraintName: "FK_user_sessions_user_id" })
  user: User;
}
