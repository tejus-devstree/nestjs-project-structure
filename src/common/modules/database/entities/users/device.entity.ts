import { DEVICE_PLATFORM } from "@common/constants/constants";
import { Column, Entity, Index, JoinColumn, ManyToOne, Unique } from "typeorm";

import { BaseEntity } from "../common/base.entity";
import { User } from "./user.entity";

/**
 * Device fields - column definitions only
 * Not exported - for internal organization only
 */
class DeviceFields extends BaseEntity {
  @Column({ type: "nvarchar", length: 255, name: "device_id", unique: true, nullable: false })
  deviceId: string;

  @Column({ type: "uniqueidentifier", name: "user_id", nullable: false })
  userId: string;

  @Column({ type: "nvarchar", length: 50, enum: DEVICE_PLATFORM, nullable: false })
  platform: DEVICE_PLATFORM;

  @Column({ type: "nvarchar", length: 50, name: "os_version", nullable: true })
  osVersion: string;

  @Column({ type: "nvarchar", length: 50, name: "app_version", nullable: true })
  appVersion: string;

  @Column({ type: "nvarchar", length: 255, name: "device_model", nullable: true })
  deviceModel: string;

  @Column({ type: "nvarchar", length: 255, name: "device_name", nullable: true })
  deviceName: string;

  @Column({ type: "nvarchar", length: 500, name: "push_token", nullable: true })
  pushToken: string;

  @Column({ type: "bit", name: "is_active", default: true })
  isActive: boolean;

  @Column({ type: "datetime2", name: "last_sync_at", nullable: true })
  lastSyncAt: Date;

  @Column({ type: "datetime2", name: "registered_at", default: () => "GETDATE()" })
  registeredAt: Date;
}

/**
 * Device entity - TypeORM entity with relations
 */
@Entity("devices")
@Unique("UQ_devices_device_id", ["deviceId"])
@Index("IDX_devices_device_id", ["deviceId"])
@Index("IDX_devices_user_id", ["userId"])
@Index("IDX_devices_platform", ["platform"])
@Index("IDX_devices_is_active", ["isActive"])
@Index("IDX_devices_last_sync_at", ["lastSyncAt"])
export class Device extends DeviceFields {
  @ManyToOne(() => User)
  @JoinColumn({ name: "user_id", foreignKeyConstraintName: "FK_devices_user_id" })
  user: User;
}
