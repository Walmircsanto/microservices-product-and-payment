import {
  Column,
  Entity,
  JoinTable,
  ManyToMany,
  PrimaryGeneratedColumn,
  OneToMany,
} from 'typeorm';
import { BuyProductUser } from '../../buy-products/model/buy.product';

@Entity('tb_user')
export class User {
  @PrimaryGeneratedColumn('uuid')
  readonly id: string;
  @Column()
  name: string;
  @Column()
  email: string;
  @Column()
  cpf: string;
  @Column()
  numberCard: string;
  @Column()
  numBuysProduct: number;

  @OneToMany(() => BuyProductUser, (buyProduct) => buyProduct.user)
  buyProducts: BuyProductUser[];
}
