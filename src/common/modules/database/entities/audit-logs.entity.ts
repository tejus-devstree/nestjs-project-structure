import { Column, Entity, Index, JoinColumn, ManyToOne } from "typeorm";

import { BaseEntity } from "./common/base.entity";
import { User } from "./users/user.entity";

/**
 * Audit-log fields - column definitions only
 * Not exported - for internal organization only
 */
class AuditLogFields extends BaseEntity {
  @Column({ type: "uniqueidentifier", name: "session_id", nullable: true })
  sessionId: string;

  @Column({ type: "nvarchar", length: 100, name: "entity_type", nullable: false })
  entityType: string;

  @Column({ type: "uniqueidentifier", name: "entity_id", nullable: false })
  entityId: string;

  @Column({ type: "nvarchar", length: 100, nullable: false })
  action: string;
}

/**
 * Audit log entity - TypeORM entity with relations
 */
@Entity("audit_logs")
@Index("IDX_audit_logs_session_id", ["sessionId"])
@Index("IDX_audit_logs_entity_type", ["entityType"])
@Index("IDX_audit_logs_entity_id", ["entityId"])
@Index("IDX_audit_logs_action", ["action"])
@Index("IDX_audit_logs_created_at", ["createdAt"])
export class AuditLog extends AuditLogFields {
  @ManyToOne(() => User, { nullable: true })
  @JoinColumn({ name: "user_id", foreignKeyConstraintName: "FK_audit_logs_user_id" })
  user: User;
}
