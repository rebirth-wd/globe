import type { ImageMetadata } from 'astro';
import cover from '@assets/images/hero/cover.png';

export interface Photo {
  src: ImageMetadata;
  alt: string;
}

// Gallery photos are temporarily mapped to the cover image because the individual
// `src/assets/images/photos/*.jpg` files are not in the repo. Replace each entry with a
// real import once the assets are available.
const PHOTO_ALTS = [
  ['crowd-hands-stage-glow', 'A crowd with raised hands facing a brightly lit stage'],
  ['crowd-red-stage', 'A packed crowd in front of a stage washed in red and pink light'],
  ['drummer-white-beams', 'A drummer playing under white stage beams'],
  ['crowd-confetti-violet', 'Confetti falling over a cheering crowd in violet light'],
  ['band-blue-small-stage', 'A band playing guitars on a small stage in blue light'],
  ['crowd-hands-band-haze', 'Fans with hands in the air in front of a band in stage haze'],
  ['crowd-magenta-spotlight', 'A couple in the crowd lit by a magenta spotlight'],
  ['dancer-pink-haze', 'A woman dancing in pink haze in front of a crowd'],
  ['performer-magenta-ring', 'A performer standing in a ring of magenta light on stage'],
  ['crowd-red-room', 'A crowd partying in a room lit red'],
  ['crowd-pink-dancefloor', 'A busy dance floor glowing pink'],
  ['crowd-violet-silhouettes', 'Silhouettes of a crowd against violet stage light'],
  ['crowd-magenta-beams', 'Musicians on stage under magenta light beams'],
  ['crowd-violet-stage', 'A crowd gathered in front of a violet-lit stage'],
  ['singer-red-silhouette', 'A singer silhouetted against red light at a microphone'],
  ['singer-red-close', 'A singer gripping a microphone in red light'],
  ['band-red-room', 'A band playing on a stage bathed in red light'],
  ['band-red-floor', 'A band performing to a small crowd in red light'],
  ['guitarist-red-light', 'A guitarist playing an electric guitar in intense red light'],
  ['singer-red-glow', 'A singer at a microphone in front of a red glow'],
  ['singer-red-haze', 'A singer bent over a microphone in red and white haze'],
  ['bar-pink-neon', 'Friends at a bar table under pink neon'],
  ['bar-neon-wall', 'A bar wall covered in neon signs'],
  ['pub-open-sign', 'A lit pub sign on a stone wall at night'],
  ['bar-neon-script', 'A neon sign glowing in a dark bar'],
  ['beer-tap-pour', 'A beer being poured from a tap'],
  ['beer-pour-warm', 'A frothy beer poured from a tap in warm light'],
  ['beer-fresh-pint', 'A hand holding a freshly poured pint'],
  ['pool-table-night', 'A player lining up a shot on a pool table under bright lights'],
  ['acoustic-guitar-close', 'Close-up of hands playing an acoustic guitar'],
  ['acoustic-guitar-outdoors', 'A musician playing acoustic guitar outdoors'],
  ['karaoke-neon-sign', 'A neon karaoke sign glowing red and blue'],
  ['karaoke-microphone-neon', 'A microphone on stage framed by neon lights'],
  ['garden-lights-night', 'An outdoor garden bar with tables under lights at night'],
  ['cheers-mates-bar', 'Mates raising their glasses at the bar'],
  ['friends-at-bar', 'Friends sharing drinks at a bar'],
] as const;

const makeCoverPhoto = (alt: string): Photo => ({
  src: cover,
  alt,
});

const galleryPhotos = Object.fromEntries(
  PHOTO_ALTS.map(([name, alt]) => [name, makeCoverPhoto(alt)]),
) as Record<(typeof PHOTO_ALTS)[number][0], Photo>;

export const photos = {
  cover: {
    src: cover,
    alt: "The Globe's garden bar at night under blue fairy lights, with the pool table and stage",
  },
  ...galleryPhotos,
} as const satisfies Record<string, Photo>;

export type PhotoName = keyof typeof photos;
