import { SURVEY_MASTER_SECTION_TYPE } from "@common/constants/constants";
import { Column, Entity, Index, JoinColumn, ManyToOne } from "typeorm";

import { BaseEntity } from "../common/base.entity";
import { SurveyMasterConfig } from "./survey-master-configs.entity";
import { SurveyMasterPage } from "./survey-master-pages.entity";

/**
 * Survey-Master-Section fields - column definitions only
 * Not exported - for internal organization only
 */
class SurveyMasterSectionFields extends BaseEntity {
  // @Column({ type: "nvarchar", length: 100, name: "section_id", nullable: true })
  // sectionId: string;

  @Column({ type: "uniqueidentifier", name: "survey_master_page_id", nullable: false })
  surveyMasterPageId: string;

  @Column({ type: "uniqueidentifier", name: "survey_master_config_id", nullable: false })
  surveyMasterConfigId: string;

  @Column({ type: "nvarchar", length: 255, nullable: false })
  name: string;

  @Column({ type: "nvarchar", length: "MAX", nullable: true })
  description: string;

  @Column({ type: "nvarchar", length: 50, enum: SURVEY_MASTER_SECTION_TYPE, default: SURVEY_MASTER_SECTION_TYPE.SINGLE_QUESTION, nullable: false })
  status: SURVEY_MASTER_SECTION_TYPE;

  @Column({ type: "int", name: "order_index", nullable: false })
  orderIndex: number;

  @Column({ type: "bit", name: "is_required", default: true })
  isRequired: boolean;
}

/**
 * Survey Master Section entity - TypeORM entity with relations
 */
@Entity("survey_master_sections")
@Index("IDX_survey_master_sections_survey_master_page_id", ["surveyMasterPageId"])
@Index("IDX_survey_master_sections_survey_config_id", ["surveyMasterConfigId"])
@Index("IDX_survey_master_sections_order_index", ["orderIndex"])
export class SurveyMasterSection extends SurveyMasterSectionFields {
  @ManyToOne(() => SurveyMasterPage)
  @JoinColumn({ name: "survey_master_page_id", foreignKeyConstraintName: "FK_survey_master_sections_survey_master_page_id" })
  surveyMasterPage: SurveyMasterPage;

  @ManyToOne(() => SurveyMasterConfig)
  @JoinColumn({ name: "survey_master_config_id", foreignKeyConstraintName: "FK_survey_master_sections_survey_config_id" })
  surveyConfig: SurveyMasterConfig;
}
