import { Component, inject } from '@angular/core';
import { SITE_CONFIG } from '../../core/config/site.config';
import { ContactSection } from '../../shared/contact-section/contact-section';
import { PageHeader } from '../../shared/page-header/page-header';

@Component({
  selector: 'app-about',
  imports: [ContactSection, PageHeader],
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class About {
  protected readonly config = inject(SITE_CONFIG);
  protected readonly intro = this.config.advocates.map(({ name }) => name).join(' and ');
}
