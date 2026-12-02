import type { PhotoName } from './photos';

// Recaps written from the venue's Facebook posts (docs/CONTENT-SOURCES.md). Gallery photos are
// stock images standing in for the venue's own crowd photos; QA-REPORT.md lists them for swapping.
export interface SocialPost {
  slug: string;
  title: string;
  /** ISO date of the night the post is about. */
  date: string;
  excerpt: string;
  cover: PhotoName;
  body: string[];
  gallery: PhotoName[];
}

export const socialPage = {
  heading: 'Social',
  loadMore: 'Load more',
  readMore: 'Read more',
  backToSocial: 'Back to Social',
  galleryHeading: 'From the night',
  pageSize: 12,
};

export const socialPosts: SocialPost[] = [
  {
    slug: 'saltwater-cartel-garden-bar',
    title: 'Saltwater Cartel bring the Garden Bar to life',
    date: '2026-11-28',
    excerpt:
      'Our main band of the week took over the Garden Bar on Saturday night, capping four nights of live, local music.',
    cover: 'band-red-room',
    body: [
      'Four nights, five acts and not a cover charge in sight. Todd Keightley opened the week in the Pool Room on Thursday, Jake Higgins and White Light Karaoke split Friday between the Pool Room and the Garden Bar, and Catfish wound things down on Sunday afternoon.',
      'Saturday belonged to Saltwater Cartel. They were our main band of the week, and the Garden Bar was full from the first song at 7:30pm.',
      'Thanks to everyone who came down. Cold drinks, live music, great company: see you this week.',
    ],
    gallery: [
      'band-red-room',
      'crowd-red-room',
      'singer-red-close',
      'crowd-hands-band-haze',
      'guitarist-red-light',
      'cheers-mates-bar',
    ],
  },
  {
    slug: 'record-breaking-weekend',
    title: 'Thank you for a record-breaking weekend',
    date: '2026-10-25',
    excerpt:
      'Todd Keightley, Abby Skye Trio, Lazarath, Exotic Potion Cookies, Blunt, Sonic Playground and the Bundy Jam Session made it one to remember.',
    cover: 'crowd-confetti-violet',
    body: [
      'A massive shout-out from all of us at the Globe. To our performers Todd Keightley, Abby Skye Trio, Lazarath, Exotic Potion Cookies, Blunt and Sonic Playground: we can’t thank you enough.',
      'Sonic Playground had the crowd in the palm of their hand on Saturday night, and Jay and the Bundy Jam Session were awesome on Sunday afternoon.',
      'Thank you to our amazing staff and to our loyal and new patrons. A record-breaking weekend at the home of live music, raffles and good times.',
    ],
    gallery: [
      'crowd-confetti-violet',
      'crowd-violet-stage',
      'performer-magenta-ring',
      'crowd-magenta-beams',
      'dancer-pink-haze',
      'crowd-hands-stage-glow',
      'friends-at-bar',
    ],
  },
  {
    slug: 'halloween-bash',
    title: 'An epic Halloween bash with Saltwater Cartel',
    date: '2026-10-31',
    excerpt:
      'Zombie kits on: Saltwater Cartel were back at the Globe from 7:30pm for the scariest fun you can have.',
    cover: 'crowd-red-stage',
    body: [
      'Saltwater Cartel were back at the Globe on Saturday 31 October for an epic Halloween bash, and Bundy turned up in its best zombie kit.',
      'The music started at 7:30pm and the costumes only got better as the night went on. Thanks to everyone who came down for a monster night with us.',
    ],
    gallery: [
      'crowd-red-stage',
      'singer-red-glow',
      'crowd-red-room',
      'band-red-floor',
      'crowd-pink-dancefloor',
      'singer-red-haze',
    ],
  },
  {
    slug: 'four-days-of-live-music',
    title: 'Four days of live, local music',
    date: '2026-11-08',
    excerpt:
      'Mark Diveney, Abbey Skye & Batman, Mr Q Spectacular, Blunt & Buddies and Miss Lee across the Pool Room and Garden Bar.',
    cover: 'crowd-hands-band-haze',
    body: [
      'Live music is alive and kicking at the Globe. Mark Diveney opened Thursday in the Pool Room, Abbey Skye & Batman played the Garden Bar on Friday, and the Mr Q Spectacular took Saturday night.',
      'Sunday was a proper Sunday sesh: Blunt & Buddies featuring Pearl Ravens in the Garden Bar from 1pm, with Miss Lee in the Pool Room from 2pm.',
      'Support local music. Support your local. Live music lives here.',
    ],
    gallery: [
      'crowd-hands-band-haze',
      'band-blue-small-stage',
      'acoustic-guitar-close',
      'drummer-white-beams',
      'crowd-violet-silhouettes',
      'beer-fresh-pint',
    ],
  },
  {
    slug: 'blunt-and-buddies-sunday-sesh',
    title: 'Blunt & Buddies Sunday sesh with Pearl Ravens',
    date: '2026-11-08',
    excerpt:
      'Two bands and a DJ, all ages, family friendly and free to get in: a great way to end the weekend.',
    cover: 'performer-magenta-ring',
    body: [
      'Blunt & Buddies came back for their November Sunday session, and this time they brought Pearl Ravens along to share the stage.',
      'DJs kicked the tunes off at 1pm, then two bands kept the Garden Bar rocking all afternoon. All ages, family friendly and free to get in.',
    ],
    gallery: [
      'performer-magenta-ring',
      'crowd-magenta-spotlight',
      'guitarist-red-light',
      'crowd-violet-stage',
      'cheers-mates-bar',
      'garden-lights-night',
    ],
  },
  {
    slug: 'raffle-winners',
    title: 'Meat tray winners all weekend',
    date: '2026-11-22',
    excerpt:
      'Happy faces took meat trays home from our raffles, held Thursday to Sunday every week.',
    cover: 'cheers-mates-bar',
    body: [
      'Thank you to every person who came down to the Globe this week for our raffles. Check out some of the happy faces taking meat trays home.',
      'Raffles run every Thursday from 5pm, Friday from 4pm, and Saturday and Sunday from 2pm. Come down for a drink and support your local.',
    ],
    gallery: [
      'cheers-mates-bar',
      'friends-at-bar',
      'beer-tap-pour',
      'bar-pink-neon',
      'beer-pour-warm',
      'pub-open-sign',
    ],
  },
  {
    slug: 'jag-the-joker-jackpot',
    title: 'Jag the Joker jackpot keeps on growing',
    date: '2026-11-19',
    excerpt:
      'Tickets on sale from 2pm, drawn at 6pm every Thursday. Find the Joker and take home the jackpot.',
    cover: 'bar-neon-script',
    body: [
      'Feeling lucky? Our weekly Jag the Joker draw has seen the jackpot climb to $275 and beyond, and it keeps growing until someone finds the Joker.',
      'Tickets go on sale from 2pm every Thursday and the draw is at 6pm. Bring your friends, bring your lucky charm and grab a cold drink while you wait. You’ve got to be in it to win it.',
    ],
    gallery: [
      'bar-neon-script',
      'bar-neon-wall',
      'beer-fresh-pint',
      'friends-at-bar',
      'bar-pink-neon',
      'cheers-mates-bar',
    ],
  },
  {
    slug: 'bundy-jam-session',
    title: 'The Bundy Jam Session takes over',
    date: '2026-10-25',
    excerpt:
      'Bring your own voice or instrument and join in, or come along to enjoy the music. Everyone’s welcome.',
    cover: 'acoustic-guitar-outdoors',
    body: [
      'The Bundy Jam Session came to the Globe on Sunday 25 October from 1pm: electric guitars, microphones and drums, set up for an afternoon of music and fun.',
      'Musicians brought their own voices and instruments and jumped in, and plenty more came along just to enjoy the music. Everyone’s welcome at the next one.',
    ],
    gallery: [
      'acoustic-guitar-outdoors',
      'acoustic-guitar-close',
      'band-blue-small-stage',
      'drummer-white-beams',
      'garden-lights-night',
      'beer-fresh-pint',
    ],
  },
  {
    slug: 'mystic-tea-and-lazarath',
    title: 'A Saturday double header: Lazarath and Mystic Tea',
    date: '2026-09-05',
    excerpt:
      'Two great acts, one massive night. Back-to-back live music kept the Garden Bar pumping.',
    cover: 'crowd-violet-silhouettes',
    body: [
      'Four days, five artists, zero cover charge. Cowboy kicked off the weekend with smooth country rock on Thursday and Nathan Bedford brought a big night of acoustic favourites on Friday.',
      'Saturday was a double header in the Garden Bar: Lazarath from 6pm, then Mystic Tea stirring the teapot from 8:30pm. Miss Lee wound it all down on Sunday afternoon.',
    ],
    gallery: [
      'crowd-violet-silhouettes',
      'crowd-violet-stage',
      'singer-red-silhouette',
      'crowd-magenta-beams',
      'acoustic-guitar-outdoors',
      'dancer-pink-haze',
    ],
  },
  {
    slug: 'liam-haase-pool-room',
    title: 'Liam Haase lights up the Pool Room',
    date: '2026-10-29',
    excerpt:
      'An intimate Thursday night of live music in the Pool Room, celebrating Bundy’s local talent.',
    cover: 'pool-table-night',
    body: [
      'Liam Haase took the stage in the Pool Room on Thursday 29 October from 6:30pm for an intimate night celebrating Bundy’s live music.',
      'Thursday nights in the Pool Room are a great way to start the weekend early: a cold drink, a game of pool and a local artist playing a few metres away.',
    ],
    gallery: [
      'pool-table-night',
      'acoustic-guitar-close',
      'singer-red-close',
      'beer-pour-warm',
      'karaoke-microphone-neon',
      'friends-at-bar',
    ],
  },
  {
    slug: 'white-light-karaoke',
    title: 'Karaoke night in the Garden Bar',
    date: '2026-11-27',
    excerpt: 'White Light Karaoke had the Garden Bar singing along on Friday night from 7:30pm.',
    cover: 'karaoke-neon-sign',
    body: [
      'Is karaoke still going? Yes it is. White Light Karaoke set up in the Garden Bar on Friday 27 November from 7:30pm, while Jake Higgins played the Pool Room.',
      'Thanks to everyone who grabbed the microphone, and to everyone who cheered them on.',
    ],
    gallery: [
      'karaoke-neon-sign',
      'karaoke-microphone-neon',
      'crowd-pink-dancefloor',
      'bar-neon-wall',
      'singer-red-haze',
      'cheers-mates-bar',
    ],
  },
  {
    slug: 'afl-pub-break-up',
    title: 'The AFL Pub Break-Up',
    date: '2026-09-26',
    excerpt:
      'Fans gathered from 1pm for an afternoon of cheering, winners announced, food and drinks.',
    cover: 'friends-at-bar',
    body: [
      'Footy fans joined us from 1pm on Saturday 26 September for the AFL Pub Break-Up: an afternoon of cheering, winners announced and plenty of food and drinks.',
      'Thanks to everyone who came down to celebrate the season with us.',
    ],
    gallery: [
      'friends-at-bar',
      'cheers-mates-bar',
      'beer-tap-pour',
      'bar-pink-neon',
      'beer-fresh-pint',
      'pub-open-sign',
    ],
  },
  {
    slug: 'moshin-the-mangroves',
    title: 'Moshin’ the Mangroves moves up the hill',
    date: '2026-10-10',
    excerpt: 'Wet weather moved the gig up the hill to the Globe, where the bands played on.',
    cover: 'crowd-hands-stage-glow',
    body: [
      'With wet weather forecast, the organisers of Moshin’ the Mangroves moved the gig up the hill to the Globe, and the bands played on undercover.',
      'They thanked the owners of the Globe as steadfast supporters of the local community band and music scene in Bundaberg. We’re proud to be.',
    ],
    gallery: [
      'crowd-hands-stage-glow',
      'band-red-floor',
      'drummer-white-beams',
      'crowd-red-stage',
      'guitarist-red-light',
      'beer-fresh-pint',
    ],
  },
  {
    slug: 'we-are-hiring',
    title: 'We’re hiring: weekend and night shifts',
    date: '2026-11-15',
    excerpt:
      'Reliable, friendly bar staff wanted for a busy pub with live music and raffles. Immediate start available.',
    cover: 'beer-tap-pour',
    body: [
      'We’re looking for extremely reliable staff for weekend and night shifts in a busy bar. You’ll need to provide quick, friendly service, be willing to learn and work well as part of a team.',
      'The role covers taking orders, pouring and serving drinks, using the till, keeping the bar clean and stocked, and helping with raffles, live music, event set-ups and pack-downs. Immediate start available: send your résumé to theglobehotel4670@gmail.com.',
    ],
    gallery: [
      'beer-tap-pour',
      'beer-pour-warm',
      'bar-pink-neon',
      'friends-at-bar',
      'pub-open-sign',
      'garden-lights-night',
    ],
  },
];

/** Newest first, the order every listing uses. */
export const postsByDate = [...socialPosts].sort((a, b) => b.date.localeCompare(a.date));

export const formatPostDate = (iso: string): string =>
  new Intl.DateTimeFormat('en-AU', { day: 'numeric', month: 'long', year: 'numeric' }).format(
    new Date(`${iso}T00:00:00`),
  );
