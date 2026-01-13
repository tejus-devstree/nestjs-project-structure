import { Column, Entity, Index, JoinColumn, ManyToOne, Unique } from "typeorm";

import { BaseEntity } from "../common/base.entity";
import { User } from "../users/user.entity";
import { SurveyCaseSession } from "./survey-case-session.entity";
import { SurveyMasterAnswer } from "../survey-master/survey-master-answers.entity";

/**
 * Survey-answer fields - column definitions only
 * Not exported - for internal organization only
 */
class SurveyCaseAnswerFields extends BaseEntity {
  @Column({ type: "uniqueidentifier", name: "survey_case_session_id", nullable: false })
  surveyCaseSessionId: string;

  @Column({ type: "uniqueidentifier", name: "survey_master_question_id", nullable: false })
  surveyMasterQuestionId: string;

  @Column({ type: "nvarchar", name: "answer_type", length: 20, nullable: true })
  answerType: string;

  @Column({ type: "uniqueidentifier", name: "survey_master_answer_id", nullable: true })
  surveyMasterAnswerId: string;

  @Column({ type: "nvarchar", name: "answer_text", length: "MAX", nullable: true })
  answerText: string;

  @Column({ type: "datetime2", name: "answered_at", default: () => "GETDATE()" })
  answeredAt: Date;

  @Column({ type: "uniqueidentifier", name: "answered_by", nullable: true })
  answeredBy: string;
}

/**
 * Survey answer entity - TypeORM entity with relations
 */
@Entity("survey_case_answers")
@Index("IDX_survey_case_answers_session_id", ["surveyCaseSessionId"])
@Index("IDX_survey_case_answers_question_id", ["surveyMasterQuestionId"])
@Index("IDX_survey_case_answers_answered_at", ["answeredAt"])
export class SurveyCaseAnswer extends SurveyCaseAnswerFields {
  @ManyToOne(() => SurveyCaseSession)
  @JoinColumn({ name: "survey_case_session_id", foreignKeyConstraintName: "FK_survey_case_answers_survey_case_session_id" })
  surveyCaseSession: SurveyCaseSession;

  @ManyToOne(() => User)
  @JoinColumn({ name: "answered_by", foreignKeyConstraintName: "FK_survey_case_answers_answered_by" })
  answeredByUser: User;

  @ManyToOne(() => SurveyMasterAnswer)
  @JoinColumn({ name: "answer_id", foreignKeyConstraintName: "FK_survey_case_answers_answer_id" })
  surveyMasterAnswer: SurveyMasterAnswer;
}
