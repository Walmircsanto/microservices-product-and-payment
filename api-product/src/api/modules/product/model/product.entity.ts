import {
  Column,
  Entity,
  IsNull,
  ManyToMany,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { User } from '../../user/model/user.entity';
import { BuyProductUser } from '../../buy-products/model/buy.product';

@Entity('tb_product')
export class ProductEntity {
  @PrimaryGeneratedColumn('uuid')
  readonly id: string;
  @Column()
  name: string;
  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  price: number;
  @Column()
  quantStock: number;
  @Column()
  description: string;
  @Column({ nullable: true })
  filesProduct: string; // pode ser uma url pro s3

  // Adicionar o relacionamento:
  @OneToMany(() => BuyProductUser, (buyProduct) => buyProduct.product)
  buyProducts: BuyProductUser[];
}
