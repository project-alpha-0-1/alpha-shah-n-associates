import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { DisclaimerDialog } from './layout/disclaimer-dialog/disclaimer-dialog';
import { Footer } from './layout/footer/footer';
import { Header } from './layout/header/header';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Footer, DisclaimerDialog],
  template: `
    <button type="button" class="skip-link" (click)="main.focus()">Skip to content</button>
    <app-header />
    <main #main tabindex="-1">
      <router-outlet />
    </main>
    <app-footer />
    <app-disclaimer-dialog />
  `,
  styles: `
    main {
      min-height: 60vh;
      outline: none;
    }
  `,
})
export class App {}
