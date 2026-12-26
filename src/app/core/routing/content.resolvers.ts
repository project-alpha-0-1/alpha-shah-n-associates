import { inject } from '@angular/core';
import { ActivatedRouteSnapshot, RedirectCommand, ResolveFn, Router } from '@angular/router';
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

function fieldResolver(
  items: readonly SluggedContent[],
  field: 'title' | 'summary',
): ResolveFn<string> {
  return (route) => findBySlug(items, route)?.[field] ?? '';
}

export const practiceAreaResolver: ResolveFn<PracticeArea | RedirectCommand> =
  contentResolver(PRACTICE_AREAS);
export const practiceAreaTitle = fieldResolver(PRACTICE_AREAS, 'title');
export const practiceAreaDescription = fieldResolver(PRACTICE_AREAS, 'summary');

export const articleResolver: ResolveFn<Article | RedirectCommand> = contentResolver(ARTICLES);
export const articleTitle = fieldResolver(ARTICLES, 'title');
export const articleDescription = fieldResolver(ARTICLES, 'summary');
