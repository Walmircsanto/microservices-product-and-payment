import { MethodPayment } from '../utils/method.payment.enum';

export class BuyProductQueue {
  idRequest: string; // vai ser uma chave hash
  methodPayment: MethodPayment;
  numberCard: string;
  valueBuy: number;
  email: string;
}
