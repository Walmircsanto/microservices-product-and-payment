import { Injectable } from '@nestjs/common';
import * as nodemailer from 'nodemailer';
import { PurchaseEmailDto } from '../dto/purchase-email.dto';

@Injectable()
export class EmailService {
  private transporter: nodemailer.Transporter;

  constructor() {
    this.transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.gmail.com',
      port: process.env.SMTP_PORT || 587,
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });
  }

  async sendPurchaseConfirmation(
    purchaseData: PurchaseEmailDto,
  ): Promise<void> {
    const maskedCard = this.maskCardNumber(purchaseData.cardNumber);

    console.log('Email aquiiiiii: ', process.env.SMTP_FROM);
    const mailOptions = {
      from: process.env.SMTP_FROM,
      to: purchaseData.email,
      subject: 'Confirmação de Compra - Transação Aprovada',
      html: this.generateEmailTemplate(purchaseData, maskedCard),
    };

    await this.transporter.sendMail(mailOptions);
  }

  private maskCardNumber(cardNumber: string): string {
    return cardNumber.replace(
      /(\d{4})(\d{4})(\d{4})(\d{4})/,
      '**** **** **** $4',
    );
  }

  private generateEmailTemplate(
    data: PurchaseEmailDto,
    maskedCard: string,
  ): string {
    return `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #28a745;">Compra Aprovada!</h2>
        <p>Olá ${data.customerName || 'Cliente'},</p>
        <p>Sua compra foi processada com sucesso. Seguem os detalhes:</p>
        
        <div style="background-color: #f8f9fa; padding: 20px; border-radius: 5px; margin: 20px 0;">
          <p><strong>ID da Transação:</strong> ${data.transactionId}</p>
          <p><strong>Valor:</strong> R$ ${data.amount.toFixed(2)}</p>
          <p><strong>Cartão:</strong> ${maskedCard}</p>
          <p><strong>Data:</strong> ${data.purchaseDate.toLocaleString('pt-BR')}</p>
        </div>
        
        <p>Obrigado por usar nossos serviços!</p>
        <p style="color: #6c757d; font-size: 12px;">Este é um e-mail automático, não responda.</p>
      </div>
    `;
  }
}
