import { Routes } from '@angular/router';
import {
  articleDescription,
  articleResolver,
  articleTitle,
  practiceAreaDescription,
  practiceAreaResolver,
  practiceAreaTitle,
} from './core/routing/content.resolvers';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    title: 'Property and civil advocates in Bhiwandi',
    data: {
      description:
        'Shah & Associates, advocates in Bhiwandi for civil, property, land revenue and tenancy matters.',
    },
    loadComponent: () => import('./features/home/home').then((m) => m.Home),
  },
  {
    path: 'about',
    title: 'About',
    data: {
      description:
        'The advocates of Shah & Associates, their registration, and the courts they appear in.',
    },
    loadComponent: () => import('./features/about/about').then((m) => m.About),
  },
  {
    path: 'practice-areas',
    title: 'Practice areas',
    data: {
      description:
        'Civil, property, land revenue, tenancy and other matters handled by Shah & Associates in Bhiwandi, and the papers to bring for each.',
    },
    loadComponent: () =>
      import('./features/practice-areas/practice-areas').then((m) => m.PracticeAreas),
  },
  {
    path: 'practice-areas/:slug',
    title: practiceAreaTitle,
    resolve: { area: practiceAreaResolver, description: practiceAreaDescription },
    loadComponent: () =>
      import('./features/practice-areas/practice-area-detail').then((m) => m.PracticeAreaDetail),
  },
  {
    path: 'insights',
    title: 'Insights',
    data: { description: 'Plain-language guides to common legal questions in India.' },
    loadComponent: () => import('./features/insights/insights').then((m) => m.Insights),
  },
  {
    path: 'insights/:slug',
    title: articleTitle,
    resolve: { article: articleResolver, description: articleDescription },
    loadComponent: () => import('./features/insights/article-detail').then((m) => m.ArticleDetail),
  },
  {
    path: 'contact',
    title: 'Contact',
    data: {
      description:
        'Address, phone, email and office hours of Shah & Associates, advocates at Kalyan Naka, Bhiwandi.',
    },
    loadComponent: () => import('./features/contact/contact').then((m) => m.Contact),
  },
  {
    path: 'disclaimer',
    title: 'Disclaimer',
    data: { description: 'Disclaimer for visitors to this website.' },
    loadComponent: () => import('./features/legal/disclaimer').then((m) => m.Disclaimer),
  },
  {
    path: 'privacy-policy',
    title: 'Privacy policy',
    data: { description: 'How this website handles your information.' },
    loadComponent: () => import('./features/legal/privacy-policy').then((m) => m.PrivacyPolicy),
  },
  {
    path: 'terms-of-use',
    title: 'Terms of use',
    data: { description: 'Terms for using this website.' },
    loadComponent: () => import('./features/legal/terms-of-use').then((m) => m.TermsOfUse),
  },
  {
    path: 'not-found',
    title: 'Page not found',
    data: { noIndex: true },
    loadComponent: () => import('./features/not-found/not-found').then((m) => m.NotFound),
  },
  { path: '**', redirectTo: 'not-found' },
];
