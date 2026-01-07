import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { StatusPurchase } from '../utils/statusbuy.enum';
import { MethodPayment } from '../utils/method.payment.enum';
import { User } from '../../user/model/user.entity';
import { ProductEntity } from '../../product/model/product.entity';

@Entity('tb_buy_product')
export class BuyProductUser {
  @PrimaryGeneratedColumn('uuid')
  id: string;
  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  price: number;
  @Column({
    type: 'enum',
    enum: StatusPurchase,
    default: StatusPurchase.PENDING,
  })
  status: StatusPurchase;

  @Column({
    type: 'enum',
    enum: MethodPayment,
  })
  paymentMethod: MethodPayment;


  // Relacionamentos
  @ManyToOne(() => User, (user) => user.buyProducts)
  @JoinColumn({ name: 'userId' })
  user: User;

  @ManyToOne(() => ProductEntity, (product) => product.buyProducts)
  @JoinColumn({ name: 'productId' })
  product: ProductEntity;
}
