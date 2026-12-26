import { TestBed } from '@angular/core/testing';
import { Enquiry } from '../models/enquiry.model';
import { EnquiryService } from './enquiry.service';

describe('EnquiryService', () => {
  const enquiry: Enquiry = {
    name: 'Test Person',
    phone: '1234567890',
    email: '',
    subject: 'Property law',
    message: '',
  };

  it("addresses enquiries to the firm's WhatsApp number and email", () => {
    const service = TestBed.inject(EnquiryService);

    expect(service.buildUrl(enquiry, 'whatsapp')).toMatch(/^https:\/\/wa\.me\/919960158296\?text=/);
    expect(service.buildUrl(enquiry, 'email')).toMatch(/^mailto:advmrlad@gmail\.com\?subject=/);
  });
});
