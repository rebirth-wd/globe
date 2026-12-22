export type PageKey = 'home' | 'social' | 'about' | 'events' | 'contact';

export interface PageMeta {
  path: string;
  title: string;
  description: string;
  themeColor: string;
}

// theme-color matches the first band a visitor sees on each page.
export const pages: Record<PageKey, PageMeta> = {
  home: {
    path: '/',
    title: "The 'New' Globe Hotel | Bundy's home of live music",
    description:
      'Live music Thursday to Sunday across the Pool Room and Garden Bar, raffles, Jag the Joker and cold drinks at 77 Perry Street, Bundaberg North.',
    themeColor: '#000000',
  },
  social: {
    path: '/social/',
    title: "Social | The 'New' Globe Hotel",
    description:
      'Photos and recaps from big nights at the Globe: gigs in the Garden Bar, Sunday sessions, raffles and themed parties.',
    themeColor: '#f4ede9',
  },
  about: {
    path: '/about/',
    title: "About | The 'New' Globe Hotel",
    description:
      "The story of North Bundy's local: two stages, a garden bar under the lights and a pub that backs local music.",
    themeColor: '#f4ede9',
  },
  events: {
    path: '/events/',
    title: "Upcoming events | The 'New' Globe Hotel",
    description:
      "What's coming up at the Globe: album launches, Sunday sessions, raffles, and live music in the Pool Room and Garden Bar.",
    themeColor: '#f4ede9',
  },
  contact: {
    path: '/contact/',
    title: "Contact | The 'New' Globe Hotel",
    description: 'Call, email, or visit The New Globe Hotel at 77 Perry Street, Bundaberg North.',
    themeColor: '#f4ede9',
  },
};
