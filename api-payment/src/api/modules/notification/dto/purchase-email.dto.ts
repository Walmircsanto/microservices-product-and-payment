export class PurchaseEmailDto {
  email: string;
  customerName?: string;
  transactionId: string;
  amount: number;
  cardNumber: string;
  purchaseDate: Date;
}
