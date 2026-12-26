import { Component, input } from '@angular/core';

@Component({
  selector: 'app-page-header',
  template: `
    <header class="section section--dark">
      <div class="container">
        <h1>{{ heading() }}</h1>
        @if (intro(); as text) {
          <p class="lead">{{ text }}</p>
        }
        <ng-content />
      </div>
    </header>
  `,
  styles: `
    .section {
      padding-block: clamp(3rem, 7vw, 5.5rem);
    }

    .container {
      display: grid;
      gap: 1rem;
      justify-items: start;
    }

    h1 {
      max-width: 48rem;
    }
  `,
})
export class PageHeader {
  readonly heading = input.required<string>();
  readonly intro = input<string>();
}
