import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { Expose, Type } from "class-transformer";
import { IsNotEmpty, IsNumber, IsOptional, IsString, Matches } from "class-validator";

export class CreateSurveyCaseDto {
  @ApiProperty({ description: "Survey master config ID" })
  @IsNotEmpty()
  @Matches(/^[0-9A-Fa-f]{8}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{12}$/, { message: "Must be a valid UUID" })
  @Expose()
  surveyMasterConfigId: string;

  @ApiProperty({ description: "Lender ID" })
  @IsNotEmpty()
  @Matches(/^[0-9A-Fa-f]{8}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{12}$/, { message: "lenderId must be a valid UUID" })
  @Expose()
  lenderId: string;

  @ApiProperty({ description: "Surveyor ID" })
  @IsNotEmpty()
  @Matches(/^[0-9A-Fa-f]{8}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{12}$/, { message: "Must be a valid UUID" })
  @Expose()
  surveyorId: string;

  @ApiPropertyOptional({ description: "Status" })
  @IsOptional()
  @IsString()
  @Expose()
  status?: string;

  // Optional CSV fields
  @ApiPropertyOptional({ example: "123456" })
  @IsOptional()
  @IsString()
  @Expose()
  entraId?: string;

  @ApiPropertyOptional({ example: 1 })
  @IsOptional()
  @IsNumber({}, { message: "flowId must be a number" })
  @Expose()
  flowId?: number;

  @ApiPropertyOptional({ example: "MV" })
  @IsOptional()
  @IsString()
  @Expose()
  valuationType?: string;

  @ApiPropertyOptional({ example: "2 Smith Street, Hucknall, Nottingham, NG7 4BC" })
  @IsOptional()
  @IsString()
  @Expose()
  fullAddress?: string;

  @ApiPropertyOptional({ example: "SD-545630" })
  @IsOptional()
  @IsString()
  @Expose()
  internalReference?: string;

  @ApiPropertyOptional({ example: "2025-11-01" })
  @IsOptional()
  @IsString()
  @Expose()
  appointmentDate?: string;

  @ApiPropertyOptional({ example: "10:00" })
  @IsOptional()
  @IsString()
  @Expose()
  appointmentTime?: string;

  @ApiPropertyOptional({ example: "Call mr 30 mins before" })
  @IsOptional()
  @IsString()
  @Expose()
  contactNotes?: string;

  // more fields are optional and accepted as strings/numbers
  @ApiPropertyOptional({ example: "2 Smith Street, Hucknall, Nottingham, NG7 4BC" })
  @IsOptional()
  @IsString()
  @Expose()
  propertyAddress?: string;

  @ApiPropertyOptional({ example: 250000.0 })
  @IsOptional()
  @IsNumber({}, { message: "instructedEvPp must be a number" })
  @Expose()
  instructedEvPp?: number;

  @ApiPropertyOptional({ example: "House" })
  @IsOptional()
  @IsString()
  @Expose()
  propertyType?: string;

  @ApiPropertyOptional({ example: 220000.0 })
  @IsOptional()
  @IsNumber({}, { message: "loanAmount must be a number" })
  @Expose()
  loanAmount?: number;

  @ApiPropertyOptional({ example: "Detached" })
  @IsOptional()
  @IsString()
  @Expose()
  detachmentType?: string;

  @ApiPropertyOptional({ example: 4 })
  @IsOptional()
  @IsNumber({}, { message: "bedrooms must be a number" })
  @Expose()
  bedrooms?: number;

  @ApiPropertyOptional({ example: "Yes" })
  @IsOptional()
  @IsString()
  @Expose()
  newBuild?: string;

  @ApiPropertyOptional({ example: "MBB" })
  @IsOptional()
  @IsString()
  @Expose()
  product?: string;

  @ApiPropertyOptional({ example: "Mortgage Valuation" })
  @IsOptional()
  @IsString()
  @Expose()
  productName?: string;

  @ApiPropertyOptional({ example: "John Smith" })
  @IsOptional()
  @IsString()
  @Expose()
  contact1Name?: string;

  @ApiPropertyOptional({ example: "Sarah Smith" })
  @IsOptional()
  @IsString()
  @Expose()
  contact2Name?: string;

  @ApiPropertyOptional({ example: 73434534543 })
  @IsOptional()
  @IsNumber({}, { message: "contact1PhoneNumber must be a number" })
  @Expose()
  contact1PhoneNumber?: number;

  @ApiPropertyOptional({ example: 34535454444 })
  @IsOptional()
  @IsNumber({}, { message: "contact2PhoneNumber must be a number" })
  @Expose()
  contact2PhoneNumber?: number;

  // keep flexible: accept remaining fields as optional strings
  @ApiPropertyOptional({ example: "There is a pet at the property, ensure it is secured first" })
  @IsOptional()
  @IsString()
  @Expose()
  notes?: string;

  @ApiPropertyOptional({ example: "Steve Booth" })
  @IsOptional()
  @IsString()
  @Expose()
  surveyorName?: string;

  @ApiPropertyOptional({ example: 210000.0 })
  @IsOptional()
  @IsNumber({}, { message: "valuation must be a number" })
  @Expose()
  valuation?: number;

  @ApiPropertyOptional({ example: "B" })
  @IsOptional()
  @IsString()
  @Expose()
  currentEpcRating?: string;

  @ApiPropertyOptional({ example: 87 })
  @IsOptional()
  @IsNumber()
  @Expose()
  currentEpcScore?: number;

  @ApiPropertyOptional({ example: "A" })
  @IsOptional()
  @IsString()
  @Expose()
  potentialEpcRating?: string;

  @ApiPropertyOptional({ example: 92 })
  @IsOptional()
  @IsNumber()
  @Expose()
  potentialEpcScore?: number;

  @ApiPropertyOptional({ example: "2020-12-06" })
  @IsOptional()
  @IsString()
  @Expose()
  currentCertificateCreatedDate?: string;

  @ApiPropertyOptional({ example: "2027-12-06" })
  @IsOptional()
  @IsString()
  @Expose()
  currentCertificateExpiryDate?: string;

  @ApiPropertyOptional({ example: "2018-12-05" })
  @IsOptional()
  @IsString()
  @Expose()
  previousDate1?: string;

  @ApiPropertyOptional({ example: 210000.0 })
  @IsOptional()
  @Expose()
  @Type(() => String)
  previousSoldPrice1?: string;

  @ApiPropertyOptional({ example: "2012-05-31" })
  @IsOptional()
  @IsString()
  @Expose()
  previousDate2?: string;

  @ApiPropertyOptional({ example: 200000.0 })
  @IsOptional()
  @Expose()
  @Type(() => String)
  previousSoldPrice2?: string;

  @ApiPropertyOptional({ example: "Solid Brick" })
  @IsOptional()
  @IsString()
  @Expose()
  constructionType?: string;

  @ApiPropertyOptional({ example: 1981 })
  @IsOptional()
  @IsNumber()
  @Expose()
  yearOfConstruction?: number;

  @ApiPropertyOptional({ example: "Freehold" })
  @IsOptional()
  @IsString()
  @Expose()
  assumedTenure?: string;

  @ApiPropertyOptional({ example: "No" })
  @IsOptional()
  @IsString()
  @Expose()
  riskOfFlooding?: string;

  @ApiPropertyOptional({ example: "No" })
  @IsOptional()
  @IsString()
  @Expose()
  riskOfSubsidence?: string;

  @ApiPropertyOptional({ example: "No" })
  @IsOptional()
  @IsString()
  @Expose()
  contaminatedLandMiningCheshireBrine?: string;

  @ApiPropertyOptional({ example: 100 })
  @IsOptional()
  @IsNumber()
  @Expose()
  rail11pm7amAvgNoiseDb?: number;

  @ApiPropertyOptional({ example: 150 })
  @IsOptional()
  @IsNumber()
  @Expose()
  rail24hrNoiseDb?: number;

  @ApiPropertyOptional({ example: 20 })
  @IsOptional()
  @IsNumber()
  @Expose()
  road24hrNoiseDb?: number;

  @ApiPropertyOptional({ example: "> 1km away" })
  @IsOptional()
  @IsString()
  @Expose()
  distanceFromCrossrailM?: string;

  @ApiPropertyOptional({ example: "> 1km away" })
  @IsOptional()
  @IsString()
  @Expose()
  distanceFromHs2M?: string;

  @ApiPropertyOptional({ example: "> 1km away" })
  @IsOptional()
  @IsString()
  @Expose()
  distanceFromPylonsM?: string;

  @ApiPropertyOptional({ example: "> 1km away" })
  @IsOptional()
  @IsString()
  @Expose()
  distanceFromWindTurbinesM?: string;
}
