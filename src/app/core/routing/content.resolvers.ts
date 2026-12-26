import { inject } from '@angular/core';
import { ActivatedRouteSnapshot, RedirectCommand, ResolveFn, Router } from '@angular/router';
import { siteConfig } from '../config/site.config';
import { ARTICLES } from '../data/articles.data';
import { PRACTICE_AREAS } from '../data/practice-areas.data';
import { Article, PracticeArea } from '../models/content.model';

interface SluggedContent {
  readonly slug: string;
  readonly title: string;
  readonly summary: string;
}

function findBySlug<T extends SluggedContent>(
  items: readonly T[],
  route: ActivatedRouteSnapshot,
): T | undefined {
  return items.find((item) => item.slug === route.paramMap.get('slug'));
}

function contentResolver<T extends SluggedContent>(
  items: readonly T[],
): ResolveFn<T | RedirectCommand> {
  return (route) =>
    findBySlug(items, route) ?? new RedirectCommand(inject(Router).parseUrl('/not-found'));
}

function textResolver(
  items: readonly SluggedContent[],
  toText: (item: SluggedContent) => string,
): ResolveFn<string> {
  return (route) => {
    const item = findBySlug(items, route);
    return item ? toText(item) : '';
  };
}

export const practiceAreaResolver: ResolveFn<PracticeArea | RedirectCommand> =
  contentResolver(PRACTICE_AREAS);
export const practiceAreaTitle = textResolver(
  PRACTICE_AREAS,
  ({ title }) => `${title} in ${siteConfig.city}`,
);
export const practiceAreaDescription = textResolver(
  PRACTICE_AREAS,
  ({ summary }) => `${summary} ${siteConfig.firmName}, advocates in ${siteConfig.city}.`,
);

export const articleResolver: ResolveFn<Article | RedirectCommand> = contentResolver(ARTICLES);
export const articleTitle = textResolver(ARTICLES, ({ title }) => title);
export const articleDescription = textResolver(ARTICLES, ({ summary }) => summary);
