import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin, SplitText);

/* Eases registered by role so components never name a raw curve. */
gsap.registerEase('reveal', gsap.parseEase('power4.out'));
gsap.registerEase('characters', gsap.parseEase('power3.out'));
gsap.registerEase('overlay', gsap.parseEase('power1.inOut'));

/** Timings measured from the reference's production bundle. */
export const timing = {
  reveal: { duration: 0.85, stagger: 0.05, start: 'top 95%' },
  characters: { duration: 0.5, stagger: 0.02, offsetY: '25%', start: 'top bottom' },
  overlay: { duration: 0.375 },
  scrollTo: { duration: 0.75, offset: 55 },
  carousel: { autoplay: 6000, settle: 0.6, tickerPixelsPerFrame: 0.5 },
  graphic: { loop: 14 },
} as const;

export const motionQuery = '(prefers-reduced-motion: no-preference)';
export const reducedMotionQuery = '(prefers-reduced-motion: reduce)';

export const prefersReducedMotion = (): boolean => window.matchMedia(reducedMotionQuery).matches;

type MediaSetup<T extends string> = (
  conditions: Record<T, boolean>,
  context: gsap.Context,
) => (() => void) | undefined;

/**
 * Runs setup inside a gsap.matchMedia context for the given named queries. Everything the setup
 * creates (tweens, ScrollTriggers, SplitText) is reverted when a query stops matching or the page
 * signal aborts.
 */
export function media<T extends string>(
  queries: Record<T, string>,
  setup: MediaSetup<T>,
  signal: AbortSignal,
  scope?: Element,
): gsap.MatchMedia {
  const mm = gsap.matchMedia(scope);
  mm.add(queries, (context) => setup(context.conditions as Record<T, boolean>, context));
  signal.addEventListener('abort', () => mm.revert(), { once: true });
  return mm;
}

/** Runs setup only when the visitor has not asked for reduced motion. */
export function motion(
  setup: (context: gsap.Context) => (() => void) | undefined,
  signal: AbortSignal,
  scope?: Element,
): gsap.MatchMedia {
  return media(
    { motion: motionQuery },
    (conditions, context) => {
      if (conditions.motion) return setup(context);
      return undefined;
    },
    signal,
    scope,
  );
}

/** Plays an animation only while its element is on screen, so loops cost nothing off screen. */
export function playWhileInView(
  element: Element,
  animation: gsap.core.Animation,
  signal: AbortSignal,
): void {
  animation.pause();
  const observer = new IntersectionObserver(([entry]) => {
    if (entry?.isIntersecting) animation.play();
    else animation.pause();
  });
  observer.observe(element);
  signal.addEventListener('abort', () => observer.disconnect(), { once: true });
}

/** Fades elements in as they scroll into view, batched like the reference. */
export function reveal(elements: Element[], signal: AbortSignal): void {
  if (elements.length === 0) return;
  motion(() => {
    gsap.set(elements, { autoAlpha: 0 });
    ScrollTrigger.batch(elements, {
      start: timing.reveal.start,
      onEnter: (batch) =>
        gsap.to(batch, {
          autoAlpha: 1,
          duration: timing.reveal.duration,
          stagger: timing.reveal.stagger,
          ease: 'reveal',
        }),
    });
    return undefined;
  }, signal);
}

/** Splits a heading into characters that rise in one after another. */
export function revealCharacters(element: HTMLElement, signal: AbortSignal): void {
  motion(() => {
    const split = SplitText.create(element, { type: 'chars', aria: 'auto' });
    gsap.set(element, { autoAlpha: 1 });
    gsap.from(split.chars, {
      autoAlpha: 0,
      y: timing.characters.offsetY,
      duration: timing.characters.duration,
      stagger: timing.characters.stagger,
      ease: 'characters',
      scrollTrigger: { trigger: element, start: timing.characters.start },
    });
    return () => split.revert();
  }, signal);
}

/** Smooth-scrolls to an in-page anchor, leaving room for the fixed header. */
export function scrollToTarget(target: string): void {
  gsap.to(window, {
    duration: prefersReducedMotion() ? 0 : timing.scrollTo.duration,
    scrollTo: { y: target, offsetY: timing.scrollTo.offset, autoKill: true },
  });
}

/**
 * Page lifecycle: setup receives a signal that aborts when the page is hidden for good, so every
 * listener, observer, Draggable and ScrollTrigger is disposed with it.
 */
export function onPage(setup: (signal: AbortSignal) => void): void {
  const start = (): void => {
    const controller = new AbortController();
    setup(controller.signal);
    window.addEventListener(
      'pagehide',
      (event) => {
        if (!event.persisted) controller.abort();
      },
      { once: true },
    );
  };
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start, { once: true });
  } else {
    start();
  }
}

export { gsap, ScrollTrigger };
