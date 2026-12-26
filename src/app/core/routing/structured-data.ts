import { Article } from '../models/content.model';
import { SiteConfig } from '../models/site-config.model';

type JsonLd = Readonly<Record<string, unknown>>;

export interface PageDetails {
  /** Path without query or fragment, for example '/insights/some-article'. */
  readonly path: string;
  readonly title: string;
  readonly article?: Article;
}

const SECTION_NAMES: Readonly<Record<string, string>> = {
  'practice-areas': 'Practice areas',
  insights: 'Insights',
};

/** Schema.org descriptions that help search engines understand a page. */
export function structuredData(config: SiteConfig, page: PageDetails): JsonLd[] {
  if (page.path === '/') {
    return [legalService(config), ...(config.siteUrl ? [webSite(config)] : [])];
  }

  return [
    ...(page.article ? [article(config, page.article)] : []),
    ...(config.siteUrl ? breadcrumbs(config, page) : []),
  ];
}

function legalService(config: SiteConfig): JsonLd {
  const [building, area] = config.addressLines;

  return {
    '@context': 'https://schema.org',
    '@type': 'LegalService',
    name: config.firmName,
    telephone: config.phones,
    email: config.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${building}, ${area}`,
      addressLocality: config.city,
      addressRegion: config.region,
      postalCode: config.postalCode,
      addressCountry: 'IN',
    },
    areaServed: config.city,
    hasMap: config.mapsUrl,
    employee: config.advocates.map(({ name, designation }) => ({
      '@type': 'Person',
      name,
      jobTitle: designation,
    })),
    ...(config.siteUrl && {
      url: `${config.siteUrl}/`,
      image: `${config.siteUrl}/images/logo-full.png`,
    }),
  };
}

function webSite(config: SiteConfig): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: config.firmName,
    url: `${config.siteUrl}/`,
  };
}

function article(config: SiteConfig, { title, summary, updatedOn }: Article): JsonLd {
  const firm = { '@type': 'Organization', name: config.firmName };

  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    description: summary,
    dateModified: updatedOn,
    author: firm,
    publisher: firm,
  };
}

function breadcrumbs(config: SiteConfig, { path, title }: PageDetails): JsonLd[] {
  const [section, slug] = path.split('/').filter(Boolean);
  const sectionName = SECTION_NAMES[section];

  if (!sectionName || !slug) {
    return [];
  }

  const items = [
    { name: 'Home', path: '/' },
    { name: sectionName, path: `/${section}` },
    { name: title, path },
  ];

  return [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: items.map((item, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: item.name,
        item: config.siteUrl + item.path,
      })),
    },
  ];
}
