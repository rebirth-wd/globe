import { gsap, motion, timing } from '@lib/motion';

/**
 * Moves each [data-parallax] layer against the scroll, from -yPercent to +yPercent of its
 * wrapper's height while the wrapper crosses the viewport. Skipped with reduced motion.
 */
export function initParallax(signal: AbortSignal): void {
  const wrappers = [...document.querySelectorAll<HTMLElement>('[data-parallax]')];
  if (wrappers.length === 0) return;
  motion(() => {
    wrappers.forEach((wrapper) => {
      const layer = wrapper.querySelector<HTMLElement>('[data-parallax-layer]');
      if (!layer) return;
      const range = (): number => (wrapper.offsetHeight * Number(wrapper.dataset.parallax)) / 100;
      gsap.fromTo(
        layer,
        { y: () => -range() },
        {
          y: () => range(),
          ease: 'parallax',
          scrollTrigger: {
            trigger: wrapper,
            start: timing.parallax.start,
            end: timing.parallax.end,
            scrub: true,
            invalidateOnRefresh: true,
          },
        },
      );
    });
    return undefined;
  }, signal);
}
