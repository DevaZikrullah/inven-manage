import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';
@Entity({ name: 'uom' })
export class Uom {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  name: string;
}
