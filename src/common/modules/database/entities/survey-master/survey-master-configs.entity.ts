import { Column, Entity, Index, JoinColumn, ManyToOne, Unique } from "typeorm";

import { SURVEY_STATUS } from "../../../../constants/constants";
import { BaseEntity } from "../common/base.entity";
import { Lender } from "../lenders.entity";
import { User } from "../users/user.entity";
/**
 * Survey-config fields - column definitions only
 * Not exported - for internal organization only
 */
class SurveyMasterConfigFields extends BaseEntity {
  @Column({ type: "uniqueidentifier", name: "lender_id", nullable: false })
  lenderId: string;

  @Column({ type: "int", name: "flow_id", nullable: false })
  flowId: number;

  @Column({ type: "nvarchar", length: 255, nullable: false })
  name: string;

  @Column({ type: "nvarchar", length: 20, nullable: false })
  version: string;

  @Column({ type: "nvarchar", length: "MAX", nullable: true })
  description: string;

  @Column({ type: "nvarchar", length: 50, name: "estimated_time", nullable: true })
  estimatedTime: string;

  @Column({ type: "nvarchar", length: 50, enum: SURVEY_STATUS, default: SURVEY_STATUS.ACTIVE, nullable: false })
  status: SURVEY_STATUS;

  @Column({ type: "bit", name: "is_latest", default: true })
  isLatest: boolean;

  @Column({ type: "datetime2", name: "published_at", nullable: true })
  publishedAt: Date;

  @Column({ type: "uniqueidentifier", name: "published_by", nullable: true })
  publishedBy: string;

  @Column({ type: "text", name: "file_blob_name", default: "", nullable: true })
  fileBlobName: string;
}

/**
 * Survey config entity - TypeORM entity with relations
 */
@Entity("survey_master_configs")
@Unique("UQ_survey_master_configs_lender_version_name", ["lenderId", "version", "name"])
@Index("IDX_survey_master_configs_lender_id", ["lenderId"])
@Index("IDX_survey_master_configs_status", ["status"])
@Index("IDX_survey_master_configs_is_latest", ["isLatest"])
export class SurveyMasterConfig extends SurveyMasterConfigFields {
  @ManyToOne(() => Lender)
  @JoinColumn({ name: "lender_id", foreignKeyConstraintName: "FK_survey_master_configs_lender_id" })
  lender: Lender;

  @ManyToOne(() => User, { nullable: true })
  @JoinColumn({ name: "published_by", foreignKeyConstraintName: "FK_survey_master_configs_published_by" })
  publishedByUser: User;

  @ManyToOne(() => User)
  @JoinColumn({ name: "created_by", foreignKeyConstraintName: "FK_survey_master_configs_created_by" })
  createdByUser: User;
}
