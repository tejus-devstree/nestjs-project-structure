import { Column, Entity, Index, Unique } from "typeorm";

import { BaseEntity } from "./common/base.entity";

/**
 * Lender fields - column definitions only
 * Not exported - for internal organization only
 */
class LenderFields extends BaseEntity {
  @Column({ type: "nvarchar", length: 255, nullable: false })
  name: string;

  @Column({ type: "nvarchar", length: 50, unique: true, nullable: false })
  code: string;

  @Column({ type: "nvarchar", length: 100, nullable: true })
  type: string;

  @Column({ type: "nvarchar", length: 255, name: "contact_person", nullable: true })
  contactPerson: string;

  @Column({ type: "nvarchar", length: 255, nullable: true })
  email: string;

  @Column({ type: "nvarchar", length: 20, nullable: true })
  phone: string;

  @Column({ type: "nvarchar", length: "MAX", nullable: true })
  address: string;

  @Column({ type: "nvarchar", length: 500, name: "logo_url", nullable: true })
  logoUrl: string;

  @Column({ type: "bit", name: "is_active", default: true })
  isActive: boolean;
}

/**
 * Lender entity - TypeORM entity with relations
 */
@Entity("lenders")
@Unique("UQ_lenders_code", ["code"])
@Index("IDX_lenders_code", ["code"])
@Index("IDX_lenders_is_active", ["isActive"])
export class Lender extends LenderFields {}
