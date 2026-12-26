import { DOCUMENT } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, TitleStrategy, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from '../../app.routes';
import { SITE_CONFIG, siteConfig } from '../config/site.config';
import { SeoTitleStrategy } from './seo-title.strategy';

describe('SeoTitleStrategy', () => {
  function setUp(siteUrl: string): HTMLHeadElement {
    TestBed.configureTestingModule({
      providers: [
        provideRouter(routes, withComponentInputBinding()),
        { provide: TitleStrategy, useExisting: SeoTitleStrategy },
        { provide: SITE_CONFIG, useValue: { ...siteConfig, siteUrl } },
      ],
    });
    return TestBed.inject(DOCUMENT).head;
  }

  const canonical = (head: HTMLHeadElement) =>
    head.querySelector('link[rel="canonical"]')?.getAttribute('href');
  const schemaTypes = (head: HTMLHeadElement) =>
    JSON.parse(head.querySelector('#structured-data')?.textContent ?? '[]').map(
      (item: Record<string, string>) => item['@type'],
    );

  it('updates the canonical link and structured data on navigation', async () => {
    const head = setUp('https://example.com');
    const harness = await RouterTestingHarness.create('/?from=ad');
    expect(canonical(head)).toBe('https://example.com/');
    expect(schemaTypes(head)).toEqual(['LegalService', 'WebSite']);

    await harness.navigateByUrl('/insights/applying-for-bail');
    expect(canonical(head)).toBe('https://example.com/insights/applying-for-bail');
    expect(schemaTypes(head)).toEqual(['Article', 'BreadcrumbList']);
    expect(head.querySelectorAll('link[rel="canonical"], #structured-data').length).toBe(2);
  });

  it('keeps only the not-found page out of search results', async () => {
    const head = setUp('https://example.com');
    const harness = await RouterTestingHarness.create('/unknown');
    expect(head.querySelector('meta[name="robots"]')?.getAttribute('content')).toBe('noindex');
    expect(canonical(head)).toBeUndefined();

    await harness.navigateByUrl('/about');
    expect(head.querySelector('meta[name="robots"]')).toBeNull();
  });

  it('leaves out addresses until the site URL is set', async () => {
    const head = setUp('');
    await RouterTestingHarness.create('/');
    expect(canonical(head)).toBeUndefined();
    expect(schemaTypes(head)).toEqual(['LegalService']);
  });
});
