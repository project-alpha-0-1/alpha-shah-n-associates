import { Component } from '@angular/core';
import { ContactDetails } from '../../shared/contact-details/contact-details';
import { EnquiryForm } from '../../shared/enquiry-form/enquiry-form';
import { PageHeader } from '../../shared/page-header/page-header';

@Component({
  selector: 'app-contact',
  imports: [ContactDetails, EnquiryForm, PageHeader],
  template: `
    <app-page-header
      illustrated
      heading="Contact the office"
      intro="Call during office hours, or send a short outline and the office will reply with a time."
    />
    <section class="section section--stone">
      <div class="container split">
        <app-contact-details />
        <app-enquiry-form />
      </div>
    </section>
  `,
  styles: `
    app-contact-details {
      --color-accent: var(--color-accent-dark);
    }
  `,
})
export class Contact {}
