import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PRACTICE_AREAS } from '../../core/data/practice-areas.data';
import { PracticeArea } from '../../core/models/content.model';
import { PageHeader } from '../../shared/page-header/page-header';
import { PracticeAreaList } from '../../shared/practice-area-list/practice-area-list';

const RELATED_COUNT = 3;

@Component({
  selector: 'app-practice-area-detail',
  imports: [RouterLink, PageHeader, PracticeAreaList],
  templateUrl: './practice-area-detail.html',
  styleUrl: './practice-area-detail.scss',
})
export class PracticeAreaDetail {
  /** Bound from the route resolver. */
  readonly area = input.required<PracticeArea>();

  protected readonly otherAreas = computed(() =>
    PRACTICE_AREAS.filter(({ slug }) => slug !== this.area().slug).slice(0, RELATED_COUNT),
  );
}
