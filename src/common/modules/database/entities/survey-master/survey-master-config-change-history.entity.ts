import { Column, Entity, Index, JoinColumn, ManyToOne } from "typeorm";

import { BaseEntity } from "../common/base.entity";
import { User } from "../users/user.entity";
import { SurveyMasterConfig } from "./survey-master-configs.entity";

/**
 * Config-change-history fields - column definitions only
 * Not exported - for internal organization only
 */
class ConfigChangeHistoryFields extends BaseEntity {
  @Column({ type: "uniqueidentifier", name: "survey_master_config_id", nullable: false })
  surveyMasterConfigId: string;

  @Column({ type: "nvarchar", length: 20, nullable: false })
  version: string;

  @Column({ type: "uniqueidentifier", name: "changed_by", nullable: false })
  changedBy: string;

  @Column({ type: "nvarchar", length: "MAX", name: "change_summary", nullable: true })
  changeSummary: string;
}

/**
 * Config change history entity - TypeORM entity with relations
 */
@Entity("survey_master_config_change_history")
@Index("IDX_survey_master_config_change_history_survey_master_config_id", ["surveyMasterConfigId"])
@Index("IDX_survey_master_config_change_history_version", ["version"])
@Index("IDX_survey_master_config_change_history_created_at", ["createdAt"])
export class ConfigChangeHistory extends ConfigChangeHistoryFields {
  @ManyToOne(() => SurveyMasterConfig)
  @JoinColumn({ name: "survey_master_config_id", foreignKeyConstraintName: "FK_survey_master_config_change_history_survey_master_config_id" })
  surveyConfig: SurveyMasterConfig;

  @ManyToOne(() => User)
  @JoinColumn({ name: "changed_by", foreignKeyConstraintName: "FK_survey_master_config_change_history_changed_by" })
  changedByUser: User;
}
