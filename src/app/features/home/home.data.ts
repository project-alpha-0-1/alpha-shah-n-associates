interface ConsultationStep {
  readonly title: string;
  readonly description: string;
}

export const CONSULTATION_STEPS: readonly ConsultationStep[] = [
  {
    title: 'Tell us what happened',
    description: 'Call the office or send a WhatsApp message. A few facts are enough to start.',
  },
  {
    title: 'Review the papers',
    description: 'We read the deeds, land records, notices and orders that matter to your case.',
  },
  {
    title: 'Understand your options',
    description: 'You hear the possible routes, the likely time and cost, and the risks of each.',
  },
  {
    title: 'Decide and proceed',
    description:
      'If you choose to go ahead, the engagement and fees are agreed before work begins.',
  },
];
