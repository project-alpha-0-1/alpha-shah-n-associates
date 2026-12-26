import { InjectionToken } from '@angular/core';
import { SiteConfig } from '../models/site-config.model';
import { SITE_URL } from './site-url';

/** Single source of truth for everything specific to the firm. */
export const siteConfig: SiteConfig = {
  siteUrl: SITE_URL,
  firmName: 'Shah & Associates',
  descriptor: 'Advocates',
  city: 'Bhiwandi',
  region: 'Maharashtra',
  postalCode: '421302',
  advocates: [
    { name: 'Adv. Parag Ashoklal Shah', designation: 'Advocate, High Court' },
    { name: 'Adv. Sonali Parag Shah', designation: 'Advocate' },
  ],
  qualifications: 'B.A., LL.B.',
  experience: '15 years',
  registrationNumber: 'MAH/6394/2007',
  membership: 'Bhiwandi Bar Association',
  courts: [
    'Bombay High Court',
    'District Court and Additional District Court',
    'Civil Court, Senior and Junior Division',
    'Revenue authorities, from Tahsildar to Collector',
    'Maharashtra Revenue Tribunal',
    'Commissioner, Revenue Department',
    'Land records (TILR) and land measurement offices',
    'Consumer commissions',
    'Mantralaya, Government of Maharashtra',
  ],
  phones: ['+91 99601 58296', '+91 90961 90934'],
  whatsappNumber: '919960158296',
  email: 'advmrlad@gmail.com',
  addressLines: [
    '411, 4th floor, Central Plaza',
    'Near Torrent Power, Kalyan Naka',
    'Bhiwandi, Dist. Thane 421302',
  ],
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Central%20Plaza%2C%20Kalyan%20Naka%2C%20Bhiwandi%20421302',
  officeHours: '9:30 am to 6:30 pm',
};

export const SITE_CONFIG = new InjectionToken<SiteConfig>('SITE_CONFIG', {
  providedIn: 'root',
  factory: () => siteConfig,
});
