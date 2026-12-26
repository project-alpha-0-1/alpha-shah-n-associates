import { Component } from '@angular/core';

const COLUMN_SPACING = 112;
const FIRST_COLUMN_X = 96;
const COLUMN_COUNT = 6;

/** Decorative courthouse facade, lit from the left. */
@Component({
  selector: 'app-courthouse-illustration',
  templateUrl: './courthouse-illustration.html',
  styleUrl: './courthouse-illustration.scss',
})
export class CourthouseIllustration {
  protected readonly columns = Array.from(
    { length: COLUMN_COUNT },
    (_, index) => FIRST_COLUMN_X + index * COLUMN_SPACING,
  );
  protected readonly flutes = [14, 24, 34];
  protected readonly dentils = Array.from({ length: 27 }, (_, index) => 76 + index * 24);
  protected readonly steps = [0, 1, 2, 3];
}
