import { gsap, motion, playWhileInView, timing } from '@lib/motion';

/**
 * Festoon bulbs dim and swell at their own random pace, each cycle picking a new brightness,
 * so the string never pulses in unison. Static with reduced motion; paused off screen.
 */
export function initTwinkle(signal: AbortSignal): void {
  const strings = [...document.querySelectorAll<SVGSVGElement>('[data-twinkle]')];
  if (strings.length === 0) return;
  const { shortest, longest, dimmest, smallest } = timing.twinkle;

  motion(() => {
    strings.forEach((lights) => {
      const loop = gsap.timeline();
      lights.querySelectorAll<SVGGElement>('[data-bulb]').forEach((bulb) => {
        loop.to(
          bulb,
          {
            opacity: () => gsap.utils.random(dimmest, 1),
            scale: () => gsap.utils.random(smallest, 1),
            transformOrigin: '50% 0%',
            duration: () => gsap.utils.random(shortest, longest),
            ease: 'twinkle',
            repeat: -1,
            yoyo: true,
            repeatRefresh: true,
          },
          gsap.utils.random(0, longest),
        );
      });
      playWhileInView(lights, loop, signal);
    });
    return undefined;
  }, signal);
}
