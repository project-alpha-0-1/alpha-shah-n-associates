import { Component, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { SITE_CONFIG } from '../../core/config/site.config';
import { MAIN_NAV } from '../../core/data/navigation.data';
import { telLink } from '../../core/utils/contact-links';
import { Icon } from '../../shared/icon/icon';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive, Icon],
  templateUrl: './header.html',
  styleUrl: './header.scss',
  host: { '(keydown.escape)': 'closeMenu()' },
})
export class Header {
  protected readonly config = inject(SITE_CONFIG);
  protected readonly navItems = MAIN_NAV;
  protected readonly phoneHref = telLink(this.config.phones[0]);
  protected readonly menuOpen = signal(false);

  protected toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  protected closeMenu(): void {
    this.menuOpen.set(false);
  }
}
