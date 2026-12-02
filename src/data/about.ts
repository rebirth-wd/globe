import type { PhotoName } from './photos';

export interface AboutStatement {
  word: string;
  text: string;
}

export interface AboutCard {
  title: string;
  text: string;
  tone: 'magenta' | 'orange' | 'violet' | 'black';
}

/** Accessible name of the gallery carousel. */
export const aboutGalleryLabel = 'Photos from the Globe';

export const aboutGallery: PhotoName[] = [
  'crowd-hands-stage-glow',
  'garden-lights-night',
  'singer-red-close',
  'beer-tap-pour',
  'band-blue-small-stage',
  'pool-table-night',
  'crowd-confetti-violet',
  'bar-neon-script',
  'acoustic-guitar-outdoors',
  'cheers-mates-bar',
];

export const aboutIntro = {
  heading: 'The Globe is',
  statements: [
    {
      word: 'Live',
      text: 'Bands play Thursday to Sunday across two stages, the Pool Room and the Garden Bar. Blues, bands, karaoke, open jams and the odd album launch, with zero cover charge.',
    },
    {
      word: 'Local',
      text: 'A North Bundy pub on Perry Street that backs local musicians. Support local music, support your local: live music lives here.',
    },
    {
      word: 'Welcoming',
      text: 'A charming pub with an established garden bar, a spruced-up interior and a team of locals who care about looking after you. Come as you are and leave feeling better than you arrived.',
    },
    {
      word: 'Lucky',
      text: 'Meat tray and cash raffles four days a week, and Jag the Joker every Thursday with a jackpot that keeps growing.',
    },
  ] satisfies AboutStatement[],
};

/** General message adapted from an undated web listing; see docs/CONTENT-SOURCES.md. */
export const aboutStory = {
  heading: 'More than a place for a drink',
  paragraphs: [
    'We have thrown out the old pub rulebook. The Globe has been spruced up, and the focus is on genuine hospitality and service that gets the details right, from the moment you walk in to the moment you head home.',
    'Our team are locals who believe you deserve the best Bundy has to offer. Come down, switch off, catch a band and reconnect with good company. And if you need somewhere to stay, we have accommodation too: call or email us to ask about a room.',
  ],
};

export const aboutBanner: { photo: PhotoName; caption: string } = {
  photo: 'cover',
  caption: 'The Garden Bar, lit up for another night of live music.',
};

export const aboutCards = {
  heading: 'Something on most days',
  cards: [
    {
      title: 'Live music',
      text: 'Thursday to Sunday on two stages. No cover charge, ever.',
      tone: 'magenta',
    },
    {
      title: 'Raffles',
      text: 'Thursday from 5pm, Friday from 4pm, and Saturday and Sunday from 2pm.',
      tone: 'orange',
    },
    {
      title: 'Jag the Joker',
      text: 'Every Thursday. Tickets from 2pm, drawn at 6pm.',
      tone: 'violet',
    },
    {
      title: 'Sunday sesh',
      text: 'Afternoon sets in the Garden Bar, and an open jam for anyone with a voice or an instrument.',
      tone: 'black',
    },
  ] satisfies AboutCard[],
};
