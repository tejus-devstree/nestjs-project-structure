import { Column, Entity, Index, JoinColumn, ManyToOne } from "typeorm";

import { BaseEntity } from "../common/base.entity";
import { User } from "../users/user.entity";
import { SurveyCaseSession } from "./survey-case-session.entity";

/**
 * Survey-attachment fields - column definitions only
 * Not exported - for internal organization only
 */
class SurveyCaseAttachmentFields extends BaseEntity {
  @Column({ type: "uniqueidentifier", name: "survey_case_session_id", nullable: false })
  surveyCaseSessionId: string;

  @Column({ type: "nvarchar", length: 100, name: "survey_master_question_id", nullable: true })
  surveyMasterQuestionId: string;

  @Column({ type: "nvarchar", length: 100, name: "attachment_name", nullable: false })
  attachmentName: string;

  @Column({ type: "nvarchar", length: 1000, name: "storage_path", nullable: false })
  storagePath: string;

  @Column({ type: "nvarchar", length: 1000, name: "thumbnail_path", nullable: true })
  thumbnailPath: string;

  @Column({ type: "uniqueidentifier", name: "uploaded_by", nullable: false })
  uploadedBy: string;
}

/**
 * Survey attachment entity - TypeORM entity with relations
 */
@Entity("survey_case_attachments")
@Index("IDX_survey_case_attachments_survey_case_session_id", ["surveyCaseSessionId"])
@Index("IDX_survey_case_attachments_survey_master_question_id", ["surveyMasterQuestionId"])
export class SurveyCaseAttachment extends SurveyCaseAttachmentFields {
  @ManyToOne(() => SurveyCaseSession)
  @JoinColumn({ name: "survey_case_session_id", foreignKeyConstraintName: "FK_survey_case_attachments_survey_case_session_id" })
  surveyCaseSession: SurveyCaseSession;

  @ManyToOne(() => User)
  @JoinColumn({ name: "uploaded_by", foreignKeyConstraintName: "FK_survey_case_attachments_uploaded_by" })
  uploadedByUser: User;
}
