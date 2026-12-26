import { inject, Service } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { ActivatedRouteSnapshot, RouterStateSnapshot, TitleStrategy } from '@angular/router';
import { SITE_CONFIG } from '../config/site.config';

/** Sets the title and the description/Open Graph tags from the active route. */
@Service()
export class SeoTitleStrategy extends TitleStrategy {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly config = inject(SITE_CONFIG);

  override updateTitle(snapshot: RouterStateSnapshot): void {
    const pageTitle = this.buildTitle(snapshot);
    const title = pageTitle ? `${pageTitle} | ${this.config.firmName}` : this.config.firmName;
    const description = this.deepestChild(snapshot.root).data['description'] as string | undefined;

    this.title.setTitle(title);
    this.meta.updateTag({ property: 'og:title', content: title });

    if (description) {
      this.meta.updateTag({ name: 'description', content: description });
      this.meta.updateTag({ property: 'og:description', content: description });
    }
  }

  private deepestChild(route: ActivatedRouteSnapshot): ActivatedRouteSnapshot {
    return route.firstChild ? this.deepestChild(route.firstChild) : route;
  }
}
