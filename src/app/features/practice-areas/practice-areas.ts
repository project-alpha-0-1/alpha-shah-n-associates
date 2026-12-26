import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FAQS } from '../../core/data/faqs.data';
import { MAIN_PRACTICE_AREAS, OTHER_PRACTICE_AREAS } from '../../core/data/practice-areas.data';
import { FaqList } from '../../shared/faq-list/faq-list';
import { PageHeader } from '../../shared/page-header/page-header';
import { PracticeAreaList } from '../../shared/practice-area-list/practice-area-list';

@Component({
  selector: 'app-practice-areas',
  imports: [RouterLink, FaqList, PageHeader, PracticeAreaList],
  template: `
    <app-page-header
      illustrated
      heading="Practice areas"
      intro="Civil, property and land revenue matters are the main work of the firm."
    >
      <a class="button button--primary" routerLink="/contact">Request a consultation</a>
    </app-page-header>
    <section class="section main-areas">
      <div class="container">
        <div class="section-heading">
          <h2>Main practice areas</h2>
          <p class="lead">Choose an area to see the matters handled and the papers to bring.</p>
        </div>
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
    .main-areas {
      padding-top: clamp(2.5rem, 5vw, 4rem);
    }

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
