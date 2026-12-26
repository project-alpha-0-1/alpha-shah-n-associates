import { booleanAttribute, Component, input } from '@angular/core';
import { CourthouseIllustration } from '../courthouse-illustration/courthouse-illustration';

@Component({
  selector: 'app-page-header',
  imports: [CourthouseIllustration],
  template: `
    <header class="section--dark" [class.illustrated]="illustrated()">
      @if (illustrated()) {
        <app-courthouse-illustration />
      }
      <div class="container">
        <div class="copy">
          <h1>{{ heading() }}</h1>
          @if (intro(); as text) {
            <p class="lead">{{ text }}</p>
          }
          <ng-content />
        </div>
      </div>
    </header>
  `,
  styleUrl: './page-header.scss',
})
export class PageHeader {
  readonly heading = input.required<string>();
  readonly intro = input<string>();
  /** Shows the courthouse artwork beside the copy on wide screens. */
  readonly illustrated = input(false, { transform: booleanAttribute });
}
