import { Component } from '@angular/core';
import { PageHeader } from '../../shared/page-header/page-header';

@Component({
  selector: 'app-disclaimer',
  imports: [PageHeader],
  template: `
    <app-page-header heading="Disclaimer" />
    <section class="section">
      <div class="container prose">
        <p>
          The rules of the Bar Council of India do not permit advocates to solicit work or
          advertise. This website exists only to provide information to people who choose to look
          for it.
        </p>
        <p>
          Nothing on this website is an advertisement, a personal communication, an inducement or an
          invitation of any kind to engage the advocate.
        </p>
        <p>
          The content is general information, not legal advice. Laws change, and the right answer
          depends on the facts. Do not act on this content without taking advice on your situation.
        </p>
        <p>
          Reading this website or sending an enquiry does not create an advocate and client
          relationship.
        </p>
      </div>
    </section>
  `,
})
export class Disclaimer {}
