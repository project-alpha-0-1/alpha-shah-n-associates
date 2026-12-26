import { Component } from '@angular/core';
import { ARTICLES } from '../../core/data/articles.data';
import { ArticleList } from '../../shared/article-list/article-list';
import { PageHeader } from '../../shared/page-header/page-header';

@Component({
  selector: 'app-insights',
  imports: [ArticleList, PageHeader],
  template: `
    <app-page-header
      illustrated
      heading="Insights"
      intro="Plain-language guides to common legal questions. General information, not legal advice."
    />
    <section class="section">
      <div class="container">
        <app-article-list [articles]="articles" />
      </div>
    </section>
  `,
})
export class Insights {
  protected readonly articles = ARTICLES;
}
