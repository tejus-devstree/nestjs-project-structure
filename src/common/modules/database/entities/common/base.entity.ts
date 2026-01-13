import { Column, CreateDateColumn, DeleteDateColumn, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

/**
 * Base entity with common fields for all entities
 * All entity fields should extend this class
 */
export abstract class BaseEntity {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column({ type: "uniqueidentifier", name: "created_by", nullable: true })
  createdBy: string | null;

  @Column({ type: "uniqueidentifier", name: "last_updated_by", nullable: true })
  lastUpdatedBy: string | null;

  @CreateDateColumn({ type: "datetime2", name: "created_at", default: () => "GETDATE()" })
  createdAt: Date;

  @UpdateDateColumn({ type: "datetime2", name: "last_updated_at", default: () => "GETDATE()" })
  lastUpdatedAt: Date;

  @DeleteDateColumn({ type: "datetime2", name: "deleted_at", nullable: true })
  deletedAt: Date | null;

  @Column({ type: "bit", name: "is_deleted", default: false })
  isDeleted: boolean;
}
