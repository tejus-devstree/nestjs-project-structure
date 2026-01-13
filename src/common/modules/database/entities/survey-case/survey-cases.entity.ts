import { SURVEY_STATUS } from "@common/constants/constants";
import { Column, Entity, Index, JoinColumn, ManyToOne } from "typeorm";

import { BaseEntity } from "../common/base.entity";
import { SurveyMasterConfig } from "../survey-master/survey-master-configs.entity";
import { User } from "../users/user.entity";
/**
 * Survey-Case fields - column definitions only
 * Not exported - for internal organization only
 */
class SurveyCaseFields extends BaseEntity {
  @Column({ type: "uniqueidentifier", name: "survey_master_config_id", nullable: false })
  surveyMasterConfigId: string;

  @Column({ type: "uniqueidentifier", name: "surveyor_id", nullable: false })
  surveyorId: string;

  @Column({ type: "nvarchar", length: 50, enum: SURVEY_STATUS, default: SURVEY_STATUS.ACTIVE, nullable: false })
  status: SURVEY_STATUS;

  @Column({ type: "datetime2", name: "submitted_at", nullable: true })
  submittedAt: Date;

  // Fields added from CSV schema
  @Column({ type: "nvarchar", length: 100, name: "valuation_type", nullable: true })
  valuationType: string;

  @Column({ type: "nvarchar", length: "MAX", name: "full_address", nullable: true })
  fullAddress: string;

  @Column({ type: "nvarchar", length: 100, name: "internal_reference", nullable: true })
  internalReference: string;

  @Column({ type: "datetime2", name: "appointment_date", nullable: true })
  appointmentDate: Date;

  @Column({ type: "time", name: "appointment_time", nullable: true })
  appointmentTime: string;

  @Column({ type: "nvarchar", length: 50, name: "appointment_contact", nullable: true })
  appointmentContact: string;

  @Column({ type: "nvarchar", length: 50, name: "appointment_contact_number", nullable: true })
  appointmentContactNumber: string;

  @Column({ type: "nvarchar", length: "MAX", name: "contact_notes", nullable: true })
  contactNotes: string;

  @Column({ type: "nvarchar", length: "MAX", name: "property_address", nullable: true })
  propertyAddress: string;

  @Column({ type: "decimal", precision: 18, scale: 2, name: "instructed_ev_pp", nullable: true })
  instructedEvPp: number;

  @Column({ type: "nvarchar", length: 100, name: "property_type", nullable: true })
  propertyType: string;

  @Column({ type: "decimal", precision: 18, scale: 2, name: "loan_amount", nullable: true })
  loanAmount: number;

  @Column({ type: "nvarchar", length: 100, name: "detachment_type", nullable: true })
  detachmentType: string;

  @Column({ type: "int", name: "bedrooms", nullable: true })
  bedrooms: number;

  @Column({ type: "nvarchar", length: 50, name: "new_build", nullable: true })
  newBuild: string;

  @Column({ type: "nvarchar", length: 50, name: "lender_form_code", nullable: true })
  lenderFormCode: string;

  @Column({ type: "nvarchar", length: 100, name: "external_reference", nullable: true })
  externalReference: string;

  @Column({ type: "nvarchar", length: 100, name: "product", nullable: true })
  product: string;

  @Column({ type: "nvarchar", length: 100, name: "lender_text", nullable: true })
  lenderName: string;

  @Column({ type: "nvarchar", length: 255, name: "contact_1_name", nullable: true })
  contact1Name: string;

  @Column({ type: "nvarchar", length: 255, name: "contact_2_name", nullable: true })
  contact2Name: string;

  @Column({ type: "bigint", name: "contact_1_phone_number", nullable: true })
  contact1PhoneNumber: number;

  @Column({ type: "bigint", name: "contact_2_phone_number", nullable: true })
  contact2PhoneNumber: number;

  @Column({ type: "nvarchar", length: "MAX", name: "notes", nullable: true })
  notes: string;

  @Column({ type: "nvarchar", length: 255, name: "surveyor_name", nullable: true })
  surveyorName: string;

  @Column({ type: "decimal", precision: 18, scale: 2, name: "valuation", nullable: true })
  valuation: number;

  @Column({ type: "nvarchar", length: 10, name: "current_epc_rating", nullable: true })
  currentEpcRating: string;

  @Column({ type: "int", name: "current_epc_score", nullable: true })
  currentEpcScore: number;

  @Column({ type: "nvarchar", length: 10, name: "potential_epc_rating", nullable: true })
  potentialEpcRating: string;

  @Column({ type: "int", name: "potential_epc_score", nullable: true })
  potentialEpcScore: number;

  @Column({ type: "datetime2", name: "current_certificate_created_date", nullable: true })
  currentCertificateCreatedDate: Date;

  @Column({ type: "datetime2", name: "current_certificate_expiry_date", nullable: true })
  currentCertificateExpiryDate: Date;

  @Column({ type: "datetime2", name: "previous_date_1", nullable: true })
  previousDate1: Date;

  @Column({ type: "decimal", precision: 18, scale: 2, name: "previous_sold_price_1", nullable: true })
  previousSoldPrice1: string;

  @Column({ type: "datetime2", name: "previous_date_2", nullable: true })
  previousDate2: Date;

  @Column({ type: "decimal", precision: 18, scale: 2, name: "previous_sold_price_2", nullable: true })
  previousSoldPrice2: string;

  @Column({ type: "nvarchar", length: 255, name: "construction_type", nullable: true })
  constructionType: string;

  @Column({ type: "int", name: "year_of_construction", nullable: true })
  yearOfConstruction: number;

  @Column({ type: "nvarchar", length: 100, name: "assumed_tenure", nullable: true })
  assumedTenure: string;

  @Column({ type: "nvarchar", length: 50, name: "risk_of_flooding", nullable: true })
  riskOfFlooding: string;

  @Column({ type: "nvarchar", length: 50, name: "risk_of_subsidence", nullable: true })
  riskOfSubsidence: string;

  @Column({ type: "nvarchar", length: 255, name: "contaminated_land_mining_cheshire_brine", nullable: true })
  contaminatedLandMiningCheshireBrine: string;

  @Column({ type: "int", name: "rail_11pm_7am_avg_noise_db", nullable: true })
  rail11pm7amAvgNoiseDb: number;

  @Column({ type: "int", name: "rail_24hr_noise_db", nullable: true })
  rail24hrNoiseDb: number;

  @Column({ type: "int", name: "road_24hr_noise_db", nullable: true })
  road24hrNoiseDb: number;

  @Column({ type: "nvarchar", length: 100, name: "distance_from_crossrail_m", nullable: true })
  distanceFromCrossrailM: string;

  @Column({ type: "nvarchar", length: 100, name: "distance_from_hs2_m", nullable: true })
  distanceFromHs2M: string;

  @Column({ type: "nvarchar", length: 100, name: "distance_from_pylons_m", nullable: true })
  distanceFromPylonsM: string;

  @Column({ type: "nvarchar", length: 100, name: "distance_from_wind_turbines_m", nullable: true })
  distanceFromWindTurbinesM: string;
}

/**
 * Survey Case entity - TypeORM entity with relations
 */
@Entity("survey_cases")
@Index("IDX_survey_cases_survey_config_id", ["surveyMasterConfigId"])
@Index("IDX_survey_cases_status", ["status"])
export class SurveyCase extends SurveyCaseFields {
  @ManyToOne(() => User)
  @JoinColumn({ name: "surveyor_id", foreignKeyConstraintName: "FK_survey_cases_surveyor_id" })
  surveyor: User;

  @ManyToOne(() => SurveyMasterConfig)
  @JoinColumn({ name: "survey_master_config_id", foreignKeyConstraintName: "FK_survey_cases_survey_config_id" })
  surveyMasterConfig: SurveyMasterConfig;
}
