import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { ItemStatus } from './item-status.js';

@Entity({ name: 'items' })
export class Item {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'varchar', length: 80 })
  name!: string;

  @Column({ type: 'integer', nullable: true })
  quantity!: number | null;

  @Column({ type: 'varchar', length: 16 })
  status!: ItemStatus;
}
