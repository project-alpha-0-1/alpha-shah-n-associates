import { Component } from '@angular/core';
import { ContactDetails } from '../contact-details/contact-details';
import { EnquiryForm } from '../enquiry-form/enquiry-form';

@Component({
  selector: 'app-contact-section',
  imports: [ContactDetails, EnquiryForm],
  template: `
    <section class="section section--dark" aria-labelledby="consultation-title">
      <div class="container split">
        <div>
          <div class="section-heading">
            <h2 id="consultation-title">Request a consultation</h2>
            <p class="lead">
              Share a few details and the office will reply with a time to speak or meet.
            </p>
          </div>
          <app-contact-details />
        </div>
        <app-enquiry-form />
      </div>
    </section>
  `,
})
export class ContactSection {}
