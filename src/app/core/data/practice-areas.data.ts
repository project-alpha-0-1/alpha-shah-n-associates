import { PracticeArea } from '../models/content.model';

export const PRACTICE_AREAS: readonly PracticeArea[] = [
  {
    slug: 'civil-litigation',
    title: 'Civil litigation',
    group: 'main',
    icon: 'gavel',
    summary: 'Suits for injunction, specific relief and cancellation of documents.',
    overview: [
      'A civil suit asks the court to protect or enforce a right: to stop an act, to hold someone to an agreement, or to set aside a document that should not stand.',
      'Timing matters. An interim order at the start can protect your position while the suit is decided.',
    ],
    matters: [
      'Suits for temporary and permanent injunction',
      'Specific performance of agreements',
      'Declaration of rights',
      'Cancellation of sale deeds and other documents',
      'Civil appeals',
    ],
    documents: [
      'The agreement or document in dispute',
      'Notices and replies exchanged',
      'Any court papers already received',
      'A short timeline of events',
    ],
  },
  {
    slug: 'property-law',
    title: 'Property law',
    group: 'main',
    icon: 'home',
    summary: 'Disputes over ownership, possession and shares in land and buildings.',
    overview: [
      'Property disputes usually turn on documents: who holds title, what was registered, and who is in possession.',
      'The papers are read first. The next step may be a notice, a settlement, or a suit with an application for interim protection.',
    ],
    matters: [
      'Title and ownership disputes',
      'Recovery and protection of possession',
      'Partition of family property',
      'Boundary, access and encroachment disputes',
      'Disputes over sale and development agreements',
    ],
    documents: [
      'Sale deed, agreement or earlier title deeds',
      '7/12 extract or property card',
      'Index II and tax receipts',
      'Photographs of the property, if useful',
    ],
  },
  {
    slug: 'revenue-court-matters',
    title: 'Revenue court matters',
    group: 'main',
    icon: 'landmark',
    summary: 'Cases before the Tahsildar, Sub-Divisional Officer and Collector.',
    overview: [
      'Many land questions are decided by revenue officers, not civil courts. Each level has its own procedure and its own time limit for appeal.',
      'The firm appears at each stage, from the first objection to appeal and revision.',
    ],
    matters: [
      'Disputes over mutation entries',
      'Correction of entries in the 7/12 extract',
      'Appeals before the Sub-Divisional Officer and Collector',
      'Matters before the Commissioner',
      'Road and access applications before the Tahsildar',
    ],
    documents: [
      '7/12 extracts, old and current',
      'Copies of the mutation entries',
      'The notice or order being challenged, with its date',
      'Documents that support the correct entry',
    ],
  },
  {
    slug: 'title-clearance-due-diligence',
    title: 'Title clearance and due diligence',
    group: 'main',
    icon: 'document',
    summary: 'A careful check of land records and title before you buy or develop.',
    overview: [
      'A clean-looking 7/12 extract is not enough. Title is checked by tracing how the land passed from one owner to the next, and by looking for claims that are not obvious.',
      'You receive a clear account of what was found, what is missing, and what should be settled before you commit.',
    ],
    matters: [
      'Search of title and registration records',
      'Review of 7/12 extracts and mutation history',
      'Checks for tenancy, restrictions and pending cases',
      'Public notice inviting objections',
      'Title opinion before purchase or development',
    ],
    documents: [
      'Current and past 7/12 extracts or property card',
      'All title deeds available with the seller',
      'Survey or gat number and village details',
      'Draft agreement or term sheet',
    ],
  },
  {
    slug: 'land-measurement-tilr',
    title: 'Land measurement and TILR matters',
    group: 'main',
    icon: 'ruler',
    summary: 'Survey, boundary and land record issues before the land records office.',
    overview: [
      'When the area on paper does not match the land on the ground, an official measurement is often the starting point.',
      'The firm assists with proceedings before the Taluka Inspector of Land Records (TILR) and other land records authorities, and with disputes that follow a measurement.',
    ],
    matters: [
      'Applications for official measurement',
      'Objections to a measurement or map',
      'Boundary disputes between neighbours',
      'Errors in area, survey or city survey records',
      'Sub-division of survey numbers',
    ],
    documents: [
      '7/12 extract and 8A extract, or property card',
      'Earlier measurement maps',
      'Village or city survey map',
      'Notices from the land records office',
    ],
  },
  {
    slug: 'tenanted-land-cases',
    title: 'Tenanted land cases',
    group: 'main',
    icon: 'users',
    summary: 'Tenancy matters from the Tahsildar to the Maharashtra Revenue Tribunal.',
    overview: [
      'Agricultural tenancy can affect ownership many years after the tenancy began. An old entry in the record can still decide whether land may be sold.',
      'The firm represents landowners and tenants from the first proceedings before the Tahsildar to the Maharashtra Revenue Tribunal.',
    ],
    matters: [
      'Disputes over whether a person is a tenant',
      'Purchase of land by tenants',
      'Restrictions on transfer of tenanted land',
      'Tenancy appeals',
      'Revision before the Maharashtra Revenue Tribunal',
    ],
    documents: [
      'Old 7/12 extracts showing the tenancy',
      'Mutation entries and tenancy orders',
      'Purchase certificate, if one was issued',
      'Rent receipts or agreements',
    ],
  },
  {
    slug: 'criminal-law',
    title: 'Criminal law',
    group: 'other',
    icon: 'scales',
    summary: 'Advice and representation in criminal matters, including bail and trial.',
    overview: [
      'A criminal case moves quickly in its first days. What is said to the police, and when bail is sought, can shape everything that follows.',
      'Early advice helps you respond to a notice, a complaint or an arrest with a clear understanding of your rights.',
    ],
    matters: ['Bail applications', 'Criminal trials', 'Criminal complaints and replies'],
    documents: [
      'Copy of the FIR or complaint',
      'Any police notice or summons',
      'Earlier bail or court orders',
    ],
  },
  {
    slug: 'family-matrimonial-law',
    title: 'Family and matrimonial law',
    group: 'other',
    icon: 'users',
    summary: 'Divorce, maintenance and custody, handled with privacy and care.',
    overview: [
      'Family matters are personal before they are legal. The aim is to protect your position and any children involved without adding to the conflict.',
    ],
    matters: ['Divorce, by consent or contested', 'Maintenance', 'Child custody'],
    documents: [
      'Marriage certificate or proof of marriage',
      'Identity and address proof',
      'Birth certificates of children',
      'Income documents, where maintenance is in issue',
    ],
  },
  {
    slug: 'consumer-protection',
    title: 'Consumer protection',
    group: 'other',
    icon: 'briefcase',
    summary: 'Complaints about defective goods, poor service and unfair trade practices.',
    overview: [
      'Consumer commissions hear complaints about defective goods, deficient services and unfair trade practices. A clear written record of the problem makes a complaint stronger.',
    ],
    matters: [
      'Notices to sellers and service providers',
      'Complaints before consumer commissions',
      'Replies and appeals in consumer cases',
    ],
    documents: [
      'Bill, receipt or booking form',
      'Warranty or service agreement',
      'Emails, messages and complaints already made',
    ],
  },
  {
    slug: 'compliance-liaison',
    title: 'Legal compliance and liaison',
    group: 'other',
    icon: 'stamp',
    summary: 'Paperwork and follow-up with land, revenue and government offices.',
    overview: [
      'Government procedures depend on the right papers reaching the right office. The firm assists with the legal side of applications, replies and compliance.',
    ],
    matters: [
      'Applications and representations to authorities',
      'Replies to official notices',
      'Compliance with conditions in orders and permissions',
    ],
    documents: [
      'The notice, order or permission concerned',
      'Earlier applications and acknowledgements',
      'Property or business documents',
    ],
  },
];

export const MAIN_PRACTICE_AREAS = PRACTICE_AREAS.filter(({ group }) => group === 'main');
export const OTHER_PRACTICE_AREAS = PRACTICE_AREAS.filter(({ group }) => group === 'other');
