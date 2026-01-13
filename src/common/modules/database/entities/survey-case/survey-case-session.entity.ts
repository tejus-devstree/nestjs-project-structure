import { SURVEY_STATUS } from "@common/constants/constants";
import { Column, Entity, Index, JoinColumn, ManyToOne } from "typeorm";
import { BaseEntity } from "../common/base.entity";
import { Lender } from "../lenders.entity";
import { SurveyMasterConfig } from "../survey-master/survey-master-configs.entity";
import { SurveyCase } from "./survey-cases.entity";
import { UserSession } from "../users/user-sessions.entity";

/**
 * Survey-session fields - column definitions only
 * Not exported - for internal organization only
 */
class SurveyCaseSessionFields extends BaseEntity {
  @Column({ type: "uuid", name: "survey_case_id", nullable: false })
  surveyCaseId: string;

  @Column({ type: "uuid", name: "user_session_id", nullable: false })
  userSessionId: string;

  @Column({ type: "nvarchar", length: 50, enum: SURVEY_STATUS, default: SURVEY_STATUS.IN_PROGRESS, nullable: false })
  status: SURVEY_STATUS;

  @Column({ type: "datetime2", name: "started_at", default: () => "CURRENT_TIMESTAMP" })
  startedAt: Date;

  @Column({ type: "datetime2", name: "completed_at", nullable: true })
  completedAt: Date;

  @Column({ type: "datetime2", name: "submitted_at", nullable: true })
  submittedAt: Date;
}

/**
 * Survey session entity - TypeORM entity with relations
 */
@Entity("survey_case_sessions")
@Index("IDX_survey_sessions_survey_case_id", ["surveyCaseId"])
@Index("IDX_survey_sessions_user_session_id", ["userSessionId"])
@Index("IDX_survey_sessions_status", ["status"])
export class SurveyCaseSession extends SurveyCaseSessionFields {
  @ManyToOne(() => SurveyCase)
  @JoinColumn({ name: "survey_case_id", foreignKeyConstraintName: "FK_survey_sessions_survey_case_id" })
  surveyCase: SurveyCase;

  @ManyToOne(() => UserSession)
  @JoinColumn({ name: "user_session_id", foreignKeyConstraintName: "FK_survey_sessions_user_session_id" })
  userSession: UserSession;
}
