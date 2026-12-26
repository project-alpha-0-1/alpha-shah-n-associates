import { Component, input } from '@angular/core';
import { Faq } from '../../core/models/content.model';

/** Uses native disclosure elements, so it is keyboard accessible without scripting. */
@Component({
  selector: 'app-faq-list',
  template: `
    @for (faq of faqs(); track faq.question) {
      <details name="faq">
        <summary>{{ faq.question }}</summary>
        <p>{{ faq.answer }}</p>
      </details>
    }
  `,
  styleUrl: './faq-list.scss',
})
export class FaqList {
  readonly faqs = input.required<readonly Faq[]>();
}
