import { Component, inject } from '@angular/core';
import { SITE_CONFIG } from '../../core/config/site.config';
import { PageHeader } from '../../shared/page-header/page-header';

@Component({
  selector: 'app-privacy-policy',
  imports: [PageHeader],
  template: `
    <app-page-header heading="Privacy policy" />
    <section class="section">
      <div class="container prose">
        <h2>Enquiry form</h2>
        <p>
          The form prepares a message in your own WhatsApp or email app. This website does not store
          what you type. Once you press send, the message is handled by the service you chose, under
          its own privacy terms, and is received by the office.
        </p>
        <h2>How enquiries are used</h2>
        <p>
          The office uses your details to reply to you and to check whether it can take up the
          matter. They are not sold or used for marketing.
        </p>
        <h2>Browser storage</h2>
        <p>
          This website saves one setting in your browser, to remember that you accepted the
          disclaimer. It uses no advertising or analytics cookies.
        </p>
        <h2>Questions and requests</h2>
        <p>
          To ask about your information, or to have it corrected or deleted, write to
          {{ config.email }}.
        </p>
      </div>
    </section>
  `,
})
export class PrivacyPolicy {
  protected readonly config = inject(SITE_CONFIG);
}
