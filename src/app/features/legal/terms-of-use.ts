import { Component } from '@angular/core';
import { PageHeader } from '../../shared/page-header/page-header';

@Component({
  selector: 'app-terms-of-use',
  imports: [PageHeader],
  template: `
    <app-page-header heading="Terms of use" />
    <section class="section">
      <div class="container prose">
        <h2>Using this website</h2>
        <p>
          You may read, print and share pages from this website for personal, non-commercial use.
          Please do not republish the content as your own.
        </p>
        <h2>Accuracy</h2>
        <p>
          Care is taken to keep the information correct, but it may be incomplete or out of date. It
          is not a substitute for legal advice.
        </p>
        <h2>Links to other services</h2>
        <p>
          This website links to services such as WhatsApp and Google Maps. Their content and
          practices are their own responsibility.
        </p>
        <h2>Governing law</h2>
        <p>These terms are governed by the laws of India.</p>
      </div>
    </section>
  `,
})
export class TermsOfUse {}
