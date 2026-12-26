import { IconName } from '../../shared/icon/icon-paths';

export interface Faq {
  readonly question: string;
  readonly answer: string;
}

export interface PracticeArea {
  readonly slug: string;
  readonly title: string;
  readonly group: 'main' | 'other';
  readonly icon: IconName;
  readonly summary: string;
  readonly overview: readonly string[];
  readonly matters: readonly string[];
  readonly documents: readonly string[];
}

export interface ArticleSection {
  readonly heading: string;
  readonly paragraphs: readonly string[];
  readonly points?: readonly string[];
}

export interface Article {
  readonly slug: string;
  readonly title: string;
  readonly summary: string;
  readonly topic: string;
  /** ISO date (yyyy-MM-dd) on which the content was last updated. */
  readonly updatedOn: string;
  readonly sections: readonly ArticleSection[];
}
