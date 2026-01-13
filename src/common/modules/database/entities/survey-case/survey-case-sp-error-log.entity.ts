import { Column, Entity, Index, JoinColumn, ManyToOne } from "typeorm";

import { BaseEntity } from "../common/base.entity";
import { SurveyCaseInbox } from "./survey-case-inbox.entity";

class SurveyCaseSpErrorLog extends BaseEntity {
  @Column({ type: "nvarchar", length: 200, name: "procedure_name" })
  procedureName: string;

  @Column({ type: "uniqueidentifier", name: "inbox_id", nullable: true })
  inboxId?: string;

  @ManyToOne(() => SurveyCaseInbox, { nullable: true })
  @JoinColumn({ name: "inbox_id", foreignKeyConstraintName: "FK_survey_case_sp_error_logs_inbox_id" })
  inbox?: SurveyCaseInbox;

  @Column({ type: "int", name: "error_number", nullable: true })
  errorNumber?: number;

  @Column({ type: "int", name: "error_severity", nullable: true })
  errorSeverity?: number;

  @Column({ type: "int", name: "error_state", nullable: true })
  errorState?: number;

  @Column({ type: "int", name: "error_line", nullable: true })
  errorLine?: number;

  @Column({ type: "nvarchar", length: "MAX", name: "error_message" })
  errorMessage: string;
}
@Entity("survey_case_sp_error_logs")
@Index("IDX_survey_case_sp_error_logs_inbox_id", ["inboxId"])
export class survey_case_sp_error_log extends SurveyCaseSpErrorLog {}
