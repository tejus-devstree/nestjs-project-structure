import { Column, Entity, Index, JoinColumn, ManyToOne } from "typeorm";

import { BaseEntity } from "../common/base.entity";
import { User } from "./user.entity";

/**
 * Notification fields - column definitions only
 * Not exported - for internal organization only
 */
class NotificationFields extends BaseEntity {
  @Column({ type: "uniqueidentifier", name: "user_id", nullable: false })
  userId: string;

  @Column({ type: "nvarchar", length: 255, nullable: false })
  title: string;

  @Column({ type: "nvarchar", length: "MAX", nullable: false })
  message: string;

  @Column({ type: "nvarchar", length: 100, nullable: false })
  type: string;

  @Column({ type: "uniqueidentifier", name: "reference_id", nullable: true })
  referenceId: string;

  @Column({ type: "nvarchar", length: 100, name: "reference_type", nullable: true })
  referenceType: string;

  @Column({ type: "bit", name: "is_read", default: false })
  isRead: boolean;

  @Column({ type: "datetime2", name: "read_at", nullable: true })
  readAt: Date;
}

/**
 * Notification entity - TypeORM entity with relations
 */
@Entity("notifications")
@Index("IDX_notifications_user_id", ["userId"])
@Index("IDX_notifications_is_read", ["isRead"])
@Index("IDX_notifications_created_at", ["createdAt"])
@Index("IDX_notifications_type", ["type"])
export class Notification extends NotificationFields {
  @ManyToOne(() => User)
  @JoinColumn({ name: "user_id", foreignKeyConstraintName: "FK_notifications_user_id" })
  user: User;
}
