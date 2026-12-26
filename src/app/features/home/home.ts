import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SITE_CONFIG } from '../../core/config/site.config';
import { ARTICLES } from '../../core/data/articles.data';
import { FAQS } from '../../core/data/faqs.data';
import { MAIN_PRACTICE_AREAS, OTHER_PRACTICE_AREAS } from '../../core/data/practice-areas.data';
import { telLink } from '../../core/utils/contact-links';
import { ArticleList } from '../../shared/article-list/article-list';
import { ContactSection } from '../../shared/contact-section/contact-section';
import { CourthouseIllustration } from '../../shared/courthouse-illustration/courthouse-illustration';
import { FaqList } from '../../shared/faq-list/faq-list';
import { Icon } from '../../shared/icon/icon';
import { PracticeAreaList } from '../../shared/practice-area-list/practice-area-list';
import { CONSULTATION_STEPS } from './home.data';

@Component({
  selector: 'app-home',
  imports: [
    RouterLink,
    ArticleList,
    ContactSection,
    CourthouseIllustration,
    FaqList,
    Icon,
    PracticeAreaList,
  ],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  protected readonly config = inject(SITE_CONFIG);
  protected readonly phoneHref = telLink(this.config.phones[0]);
  protected readonly mainAreas = MAIN_PRACTICE_AREAS;
  protected readonly otherAreas = OTHER_PRACTICE_AREAS;
  protected readonly articles = ARTICLES;
  protected readonly faqs = FAQS;
  protected readonly steps = CONSULTATION_STEPS;
}
