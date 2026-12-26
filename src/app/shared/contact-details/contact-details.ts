import { Component, inject } from '@angular/core';
import { SITE_CONFIG } from '../../core/config/site.config';
import { mailLink, telLink } from '../../core/utils/contact-links';
import { Icon } from '../icon/icon';

@Component({
  selector: 'app-contact-details',
  imports: [Icon],
  templateUrl: './contact-details.html',
  styleUrl: './contact-details.scss',
})
export class ContactDetails {
  protected readonly config = inject(SITE_CONFIG);
  protected readonly phones = this.config.phones.map((label) => ({ label, href: telLink(label) }));
  protected readonly emailHref = mailLink(this.config.email);
}
