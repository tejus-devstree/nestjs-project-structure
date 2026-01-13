import { Column, Entity, Index, JoinColumn, ManyToOne, Unique } from "typeorm";

import { BaseEntity } from "../common/base.entity";
import { SurveyMasterConfig } from "./survey-master-configs.entity";

/**
 * Code-definition fields - column definitions only
 * Not exported - for internal organization only
 */
class CodeDefinitionFields extends BaseEntity {
  @Column({ type: "uniqueidentifier", name: "survey_master_config_id", nullable: false })
  surveyMasterConfigId: string;

  @Column({ type: "nvarchar", length: 100, nullable: false })
  code: string;

  @Column({ type: "nvarchar", length: "MAX", nullable: true })
  description: string;

  @Column({ type: "nvarchar", length: "MAX", nullable: true })
  default: string;
}

/**
 * Code definition entity - TypeORM entity with relations
 */
@Entity("survey_master_code_definitions")
@Unique("UQ_survey_master_code_definitions_config_code", ["surveyMasterConfigId", "code"])
@Index("IDX_survey_master_code_definitions_survey_master_config_id", ["surveyMasterConfigId"])
@Index("IDX_survey_master_code_definitions_code", ["code"])
export class CodeDefinition extends CodeDefinitionFields {
  @ManyToOne(() => SurveyMasterConfig)
  @JoinColumn({ name: "survey_master_config_id", foreignKeyConstraintName: "FK_survey_master_code_definitions_survey_master_config_id" })
  surveyConfig: SurveyMasterConfig;
}
