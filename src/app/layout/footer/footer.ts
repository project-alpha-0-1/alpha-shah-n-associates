import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SITE_CONFIG } from '../../core/config/site.config';
import { LEGAL_NAV, MAIN_NAV } from '../../core/data/navigation.data';
import { PRACTICE_AREAS } from '../../core/data/practice-areas.data';
import { ContactDetails } from '../../shared/contact-details/contact-details';

@Component({
  selector: 'app-footer',
  imports: [RouterLink, ContactDetails],
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class Footer {
  protected readonly config = inject(SITE_CONFIG);
  protected readonly mainNav = MAIN_NAV;
  protected readonly legalNav = LEGAL_NAV;
  protected readonly practiceAreas = PRACTICE_AREAS;
  protected readonly year = new Date().getFullYear();
}
