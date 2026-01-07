import { BadRequestException, Inject, Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { Card } from '../model/card.model';
import { InjectRepository } from '@nestjs/typeorm';
import { CardCreateRequestDto } from '../dto/card.create.request.dto';
import { CardGeneratorUtil } from '../utils/card-generator.util';
import { MethodPayment } from '../model/enums/method.payment.enum';
import { CardCreateWithBalanceRequestDto } from '../dto/card.create.with.balance';
import { BuyProductQueue } from '../dto/buy.request.dt.queue';
import { EmailService } from '../../notification/service/email.service';
import { Cache } from '@nestjs/cache-manager';

@Injectable()
export class CardService {
  constructor(
    @InjectRepository(Card) private cardRepository: Repository<Card>,
    @Inject() private notification: EmailService,
    @Inject('CACHE_MANAGER') private redisCache: Cache,
  ) {}

  async createCard(card: CardCreateRequestDto) {
    const newCard = this.cardRepository.create({
      typeCard: card.typeCard,
      balance: 0.0,
      active: true,
      methodPayment: MethodPayment.DEBIT,
      numberCard: CardGeneratorUtil.generateCardNumber(),
      cvv: CardGeneratorUtil.generateCVV(),
      validity: CardGeneratorUtil.generateExpiryDate(),
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    return await this.cardRepository.save(newCard);
  }

  async getbyIdCard(numberCard: string) {
    const card = await this.cardRepository.findOneBy({
      numberCard: numberCard,
    });
    return card ? card : undefined;
  }

  async createCardWithBalance(card: CardCreateWithBalanceRequestDto) {
    const newCard = this.cardRepository.create({
      typeCard: card.typeCard,
      balance: card.balance,
      active: true,
      methodPayment: MethodPayment.DEBIT,
      numberCard: CardGeneratorUtil.generateCardNumber(),
      cvv: CardGeneratorUtil.generateCVV(),
      validity: CardGeneratorUtil.generateExpiryDate(),
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    return await this.cardRepository.save(newCard);
  }

  async processPaymentCard(buyCard: BuyProductQueue) {
    const idRequest = await this.redisCache.get('idRequest');

    if (idRequest == buyCard.idRequest) {
      //chama um webhook para voltar o produto a quantidade normal no estoque
      throw new BadRequestException('Payment has already been processed');
    }
    await this.redisCache.set('idRequest', buyCard.idRequest, 10000);

    const card = await this.getbyIdCard(buyCard.numberCard);
    if (!card) {
      throw new BadRequestException('Erro processed buy card');
    }
    if (Number(card.balance) > Number(buyCard.valueBuy)) {
      card.balance -= buyCard.valueBuy;

      await this.cardRepository.save(card);

      return await this.notification.sendPurchaseConfirmation({
        email: buyCard.email,
        amount: Number(buyCard.valueBuy),
        cardNumber: buyCard.numberCard,
        customerName: '*****',
        purchaseDate: new Date(),
        transactionId: buyCard.idRequest,
      });
    } else {
      throw new BadRequestException('Insufficient card balance');
    }
  }
}
