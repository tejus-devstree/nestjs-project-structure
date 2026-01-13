import { Column, Entity, Index, JoinColumn, ManyToOne, Unique } from "typeorm";

import { JsonTransformer } from "../../transformers/json.transformer";
import { BaseEntity } from "../common/base.entity";
import { SurveyCaseSession } from "./survey-case-session.entity";

/**
 * Survey-code fields - column definitions only
 * Not exported - for internal organization only
 */
class SurveyCaseCodeFields extends BaseEntity {
  @Column({ type: "uniqueidentifier", name: "survey_case_session_id", nullable: false })
  surveyCaseSessionId: string;

  @Column({ type: "nvarchar", length: 100, nullable: false })
  code: string;

  @Column({ type: "nvarchar", length: "MAX", nullable: false, transformer: new JsonTransformer() })
  value: any;

  @Column({ type: "datetime2", name: "computed_at", default: () => "GETDATE()" })
  computedAt: Date;
}

/**
 * Survey code entity - TypeORM entity with relations
 */
@Entity("survey_case_codes")
@Index("IDX_survey_case_codes_survey_case_session_id", ["surveyCaseSessionId"])
@Index("IDX_survey_case_codes_code", ["code"])
export class SurveyCaseCode extends SurveyCaseCodeFields {
  @ManyToOne(() => SurveyCaseSession)
  @JoinColumn({ name: "survey_case_session_id", foreignKeyConstraintName: "FK_survey_case_codes_survey_case_session_id" })
  surveyCaseSession: SurveyCaseSession;
}
