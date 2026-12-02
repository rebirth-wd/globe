import type { ImageMetadata } from 'astro';
import cover from '@assets/images/cover.png';
import crowdHandsStageGlow from '@assets/images/photos/crowd-hands-stage-glow.jpg';
import crowdRedStage from '@assets/images/photos/crowd-red-stage.jpg';
import drummerWhiteBeams from '@assets/images/photos/drummer-white-beams.jpg';
import crowdConfettiViolet from '@assets/images/photos/crowd-confetti-violet.jpg';
import bandBlueSmallStage from '@assets/images/photos/band-blue-small-stage.jpg';
import crowdHandsBandHaze from '@assets/images/photos/crowd-hands-band-haze.jpg';
import crowdMagentaSpotlight from '@assets/images/photos/crowd-magenta-spotlight.jpg';
import dancerPinkHaze from '@assets/images/photos/dancer-pink-haze.jpg';
import performerMagentaRing from '@assets/images/photos/performer-magenta-ring.jpg';
import crowdRedRoom from '@assets/images/photos/crowd-red-room.jpg';
import crowdPinkDancefloor from '@assets/images/photos/crowd-pink-dancefloor.jpg';
import crowdVioletSilhouettes from '@assets/images/photos/crowd-violet-silhouettes.jpg';
import crowdMagentaBeams from '@assets/images/photos/crowd-magenta-beams.jpg';
import crowdVioletStage from '@assets/images/photos/crowd-violet-stage.jpg';
import singerRedSilhouette from '@assets/images/photos/singer-red-silhouette.jpg';
import singerRedClose from '@assets/images/photos/singer-red-close.jpg';
import bandRedRoom from '@assets/images/photos/band-red-room.jpg';
import bandRedFloor from '@assets/images/photos/band-red-floor.jpg';
import guitaristRedLight from '@assets/images/photos/guitarist-red-light.jpg';
import singerRedGlow from '@assets/images/photos/singer-red-glow.jpg';
import singerRedHaze from '@assets/images/photos/singer-red-haze.jpg';
import barPinkNeon from '@assets/images/photos/bar-pink-neon.jpg';
import barNeonWall from '@assets/images/photos/bar-neon-wall.jpg';
import pubOpenSign from '@assets/images/photos/pub-open-sign.jpg';
import barNeonScript from '@assets/images/photos/bar-neon-script.jpg';
import beerTapPour from '@assets/images/photos/beer-tap-pour.jpg';
import beerPourWarm from '@assets/images/photos/beer-pour-warm.jpg';
import beerFreshPint from '@assets/images/photos/beer-fresh-pint.jpg';
import poolTableNight from '@assets/images/photos/pool-table-night.jpg';
import acousticGuitarClose from '@assets/images/photos/acoustic-guitar-close.jpg';
import acousticGuitarOutdoors from '@assets/images/photos/acoustic-guitar-outdoors.jpg';
import karaokeNeonSign from '@assets/images/photos/karaoke-neon-sign.jpg';
import karaokeMicrophoneNeon from '@assets/images/photos/karaoke-microphone-neon.jpg';
import gardenLightsNight from '@assets/images/photos/garden-lights-night.jpg';
import cheersMatesBar from '@assets/images/photos/cheers-mates-bar.jpg';
import friendsAtBar from '@assets/images/photos/friends-at-bar.jpg';

export interface Photo {
  src: ImageMetadata;
  alt: string;
}

// Every image on the site, keyed by a content name. Unsplash photos are credited in
// docs/CREDITS.md; the cover is the venue's own photo of its garden bar.
export const photos = {
  cover: {
    src: cover,
    alt: "The Globe's garden bar at night under blue fairy lights, with the pool table and stage",
  },
  'crowd-hands-stage-glow': {
    src: crowdHandsStageGlow,
    alt: 'A crowd with raised hands facing a brightly lit stage',
  },
  'crowd-red-stage': {
    src: crowdRedStage,
    alt: 'A packed crowd in front of a stage washed in red and pink light',
  },
  'drummer-white-beams': {
    src: drummerWhiteBeams,
    alt: 'A drummer playing under white stage beams',
  },
  'crowd-confetti-violet': {
    src: crowdConfettiViolet,
    alt: 'Confetti falling over a cheering crowd in violet light',
  },
  'band-blue-small-stage': {
    src: bandBlueSmallStage,
    alt: 'A band playing guitars on a small stage in blue light',
  },
  'crowd-hands-band-haze': {
    src: crowdHandsBandHaze,
    alt: 'Fans with hands in the air in front of a band in stage haze',
  },
  'crowd-magenta-spotlight': {
    src: crowdMagentaSpotlight,
    alt: 'A couple in the crowd lit by a magenta spotlight',
  },
  'dancer-pink-haze': {
    src: dancerPinkHaze,
    alt: 'A woman dancing in pink haze in front of a crowd',
  },
  'performer-magenta-ring': {
    src: performerMagentaRing,
    alt: 'A performer standing in a ring of magenta light on stage',
  },
  'crowd-red-room': { src: crowdRedRoom, alt: 'A crowd partying in a room lit red' },
  'crowd-pink-dancefloor': { src: crowdPinkDancefloor, alt: 'A busy dance floor glowing pink' },
  'crowd-violet-silhouettes': {
    src: crowdVioletSilhouettes,
    alt: 'Silhouettes of a crowd against violet stage light',
  },
  'crowd-magenta-beams': {
    src: crowdMagentaBeams,
    alt: 'Musicians on stage under magenta light beams',
  },
  'crowd-violet-stage': {
    src: crowdVioletStage,
    alt: 'A crowd gathered in front of a violet-lit stage',
  },
  'singer-red-silhouette': {
    src: singerRedSilhouette,
    alt: 'A singer silhouetted against red light at a microphone',
  },
  'singer-red-close': { src: singerRedClose, alt: 'A singer gripping a microphone in red light' },
  'band-red-room': { src: bandRedRoom, alt: 'A band playing on a stage bathed in red light' },
  'band-red-floor': { src: bandRedFloor, alt: 'A band performing to a small crowd in red light' },
  'guitarist-red-light': {
    src: guitaristRedLight,
    alt: 'A guitarist playing an electric guitar in intense red light',
  },
  'singer-red-glow': { src: singerRedGlow, alt: 'A singer at a microphone in front of a red glow' },
  'singer-red-haze': {
    src: singerRedHaze,
    alt: 'A singer bent over a microphone in red and white haze',
  },
  'bar-pink-neon': { src: barPinkNeon, alt: 'Friends at a bar table under pink neon' },
  'bar-neon-wall': { src: barNeonWall, alt: 'A bar wall covered in neon signs' },
  'pub-open-sign': { src: pubOpenSign, alt: 'A lit pub sign on a stone wall at night' },
  'bar-neon-script': { src: barNeonScript, alt: 'A neon sign glowing in a dark bar' },
  'beer-tap-pour': { src: beerTapPour, alt: 'A beer being poured from a tap' },
  'beer-pour-warm': { src: beerPourWarm, alt: 'A frothy beer poured from a tap in warm light' },
  'beer-fresh-pint': { src: beerFreshPint, alt: 'A hand holding a freshly poured pint' },
  'pool-table-night': {
    src: poolTableNight,
    alt: 'A player lining up a shot on a pool table under bright lights',
  },
  'acoustic-guitar-close': {
    src: acousticGuitarClose,
    alt: 'Close-up of hands playing an acoustic guitar',
  },
  'acoustic-guitar-outdoors': {
    src: acousticGuitarOutdoors,
    alt: 'A musician playing acoustic guitar outdoors',
  },
  'karaoke-neon-sign': { src: karaokeNeonSign, alt: 'A neon karaoke sign glowing red and blue' },
  'karaoke-microphone-neon': {
    src: karaokeMicrophoneNeon,
    alt: 'A microphone on stage framed by neon lights',
  },
  'garden-lights-night': {
    src: gardenLightsNight,
    alt: 'An outdoor garden bar with tables under lights at night',
  },
  'cheers-mates-bar': { src: cheersMatesBar, alt: 'Mates raising their glasses at the bar' },
  'friends-at-bar': { src: friendsAtBar, alt: 'Friends sharing drinks at a bar' },
} as const satisfies Record<string, Photo>;

export type PhotoName = keyof typeof photos;
