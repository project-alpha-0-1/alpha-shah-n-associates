import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Article } from '../../core/models/content.model';

@Component({
  selector: 'app-article-list',
  imports: [RouterLink],
  template: `
    @for (article of articles(); track article.slug) {
      <article>
        <p class="topic">{{ article.topic }}</p>
        <div>
          <h3>
            <a [routerLink]="['/insights', article.slug]">{{ article.title }}</a>
          </h3>
          <p>{{ article.summary }}</p>
        </div>
      </article>
    }
  `,
  styleUrl: './article-list.scss',
})
export class ArticleList {
  readonly articles = input.required<readonly Article[]>();
}
