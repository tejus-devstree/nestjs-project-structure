import { ApiPropertyOptional } from "@nestjs/swagger";
import { IsNumber, IsOptional, IsString } from "class-validator";

export class UpdateSurveyCaseDto {
  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  status?: string;

  @ApiPropertyOptional({ example: "123456" })
  @IsOptional()
  @IsString()
  entraId?: string;

  @ApiPropertyOptional({ example: 1 })
  @IsOptional()
  @IsNumber()
  flowId?: number;

  @ApiPropertyOptional({ example: "MV" })
  @IsOptional()
  @IsString()
  valuationType?: string;

  @ApiPropertyOptional({ example: "HSBC" })
  @IsOptional()
  @IsString()
  lenderId?: string;

  @ApiPropertyOptional({ example: "2 Smith Street, Hucknall, Nottingham, NG7 4BC" })
  @IsOptional()
  @IsString()
  fullAddress?: string;

  @ApiPropertyOptional({ example: "SD-545630" })
  @IsOptional()
  @IsString()
  internalReference?: string;

  @ApiPropertyOptional({ example: "2025-11-01" })
  @IsOptional()
  @IsString()
  appointmentDate?: string;

  @ApiPropertyOptional({ example: "10:00" })
  @IsOptional()
  @IsString()
  appointmentTime?: string;

  @ApiPropertyOptional({ example: "Call mr 30 mins before" })
  @IsOptional()
  @IsString()
  contactNotes?: string;

  @ApiPropertyOptional({ example: "2 Smith Street, Hucknall, Nottingham, NG7 4BC" })
  @IsOptional()
  @IsString()
  propertyAddress?: string;

  @ApiPropertyOptional({ example: 250000.0 })
  @IsOptional()
  @IsNumber()
  instructedEvPp?: number;

  @ApiPropertyOptional({ example: 220000.0 })
  @IsOptional()
  @IsNumber()
  loanAmount?: number;

  @ApiPropertyOptional({ example: "Mortgage Valuation" })
  @IsOptional()
  @IsString()
  product?: string;

  @ApiPropertyOptional({ example: "House" })
  @IsOptional()
  @IsString()
  propertyType?: string;

  @ApiPropertyOptional({ example: "Detached" })
  @IsOptional()
  @IsString()
  detachmentType?: string;

  @ApiPropertyOptional({ example: 4 })
  @IsOptional()
  @IsNumber()
  bedrooms?: number;

  @ApiPropertyOptional({ example: "Yes" })
  @IsOptional()
  @IsString()
  newBuild?: string;

  @ApiPropertyOptional({ example: "MBB" })
  @IsOptional()
  @IsString()
  lenderFormCode?: string;

  @ApiPropertyOptional({ example: "3232222" })
  @IsOptional()
  @IsString()
  externalReference?: string;

  @ApiPropertyOptional({ example: "John Smith" })
  @IsOptional()
  @IsString()
  contact1Name?: string;

  @ApiPropertyOptional({ example: "Sarah Smith" })
  @IsOptional()
  @IsString()
  contact2Name?: string;

  @ApiPropertyOptional({ example: 73434534543 })
  @IsOptional()
  @IsNumber()
  contact1PhoneNumber?: number;

  @ApiPropertyOptional({ example: 34535454444 })
  @IsOptional()
  @IsNumber()
  contact2PhoneNumber?: number;

  @ApiPropertyOptional({ example: "There is a pet at the property, ensure it is secured first" })
  @IsOptional()
  @IsString()
  notes?: string;

  @ApiPropertyOptional({ example: "Steve Booth" })
  @IsOptional()
  @IsString()
  surveyorName?: string;

  @ApiPropertyOptional({ example: 210000.0 })
  @IsOptional()
  @IsNumber()
  valuation?: number;

  @ApiPropertyOptional({ example: "B" })
  @IsOptional()
  @IsString()
  currentEpcRating?: string;

  @ApiPropertyOptional({ example: 87 })
  @IsOptional()
  @IsNumber()
  currentEpcScore?: number;

  @ApiPropertyOptional({ example: "A" })
  @IsOptional()
  @IsString()
  potentialEpcRating?: string;

  @ApiPropertyOptional({ example: 92 })
  @IsOptional()
  @IsNumber()
  potentialEpcScore?: number;

  @ApiPropertyOptional({ example: "2020-12-06" })
  @IsOptional()
  @IsString()
  currentCertificateCreatedDate?: string;

  @ApiPropertyOptional({ example: "2027-12-06" })
  @IsOptional()
  @IsString()
  currentCertificateExpiryDate?: string;

  @ApiPropertyOptional({ example: "2018-12-05" })
  @IsOptional()
  @IsString()
  previousDate1?: string;

  @ApiPropertyOptional({ example: 210000.0 })
  @IsOptional()
  @IsNumber()
  previousSoldPrice1?: number;

  @ApiPropertyOptional({ example: "2012-05-31" })
  @IsOptional()
  @IsString()
  previousDate2?: string;

  @ApiPropertyOptional({ example: 200000.0 })
  @IsOptional()
  @IsNumber()
  previousSoldPrice2?: number;

  @ApiPropertyOptional({ example: "Solid Brick" })
  @IsOptional()
  @IsString()
  constructionType?: string;

  @ApiPropertyOptional({ example: 1981 })
  @IsOptional()
  @IsNumber()
  yearOfConstruction?: number;

  @ApiPropertyOptional({ example: "Freehold" })
  @IsOptional()
  @IsString()
  assumedTenure?: string;

  @ApiPropertyOptional({ example: "No" })
  @IsOptional()
  @IsString()
  riskOfFlooding?: string;

  @ApiPropertyOptional({ example: "No" })
  @IsOptional()
  @IsString()
  riskOfSubsidence?: string;

  @ApiPropertyOptional({ example: "No" })
  @IsOptional()
  @IsString()
  contaminatedLandMiningCheshireBrine?: string;

  @ApiPropertyOptional({ example: 100 })
  @IsOptional()
  @IsNumber()
  rail11pm7amAvgNoiseDb?: number;

  @ApiPropertyOptional({ example: 150 })
  @IsOptional()
  @IsNumber()
  rail24hrNoiseDb?: number;

  @ApiPropertyOptional({ example: 20 })
  @IsOptional()
  @IsNumber()
  road24hrNoiseDb?: number;

  @ApiPropertyOptional({ example: "> 1km away" })
  @IsOptional()
  @IsString()
  distanceFromCrossrailM?: string;

  @ApiPropertyOptional({ example: "> 1km away" })
  @IsOptional()
  @IsString()
  distanceFromHs2M?: string;

  @ApiPropertyOptional({ example: "> 1km away" })
  @IsOptional()
  @IsString()
  distanceFromPylonsM?: string;

  @ApiPropertyOptional({ example: "> 1km away" })
  @IsOptional()
  @IsString()
  distanceFromWindTurbinesM?: string;

  // notes already defined earlier
}
