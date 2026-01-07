import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { CodeSecurityCard } from './enums/code.security.card';
import { MethodPayment } from './enums/method.payment.enum';

@Entity('tb_card')
export class Card {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  numberCard: string;

  @Column({
    type: 'enum',
    enum: CodeSecurityCard,
  })
  typeCard: CodeSecurityCard;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  limit: number;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  balance: number;

  @Column()
  active: boolean;

  @Column({
    type: 'enum',
    enum: MethodPayment,
  })
  methodPayment: MethodPayment;

  @Column()
  validity: string;

  @Column()
  cvv: string;

  @Column({
    type: 'timestamp',
  })
  createdAt: Date;

  @Column({
    type: 'timestamp',
  })
  updatedAt: Date;
}
