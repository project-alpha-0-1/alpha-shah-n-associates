import { PrerenderFallback, RenderMode, ServerRoute } from '@angular/ssr';
import { ARTICLES } from './core/data/articles.data';
import { PRACTICE_AREAS } from './core/data/practice-areas.data';

export const serverRoutes: ServerRoute[] = [
  {
    path: 'practice-areas/:slug',
    renderMode: RenderMode.Prerender,
    fallback: PrerenderFallback.None,
    getPrerenderParams: async () => PRACTICE_AREAS.map(({ slug }) => ({ slug })),
  },
  {
    path: 'insights/:slug',
    renderMode: RenderMode.Prerender,
    fallback: PrerenderFallback.None,
    getPrerenderParams: async () => ARTICLES.map(({ slug }) => ({ slug })),
  },
  {
    path: '**',
    renderMode: RenderMode.Prerender,
  },
];
