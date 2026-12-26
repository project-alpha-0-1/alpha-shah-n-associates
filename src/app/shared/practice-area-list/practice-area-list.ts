import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PracticeArea } from '../../core/models/content.model';
import { Icon } from '../icon/icon';

@Component({
  selector: 'app-practice-area-list',
  imports: [RouterLink, Icon],
  template: `
    <ul>
      @for (area of areas(); track area.slug) {
        <li>
          <app-icon [name]="area.icon" />
          <app-icon class="arrow" name="arrow" />
          <h3>
            <a [routerLink]="['/practice-areas', area.slug]">{{ area.title }}</a>
          </h3>
          <p>{{ area.summary }}</p>
        </li>
      }
    </ul>
  `,
  styleUrl: './practice-area-list.scss',
})
export class PracticeAreaList {
  readonly areas = input.required<readonly PracticeArea[]>();
}
