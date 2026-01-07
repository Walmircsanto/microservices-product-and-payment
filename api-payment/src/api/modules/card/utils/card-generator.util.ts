export class CardGeneratorUtil {
  /**
   * Gera número de cartão válido usando algoritmo de Luhn
   */
  static generateCardNumber(): string {
    // BIN fictício para cartão de teste (começando com 4000)
    const bin = '4000';
    let cardNumber = bin;
    
    // Gera 11 dígitos aleatórios
    for (let i = 0; i < 11; i++) {
      cardNumber += Math.floor(Math.random() * 10);
    }
    
    // Calcula dígito verificador usando algoritmo de Luhn
    const checkDigit = this.calculateLuhnCheckDigit(cardNumber);
    
    return cardNumber + checkDigit;
  }

  /**
   * Gera CVV aleatório (3 dígitos)
   */
  static generateCVV(): string {
    return Math.floor(Math.random() * 900 + 100).toString();
  }

  /**
   * Gera data de validade (formato MM/YY)
   */
  static generateExpiryDate(): string {
    const currentDate = new Date();
    const expiryDate = new Date(currentDate);
    
    // Adiciona 3 anos à data atual
    expiryDate.setFullYear(currentDate.getFullYear() + 3);
    
    const month = (expiryDate.getMonth() + 1).toString().padStart(2, '0');
    const year = expiryDate.getFullYear().toString().slice(-2);
    
    return `${month}/${year}`;
  }


  private static calculateLuhnCheckDigit(cardNumber: string): string {
    let sum = 0;
    let alternate = false;
    
    // Processa da direita para esquerda
    for (let i = cardNumber.length - 1; i >= 0; i--) {
      let digit = parseInt(cardNumber.charAt(i));
      
      if (alternate) {
        digit *= 2;
        if (digit > 9) {
          digit = (digit % 10) + 1;
        }
      }
      
      sum += digit;
      alternate = !alternate;
    }
    
    return ((10 - (sum % 10)) % 10).toString();
  }
}