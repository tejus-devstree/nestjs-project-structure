import { Column, Entity, Index, JoinColumn, ManyToOne } from "typeorm";

import { QUESTION_TYPE } from "../../../../constants/constants";
import { JsonTransformer } from "../../transformers/json.transformer";
import { BaseEntity } from "../common/base.entity";
import { SurveyMasterSection } from "./survey-master-sections.entity";

/**
 * Survey-question fields - column definitions only
 * Not exported - for internal organization only
 */
class SurveyMasterQuestionFields extends BaseEntity {
  @Column({ type: "uniqueidentifier", name: "section_id", nullable: false })
  sectionId: string;

  @Column({ type: "nvarchar", length: 255, nullable: false, default: "" })
  processId: string;

  @Column({ type: "nvarchar", length: "MAX", nullable: false })
  text: string;

  @Column({ type: "nvarchar", length: 50, enum: QUESTION_TYPE, nullable: false })
  type: QUESTION_TYPE;

  @Column({ type: "int", name: "order_index", nullable: false })
  orderIndex: number;

  @Column({ type: "bit", name: "is_required", default: true })
  isRequired: boolean;

  @Column({ type: "nvarchar", length: "MAX", name: "validation_rules", nullable: true, transformer: new JsonTransformer() })
  validationRules: Record<string, any>;

  @Column({ type: "nvarchar", length: "MAX", name: "conditional_display", nullable: true, transformer: new JsonTransformer() })
  conditionalDisplay: Record<string, any>;
}

/**
 * Survey question entity - TypeORM entity with relations
 */
@Entity("survey_master_questions")
@Index("IDX_survey_master_questions_section_id", ["sectionId"])
@Index("IDX_survey_master_questions_order_index", ["orderIndex"])
export class SurveyMasterQuestion extends SurveyMasterQuestionFields {
  @ManyToOne(() => SurveyMasterSection)
  @JoinColumn({ name: "section_id", foreignKeyConstraintName: "FK_survey_master_questions_section_id" })
  section: SurveyMasterSection;
}
