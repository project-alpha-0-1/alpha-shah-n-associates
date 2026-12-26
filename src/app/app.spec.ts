import { TestBed } from '@angular/core/testing';
import { Title } from '@angular/platform-browser';
import { provideRouter, TitleStrategy, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from './app.routes';
import { ARTICLES } from './core/data/articles.data';
import { PRACTICE_AREAS } from './core/data/practice-areas.data';
import { SeoTitleStrategy } from './core/routing/seo-title.strategy';

describe('App routes', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter(routes, withComponentInputBinding()),
        { provide: TitleStrategy, useExisting: SeoTitleStrategy },
      ],
    });
  });

  const pages = [
    ...PRACTICE_AREAS.map(({ slug, title }) => ({ url: `/practice-areas/${slug}`, title })),
    ...ARTICLES.map(({ slug, title }) => ({ url: `/insights/${slug}`, title })),
    { url: '/practice-areas/unknown', title: 'This page could not be found' },
    { url: '/unknown', title: 'This page could not be found' },
  ];

  it.each(pages)('renders $url', async ({ url, title }) => {
    const harness = await RouterTestingHarness.create(url);

    expect(harness.routeNativeElement?.querySelector('h1')?.textContent).toContain(title);
  });

  it('sets the document title from the route', async () => {
    await RouterTestingHarness.create('/about');

    expect(TestBed.inject(Title).getTitle()).toMatch(/^About \| /);
  });
});
