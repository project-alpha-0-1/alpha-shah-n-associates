export interface NavItem {
  readonly label: string;
  readonly path: string;
}

export const MAIN_NAV: readonly NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Practice areas', path: '/practice-areas' },
  { label: 'Insights', path: '/insights' },
  { label: 'Contact', path: '/contact' },
];

export const LEGAL_NAV: readonly NavItem[] = [
  { label: 'Disclaimer', path: '/disclaimer' },
  { label: 'Privacy policy', path: '/privacy-policy' },
  { label: 'Terms of use', path: '/terms-of-use' },
];
