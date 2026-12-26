import { DOCUMENT, inject, Service } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { ActivatedRouteSnapshot, RouterStateSnapshot, TitleStrategy } from '@angular/router';
import { SITE_CONFIG } from '../config/site.config';
import { Article, PracticeArea } from '../models/content.model';
import { structuredData } from './structured-data';

const JSON_LD_ID = 'structured-data';

/** Sets the title and the tags read by search engines and link previews from the active route. */
@Service()
export class SeoTitleStrategy extends TitleStrategy {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly document = inject(DOCUMENT);
  private readonly config = inject(SITE_CONFIG);

  override updateTitle(snapshot: RouterStateSnapshot): void {
    const { data } = this.deepestChild(snapshot.root);
    const path = snapshot.url.split(/[?#]/)[0] || '/';
    const pageTitle = this.buildTitle(snapshot);
    const title = pageTitle ? `${pageTitle} | ${this.config.firmName}` : this.config.firmName;
    const description = data['description'] as string | undefined;
    const article = data['article'] as Article | undefined;
    const area = data['area'] as PracticeArea | undefined;

    this.title.setTitle(title);
    this.meta.updateTag({ property: 'og:title', content: title });
    this.meta.updateTag({ property: 'og:type', content: article ? 'article' : 'website' });
    this.setDescription(description);
    this.setIndexing(!data['noIndex']);
    this.setAddress(data['noIndex'] ? undefined : path);
    this.setStructuredData(
      structuredData(this.config, {
        path,
        title: article?.title ?? area?.title ?? pageTitle ?? this.config.firmName,
        article,
      }),
    );
  }

  private setDescription(description: string | undefined): void {
    if (description) {
      this.meta.updateTag({ name: 'description', content: description });
      this.meta.updateTag({ property: 'og:description', content: description });
    } else {
      this.meta.removeTag('name="description"');
      this.meta.removeTag('property="og:description"');
    }
  }

  private setIndexing(allowed: boolean): void {
    if (allowed) {
      this.meta.removeTag('name="robots"');
    } else {
      this.meta.updateTag({ name: 'robots', content: 'noindex' });
    }
  }

  /** Tells search engines the one official address of the page. */
  private setAddress(path: string | undefined): void {
    const { siteUrl } = this.config;
    let link = this.document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');

    if (!siteUrl || !path) {
      link?.remove();
      this.meta.removeTag('property="og:url"');
      return;
    }

    if (!link) {
      link = this.document.createElement('link');
      link.setAttribute('rel', 'canonical');
      this.document.head.appendChild(link);
    }

    link.setAttribute('href', siteUrl + path);
    this.meta.updateTag({ property: 'og:url', content: siteUrl + path });
    this.meta.updateTag({ property: 'og:image', content: `${siteUrl}/images/logo-full.png` });
  }

  private setStructuredData(items: readonly object[]): void {
    this.document.getElementById(JSON_LD_ID)?.remove();

    if (items.length) {
      const script = this.document.createElement('script');
      script.id = JSON_LD_ID;
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify(items).replace(/</g, '\\u003c');
      this.document.head.appendChild(script);
    }
  }

  private deepestChild(route: ActivatedRouteSnapshot): ActivatedRouteSnapshot {
    return route.firstChild ? this.deepestChild(route.firstChild) : route;
  }
}
