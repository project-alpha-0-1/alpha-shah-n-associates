import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PageHeader } from '../../shared/page-header/page-header';

@Component({
  selector: 'app-not-found',
  imports: [RouterLink, PageHeader],
  template: `
    <app-page-header
      heading="This page could not be found"
      intro="The address may have changed, or the link may be incomplete."
    >
      <a class="button button--primary" routerLink="/">Go to the home page</a>
    </app-page-header>
  `,
})
export class NotFound {}
