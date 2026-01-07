import { MethodPayment } from '../utils/method.payment.enum';

export class BuyProductDtoRequest {
  idProduct: string;
  idUser: string;
  paymentMethod: MethodPayment;
}
