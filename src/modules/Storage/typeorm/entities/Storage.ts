import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from "typeorm";

@Entity("storages")
export class Storage {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column()
  name: string;

  @Column()
  type: string; // físico ou digital

  @Column("int")
  capacity_total: number;

  @Column("int")
  capacity_used: number;

  @Column()
  location: string;

  @Column()
  status: string; // ativo, manutenção

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;
}