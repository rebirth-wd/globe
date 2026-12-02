import { pages } from './pages';
import type { PhotoName } from './photos';

export interface Quote {
  text: string;
  source: string;
}

export const homeHero = {
  heading: "The Globe is Bundy's home of live music, cold drinks and good company",
  subheading: 'Live music Thursday to Sunday',
  action: { label: "See what's on", href: pages.events.path },
  photo: 'cover' as const satisfies PhotoName,
};

/** Accessible name of the quote carousel. */
export const homeQuotesLabel = 'Words about the Globe';

/** Lines taken word for word from posts on the pub's Facebook page. */
export const homeQuotes: Quote[] = [
  {
    text: 'Support local music. Support your local. Live music lives here.',
    source: 'The Globe',
  },
  {
    text: 'Steadfast supporters of the local community band/music scene.',
    source: 'A local band, on Facebook',
  },
  {
    text: "North Bundy's home of cold drinks, good vibes and great live acts.",
    source: 'The Globe',
  },
  {
    text: 'Four days. Five artists. Zero cover charge.',
    source: 'The Globe',
  },
];

export const homeLatest = {
  heading: 'Latest',
  readMore: 'Read more',
  allPosts: { label: 'All posts', href: pages.social.path },
  count: 4,
};

export const homeWhatsOn = {
  heading: "What's on",
  featureKicker: 'Friday 11 December, from 6:30pm',
  featureTitle:
    'World at War album launch with Exotic Potion Cookies, Lazarath, Blunt and Seeds of Success',
  featureText:
    'A big night of local bands to close out the year. Zero cover charge, as always. The full weekly line-up lands on Facebook first.',
  action: { label: 'All upcoming events', href: pages.events.path },
};
