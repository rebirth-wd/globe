import type { PhotoName } from './photos';

export interface EventListing {
  slug: string;
  /** Short label above the title, e.g. the day or a "Weekly" tag. */
  when: string;
  title: string;
  summary: string;
  details: string[];
  photo: PhotoName;
  /** ISO date for one-off events; weekly events have none. */
  date?: string;
  link?: { label: string; href: string };
}

export const eventsPage = {
  heading: 'Upcoming events',
  intro:
    'Live music Thursday to Sunday across two stages, the Pool Room and the Garden Bar, with zero cover charge. Here is what is coming up and what happens every week.',
  /** Accessible name of the tab list that filters the listings, and its show-everything tab. */
  filterLabel: 'Filter events',
  allLabel: 'All',
  oneOffHeading: 'Coming up',
  weeklyHeading: 'Every week',
  faqHeading: 'Good to know',
  followHeading: 'Line-ups land on Facebook first',
  followText:
    'Each week’s acts and set times are posted on our Facebook page. Follow along so you never miss a gig.',
  followLabel: 'Follow on Facebook',
};

export const upcomingEvents: EventListing[] = [
  {
    slug: 'world-at-war-album-launch',
    when: 'Friday 11 December, from 6:30pm',
    date: '2026-12-11',
    title: 'World at War album launch',
    summary:
      'Exotic Potion Cookies launch their album World at War, with Lazarath, Blunt and Seeds of Success on the bill.',
    details: ['Exotic Potion Cookies', 'Lazarath', 'Blunt', 'Seeds of Success'],
    photo: 'crowd-red-stage',
  },
];

export const weeklyEvents: EventListing[] = [
  {
    slug: 'live-music',
    when: 'Thursday to Sunday',
    title: 'Live music on two stages',
    summary:
      'Local and touring acts in the Pool Room and the Garden Bar, four days a week. The Garden Bar moves inside when the weather turns.',
    details: [
      'Thursday: Pool Room, usually from 6:30pm',
      'Friday and Saturday: from 7:30pm',
      'Sunday sessions in the afternoon',
      'Zero cover charge',
    ],
    photo: 'band-blue-small-stage',
  },
  {
    slug: 'jag-the-joker',
    when: 'Every Thursday',
    title: 'Jag the Joker',
    summary:
      'Tickets on sale from 2pm and the draw is at 6pm. The jackpot grows every week until someone finds the Joker.',
    details: ['Tickets from 2pm', 'Drawn at 6pm', 'Jackpot grows each week'],
    photo: 'pool-table-night',
  },
  {
    slug: 'raffles',
    when: 'Thursday to Sunday',
    title: 'Meat tray and cash raffles',
    summary:
      'Raffles run four days a week. Grab a ticket with your drink and stick around for the draw.',
    details: ['Thursday from 5pm', 'Friday from 4pm', 'Saturday from 2pm', 'Sunday from 2pm'],
    photo: 'beer-fresh-pint',
  },
];
