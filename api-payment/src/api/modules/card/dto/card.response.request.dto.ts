import { CodeSecurityCard } from '../model/enums/code.security.card';

export class CardResponseDto {
  cardNumber: string;
  cvv: string;
  validity: string;
  typeCard: CodeSecurityCard;
}
