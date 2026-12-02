import { gsap, motion, playWhileInView, timing } from '@lib/motion';

// Share of the trail that is drawn at any moment while it travels along its own path.
const drawnShare = 0.7;

/**
 * The looping trail graphic: the trail's stroke travels along the path while the rings turn in
 * opposite directions. Fully drawn and still with reduced motion; paused off screen.
 */
export function initLoopTrail(signal: AbortSignal): void {
  const graphics = [...document.querySelectorAll<SVGSVGElement>('[data-loop-trail]')];
  if (graphics.length === 0) return;

  motion(() => {
    graphics.forEach((graphic) => {
      const loop = gsap.timeline({ repeat: -1 });
      graphic.querySelectorAll<SVGPathElement>('[data-loop-trail-path]').forEach((path) => {
        const length = path.getTotalLength();
        gsap.set(path, {
          strokeDasharray: `${length * drawnShare} ${length * (1 - drawnShare)}`,
        });
        loop.fromTo(
          path,
          { strokeDashoffset: 0 },
          { strokeDashoffset: -length, duration: timing.graphic.draw, ease: 'graphic' },
          0,
        );
      });
      graphic.querySelectorAll<SVGGElement>('[data-loop-trail-ring]').forEach((ring) => {
        const direction = Number(ring.dataset.loopTrailRing) || 1;
        loop.to(
          ring,
          {
            rotation: 360 * direction,
            svgOrigin: ring.dataset.origin ?? '0 0',
            duration: timing.graphic.loop,
            ease: 'graphic',
          },
          0,
        );
      });
      playWhileInView(graphic, loop, signal);
    });
    return undefined;
  }, signal);
}
