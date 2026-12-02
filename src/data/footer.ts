import { pages } from './pages';
import { site, fullAddress } from './site';
import type { NavigationLink } from './navigation';

export const footerLabels = {
  contact: 'Contact',
  navigation: 'Footer',
};

export const footerVisit: { heading: string; text: string; action: NavigationLink } = {
  heading: 'Find the Globe',
  text: `We're at ${site.address.street} in ${site.address.suburb}. Pull up a stool in the Pool Room or find a spot in the garden bar.`,
  action: { label: 'Get directions', href: site.mapUrl, external: true },
};

export const footerStrip: { text: string; action: NavigationLink } = {
  text: 'Live music Thursday to Sunday in the Pool Room and Garden Bar.',
  action: { label: "What's on", href: pages.events.path },
};

export const footerLegal = {
  copyright: (year: number): string => `© ${year} ${site.name}, ${fullAddress}.`,
  credit: 'Photos from Unsplash contributors, used under the Unsplash License.',
};
