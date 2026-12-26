export interface Enquiry {
  readonly name: string;
  readonly phone: string;
  readonly email: string;
  readonly subject: string;
  readonly message: string;
}

export type EnquiryChannel = 'whatsapp' | 'email';
