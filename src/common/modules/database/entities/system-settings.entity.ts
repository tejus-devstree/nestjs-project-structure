import { Column, Entity, Index, JoinColumn, ManyToOne, Unique } from "typeorm";

import { JsonTransformer } from "../transformers/json.transformer";
import { BaseEntity } from "./common/base.entity";
import { User } from "./users/user.entity";

/**
 * System-setting fields - column definitions only
 * Not exported - for internal organization only
 */
class SystemSettingFields extends BaseEntity {
  @Column({ type: "nvarchar", length: 255, unique: true, nullable: false })
  key: string;

  @Column({ type: "nvarchar", length: "MAX", nullable: false, transformer: new JsonTransformer() })
  value: any;

  @Column({ type: "nvarchar", length: "MAX", nullable: true })
  description: string;

  @Column({ type: "bit", name: "is_public", default: false })
  isPublic: boolean;

  @Column({ type: "uniqueidentifier", name: "updated_by", nullable: true })
  updatedBy: string;
}

/**
 * System setting entity - TypeORM entity with relations
 */
@Entity("system_settings")
@Unique("UQ_system_settings_key", ["key"])
@Index("IDX_system_settings_key", ["key"])
@Index("IDX_system_settings_is_public", ["isPublic"])
export class SystemSetting extends SystemSettingFields {
  @ManyToOne(() => User, { nullable: true })
  @JoinColumn({ name: "updated_by", foreignKeyConstraintName: "FK_system_settings_updated_by" })
  updatedByUser: User;
}
