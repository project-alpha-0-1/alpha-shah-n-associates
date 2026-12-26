import { mailLink, telLink, whatsappLink } from './contact-links';

describe('contact links', () => {
  it('removes spaces and punctuation from phone numbers', () => {
    expect(telLink('+91 12345-67890')).toBe('tel:+911234567890');
  });

  it('adds only the mail fields that are provided', () => {
    expect(mailLink('a@example.com')).toBe('mailto:a@example.com');
    expect(mailLink('a@example.com', 'Hello & welcome')).toBe(
      'mailto:a@example.com?subject=Hello%20%26%20welcome',
    );
  });

  it('encodes WhatsApp text', () => {
    expect(whatsappLink('911', 'line 1\nline 2')).toBe(
      'https://wa.me/911?text=line%201%0Aline%202',
    );
  });
});
