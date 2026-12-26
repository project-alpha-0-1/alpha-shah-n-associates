import { Article } from '../models/content.model';

export const ARTICLES: readonly Article[] = [
  {
    slug: 'reading-a-7-12-extract',
    title: 'How to read a 7/12 extract',
    summary: 'What the two village forms show, and why the extract alone does not prove title.',
    topic: 'Land records',
    updatedOn: '2026-12-26',
    sections: [
      {
        heading: 'Two forms in one document',
        paragraphs: [
          'The 7/12 extract, or satbara, combines Village Form 7 and Village Form 12. Form 7 records the holders of the land and the rights over it. Form 12 records crops and cultivation.',
        ],
      },
      {
        heading: 'What to look at first',
        paragraphs: ['Read these details before anything else.'],
        points: [
          'the village, and the survey or gat number',
          'the total area, and the share against each name',
          'the class of occupancy: Class II land usually needs permission before transfer',
          'the other rights column, for loans, tenancy and restrictions',
          'the mutation entry numbers, which lead to the history of each change',
        ],
      },
      {
        heading: 'What it does not prove',
        paragraphs: [
          'The 7/12 is a revenue record. It supports a claim, but it is not conclusive proof of ownership. Title has to be traced through deeds, succession and orders.',
        ],
      },
      {
        heading: 'If an entry is wrong',
        paragraphs: [
          'An entry can be objected to, corrected or challenged in appeal before the revenue authorities. Time limits apply, so note the date you learned of the entry and take advice soon.',
        ],
      },
    ],
  },
  {
    slug: 'checks-before-buying-property',
    title: 'Checks to make before you buy property',
    summary: 'The documents to read, the searches to run, and the warning signs to take seriously.',
    topic: 'Property law',
    updatedOn: '2026-12-26',
    sections: [
      {
        heading: 'Start with title',
        paragraphs: [
          'Ask for the full chain of documents showing how the seller became the owner. A title search, often covering about 30 years, looks for gaps, mortgages and competing claims.',
        ],
      },
      {
        heading: 'Documents to ask for',
        paragraphs: ['The list varies by property. In Maharashtra it usually includes:'],
        points: [
          'registered sale deed and earlier title deeds',
          'Index II, and the 7/12 extract or property card',
          'approved plans and occupancy certificate',
          'society no-objection certificate and share certificate, for a flat in a society',
          'property tax receipts',
          'MahaRERA registration, for a project that requires it',
        ],
      },
      {
        heading: 'Warning signs',
        paragraphs: ['Slow down and take advice if you see any of these.'],
        points: [
          'a seller acting only on a power of attorney',
          'pressure to pay a large sum before papers are shared',
          'family members or tenants in occupation who are not part of the sale',
          'a price recorded in the agreement that differs from the real price',
        ],
      },
      {
        heading: 'If a dispute has already begun',
        paragraphs: [
          'Preserve every document and avoid signing anything new. A court can be asked for an interim order to stop a sale or protect possession while the case is decided.',
        ],
      },
    ],
  },
  {
    slug: 'applying-for-bail',
    title: 'Applying for bail: how the process works',
    summary: 'The kinds of bail, which court to approach, and what a judge usually considers.',
    topic: 'Criminal law',
    updatedOn: '2026-12-26',
    sections: [
      {
        heading: 'Bailable and non-bailable offences',
        paragraphs: [
          'In a bailable offence, bail is a matter of right once the required bond is furnished. In a non-bailable offence, the court decides whether to grant it.',
          'Procedure is now governed by the Bharatiya Nagarik Suraksha Sanhita, 2023 (BNSS), which replaced the Code of Criminal Procedure from 1 July 2024.',
        ],
      },
      {
        heading: 'The main types of bail',
        paragraphs: ['The right application depends on the stage of the case.'],
        points: [
          'Anticipatory bail is sought before arrest, from the Sessions Court or the High Court.',
          'Regular bail is sought after arrest, usually starting with the court dealing with the case.',
          'Default bail may be available when the investigation is not completed within 60 or 90 days, depending on the offence.',
        ],
      },
      {
        heading: 'What the court looks at',
        paragraphs: ['No single factor decides the outcome. Courts commonly weigh:'],
        points: [
          'the nature and seriousness of the allegation',
          'the role attributed to the person applying',
          'the risk of absconding or influencing witnesses',
          'previous criminal history',
          'health, age and time already spent in custody',
        ],
      },
      {
        heading: 'After bail is granted',
        paragraphs: [
          'Read the order closely. Conditions may include attending the police station, surrendering a passport or staying within a given area. Breaking a condition can lead to cancellation.',
        ],
      },
    ],
  },
];
