import { Column, Entity, Index, JoinColumn, ManyToOne } from "typeorm";

import { BaseEntity } from "../common/base.entity";
import { SurveyMasterConfig } from "./survey-master-configs.entity";

/**
 * Survey-Master-Page fields - column definitions only
 * Not exported - for internal organization only
 */
class SurveyMasterPageFields extends BaseEntity {
  @Column({ type: "uniqueidentifier", name: "survey_master_config_id", nullable: false })
  surveyMasterConfigId: string;

  @Column({ type: "nvarchar", length: 255, nullable: false })
  name: string;

  @Column({ type: "nvarchar", length: "MAX", nullable: true })
  description: string;

  @Column({ type: "int", name: "order_index", nullable: false })
  orderIndex: number;
}

/**
 * Survey Master Page entity - TypeORM entity with relations
 */
@Entity("survey_master_pages")
@Index("IDX_survey_master_pages_survey_master_config_id", ["surveyMasterConfigId"])
@Index("IDX_survey_master_pages_order_index", ["orderIndex"])
export class SurveyMasterPage extends SurveyMasterPageFields {
  @ManyToOne(() => SurveyMasterConfig)
  @JoinColumn({ name: "survey_master_config_id", foreignKeyConstraintName: "FK_survey_master_pages_survey_config_id" })
  surveyConfig: SurveyMasterConfig;
}
