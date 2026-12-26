import { Component } from '@angular/core';
import { FAQS } from '../../core/data/faqs.data';
import { MAIN_PRACTICE_AREAS, OTHER_PRACTICE_AREAS } from '../../core/data/practice-areas.data';
import { FaqList } from '../../shared/faq-list/faq-list';
import { PageHeader } from '../../shared/page-header/page-header';
import { PracticeAreaList } from '../../shared/practice-area-list/practice-area-list';

@Component({
  selector: 'app-practice-areas',
  imports: [FaqList, PageHeader, PracticeAreaList],
  template: `
    <app-page-header
      heading="Practice areas"
      intro="Civil, property and land revenue matters are the main work of the firm."
    />
    <section class="section">
      <div class="container">
        <app-practice-area-list [areas]="mainAreas" />
      </div>
    </section>
    <section class="section section--dark">
      <div class="container split">
        <h2>Other legal services</h2>
        <app-practice-area-list class="two-columns" [areas]="otherAreas" />
      </div>
    </section>
    <section class="section section--stone">
      <div class="container split">
        <h2>Before you get in touch</h2>
        <app-faq-list [faqs]="faqs" />
      </div>
    </section>
  `,
  styles: `
    .two-columns {
      --list-accent: var(--color-accent);
      --list-columns: 2;
    }
  `,
})
export class PracticeAreas {
  protected readonly mainAreas = MAIN_PRACTICE_AREAS;
  protected readonly otherAreas = OTHER_PRACTICE_AREAS;
  protected readonly faqs = FAQS;
}
