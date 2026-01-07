import {
  BadRequestException,
  HttpStatus,
  Inject,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ProductEntity } from '../../product/model/product.entity';
import { Repository } from 'typeorm';
import { User } from '../../user/model/user.entity';
import { MethodPayment } from '../utils/method.payment.enum';
import { BuyProductUser } from '../model/buy.product';
import generateSHA256Hash from '../utils/generated.hash';
import { BuyProductQueue } from '../dto/buy.request.dto.queue';
import { ProducerService } from 'src/api/config/rabbitmq/service/producer';

@Injectable()
export class BuyProductService {
  constructor(
    @InjectRepository(ProductEntity)
    private readonly productRepository: Repository<ProductEntity>,
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    @InjectRepository(BuyProductUser)
    private readonly buyProductUserRepository: Repository<BuyProductUser>,
    @Inject()
    private readonly producerService: ProducerService,
  ) {}

  async buyProduct(
    idProduct: string,
    idUser: string,
    paymentMethod: MethodPayment,
  ) {
    const product = await this.productRepository.findOne({
      where: { id: idProduct },
    });

    if (!product) {
      throw new InternalServerErrorException('Product not found');
    }

    const user = await this.userRepository.findOne({
      where: { id: idUser },
    });

    if (!user) {
      throw new InternalServerErrorException('User not found');
    }

    const buyProduct = await this.buyProductUserRepository.save({
      price: product.price,
      paymentMethod,
      user,
      product,
    });

    if (buyProduct) {
      product.quantStock = product.quantStock - 1;
      this.productRepository.save(product);
      /*não vamos retorna nada, vamo apenas mandar para fila
       */
      const reqDataQueue: BuyProductQueue = {
        idRequest: generateSHA256Hash(buyProduct.user.cpf),
        methodPayment: paymentMethod,
        numberCard: user.numberCard,
        valueBuy: product.price,
        email: user.email,
      };

      this.producerService.sendMessage('process_payment_queue', reqDataQueue);

      return {
        message: 'Pagamento sendo processado',
        HttpStatus: HttpStatus.OK,
      };
    } else throw new BadRequestException('Erro created buy product');
  }
}
