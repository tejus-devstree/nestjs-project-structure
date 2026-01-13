import { Column, Entity, Index, JoinColumn, ManyToOne, Unique } from "typeorm";

import { BaseEntity } from "../common/base.entity";
import { User } from "../users/user.entity";

/**
 * Survey-answer fields - column definitions only
 * Not exported - for internal organization only
 */
class SurveyMasterAnswerFields extends BaseEntity {
  @Column({ type: "uniqueidentifier", name: "session_id", nullable: false })
  sessionId: string;

  @Column({ type: "nvarchar", length: 100, name: "question_id", nullable: false })
  questionId: string;

  @Column({ type: "nvarchar", length: 100, name: "section_id", nullable: false })
  sectionId: string;

  @Column({
    type: "nvarchar",
    length: 50,
    name: "question_type",
    nullable: false,
    enum: ["text", "multiple_choice", "single_choice", "rating", "date", "number"],
  })
  questionAnswerType: string;

  @Column({ type: "nvarchar", length: 255, nullable: false })
  answerId: string;

  @Column({ type: "nvarchar", length: "MAX", nullable: true })
  answerText: string;

  @Column({ type: "datetime2", name: "answered_at", default: () => "GETDATE()" })
  answeredAt: Date;

  @Column({ type: "datetime2", name: "device_timestamp", nullable: true })
  deviceTimestamp: Date;

  @Column({ type: "uniqueidentifier", name: "answered_by", nullable: true })
  answeredBy: string;
}

/**
 * Survey answer entity - TypeORM entity with relations
 */
@Entity("survey_master_answers")
@Unique("UQ_survey_master_answers_session_question", ["sessionId", "questionId"])
@Index("IDX_survey_master_answers_session_id", ["sessionId"])
@Index("IDX_survey_master_answers_question_id", ["questionId"])
@Index("IDX_survey_master_answers_answered_at", ["answeredAt"])
export class SurveyMasterAnswer extends SurveyMasterAnswerFields {
  @ManyToOne(() => User)
  @JoinColumn({ name: "answered_by", foreignKeyConstraintName: "FK_survey_master_answers_answered_by" })
  answeredByUser: User;
}
