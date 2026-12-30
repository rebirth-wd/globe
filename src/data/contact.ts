import { site } from './site';

export interface ContactMethod {
  label: string;
  value: string;
  /** Optional non-breaking pieces that let a long value wrap at a meaningful boundary. */
  segments?: readonly string[];
  href: string;
  detail?: string;
  external?: boolean;
}

const emailAt = site.email.indexOf('@');

/** Contact-page copy. Venue facts come from site.ts; no opening hours are published. */
export const contactPage = {
  eyebrow: 'The Globe · Bundaberg North',
  heading: 'Contact',
  intro:
    'Call or email the pub directly, or get directions to Perry Street. Ask about a room, check what’s on, or plan your next visit.',
  methodsHeading: 'Choose how to reach us',
  methods: [
    {
      label: 'Call',
      value: site.phone.display,
      href: site.phone.href,
    },
    {
      label: 'Email',
      value: site.email,
      segments: [site.email.slice(0, emailAt), site.email.slice(emailAt)],
      href: `mailto:${site.email}`,
    },
    {
      label: 'Visit',
      value: site.address.street,
      detail: `${site.address.suburb} ${site.address.region}\u00a0${site.address.postcode}`,
      href: site.mapUrl,
      external: true,
    },
  ] satisfies ContactMethod[],
  visit: {
    eyebrow: 'Find the Globe',
    heading: 'Two stages. One local pub.',
    body: 'Pull up a stool in the Pool Room or find a spot in the garden bar. Live music takes over both spaces Thursday to Sunday.',
    notesLabel: 'At the venue',
    notes: ['Pool Room', 'Garden Bar', 'Live music Thursday to Sunday', 'Zero cover charge'],
    directionsLabel: 'Get directions',
    directionsAriaLabel: 'Get directions to the Globe on Google Maps (opens in a new tab)',
    followHeading: 'Follow the next gig',
    followText: 'Each week’s acts and set times are posted on Facebook first.',
  },
} as const;
