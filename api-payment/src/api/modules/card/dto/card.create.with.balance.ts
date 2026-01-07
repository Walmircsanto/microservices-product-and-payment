import { CodeSecurityCard } from '../model/enums/code.security.card';

export class CardCreateWithBalanceRequestDto {
  typeCard: CodeSecurityCard;
  balance: number;
}
