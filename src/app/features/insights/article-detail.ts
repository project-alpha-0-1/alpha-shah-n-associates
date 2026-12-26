import { DatePipe } from '@angular/common';
import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Article } from '../../core/models/content.model';
import { PageHeader } from '../../shared/page-header/page-header';

@Component({
  selector: 'app-article-detail',
  imports: [DatePipe, RouterLink, PageHeader],
  templateUrl: './article-detail.html',
  styleUrl: './article-detail.scss',
})
export class ArticleDetail {
  /** Bound from the route resolver. */
  readonly article = input.required<Article>();
}
