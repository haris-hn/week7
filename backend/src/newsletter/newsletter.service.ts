import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { BrevoClient } from '@getbrevo/brevo';

@Injectable()
export class NewsletterService {
  private emails: string[] = [];
  private brevoClient: BrevoClient;

  constructor(private configService: ConfigService) {
    this.brevoClient = new BrevoClient({
      apiKey: this.configService.get<string>('BREVO_API_KEY') || '',
    });
  }

  async subscribe(email: string) {
    // 1. Check if already subscribed
    if (this.emails.includes(email)) {
      throw new HttpException('Email already subscribed', HttpStatus BAD_REQUEST);
    }

    // 2. Store email
    this.emails.push(email);

    // 3. Send confirmation email via Brevo
    try {
      await this.brevoClient.transactionalEmails.sendTransacEmail({
        subject: 'Welcome to our Newsletter!',
        to: [{ email: email }],
        htmlContent: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background-color: #0B0E14; color: #ffffff; padding: 40px; border-radius: 16px; border: 1px solid #00FF7F;">
            <h1 style="color: #00FF7F; text-align: center;">Subscription Confirmed!</h1>
            <p style="font-size: 16px; line-height: 1.6; color: #rgba(255, 255, 255, 0.8);">
              Thank you for subscribing to our newsletter. You'll now be the first to know about all our blockchain asset updates, market trends, and exclusive insights.
            </p>
            <div style="text-align: center; margin-top: 30px;">
              <a href="#" style="background-color: #00FF7F; color: #000000; padding: 12px 24px; text-decoration: none; border-radius: 50px; font-weight: bold; font-size: 14px;">Visit Dashboard</a>
            </div>
            <hr style="border: 0; border-top: 1px solid rgba(0, 255, 127, 0.2); margin: 30px 0;">
            <p style="font-size: 12px; color: rgba(255, 255, 255, 0.5); text-align: center;">
              If you didn't subscribe to this list, you can ignore this email.
            </p>
          </div>
        `,
        sender: { name: 'CryptoPlatform', email: 'no-reply@cryptoplatform.com' },
      });
      return { message: 'Subscribed successfully' };
    } catch (error) {
      console.error('Brevo Error:', error); 
      return { message: 'Subscribed, but confirmation email failed to send.' };
    }
  }
}
