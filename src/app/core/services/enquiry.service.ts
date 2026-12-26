import { DOCUMENT, inject, Service } from '@angular/core';
import { SITE_CONFIG } from '../config/site.config';
import { Enquiry, EnquiryChannel } from '../models/enquiry.model';
import { mailLink, whatsappLink } from '../utils/contact-links';

/**
 * Hands an enquiry over to the visitor's own WhatsApp or email app.
 * Nothing is stored or sent by the website itself. To post to an API instead,
 * this is the only class that needs to change.
 */
@Service()
export class EnquiryService {
  private readonly config = inject(SITE_CONFIG);
  private readonly document = inject(DOCUMENT);

  open(enquiry: Enquiry, channel: EnquiryChannel): void {
    const url = this.buildUrl(enquiry, channel);

    if (channel === 'email') {
      this.document.defaultView?.location.assign(url);
    } else {
      this.document.defaultView?.open(url, '_blank', 'noopener');
    }
  }

  buildUrl(enquiry: Enquiry, channel: EnquiryChannel): string {
    const body = this.formatMessage(enquiry);

    return channel === 'whatsapp'
      ? whatsappLink(this.config.whatsappNumber, body)
      : mailLink(this.config.email, `Consultation request: ${enquiry.subject}`, body);
  }

  private formatMessage({ name, phone, email, subject, message }: Enquiry): string {
    return [
      `Name: ${name}`,
      `Phone: ${phone}`,
      email && `Email: ${email}`,
      `Subject: ${subject}`,
      message && `\n${message}`,
    ]
      .filter(Boolean)
      .join('\n');
  }
}
