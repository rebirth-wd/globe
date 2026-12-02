import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin, SplitText);

/* Eases registered by role so components never name a raw curve. */
gsap.registerEase('reveal', gsap.parseEase('power4.out'));
gsap.registerEase('characters', gsap.parseEase('power3.out'));
gsap.registerEase('overlay', gsap.parseEase('power1.inOut'));
gsap.registerEase('disclosure', gsap.parseEase('power2.inOut'));
gsap.registerEase('carousel', gsap.parseEase('power3.out'));
gsap.registerEase('twinkle', gsap.parseEase('sine.inOut'));
gsap.registerEase('graphic', gsap.parseEase('none'));
gsap.registerEase('parallax', gsap.parseEase('none'));

/** Timings measured from the reference's production bundle. */
export const timing = {
  reveal: { duration: 0.85, stagger: 0.05, start: 'top 95%' },
  characters: { duration: 0.5, stagger: 0.02, offsetY: '25%', start: 'top bottom' },
  overlay: { duration: 0.375 },
  disclosure: { duration: 0.3 },
  loadMore: { duration: 0.3, stagger: 0.05 },
  scrollTo: { duration: 0.75, offset: 55 },
  carousel: { autoplay: 6000, settle: 0.6, tickerPixelsPerFrame: 0.5, dragThreshold: 3 },
  graphic: { loop: 14, draw: 9 },
  twinkle: { shortest: 0.9, longest: 2.4, dimmest: 0.3, smallest: 0.82 },
  parallax: { start: 'top bottom', end: 'bottom top' },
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

/**
 * Runs setup in a gsap context that is reverted when the page signal aborts. For scroll state
 * that must work with reduced motion too (it changes colours, not position).
 */
export function scoped(
  setup: (context: gsap.Context) => void,
  signal: AbortSignal,
  scope?: Element,
): gsap.Context {
  const context = gsap.context(setup, scope);
  signal.addEventListener('abort', () => context.revert(), { once: true });
  return context;
}

/** Reports whether an element is on screen, until the page signal aborts. */
export function whileInView(
  element: Element,
  onChange: (visible: boolean) => void,
  signal: AbortSignal,
): void {
  const observer = new IntersectionObserver(([entry]) => onChange(entry?.isIntersecting ?? false));
  observer.observe(element);
  signal.addEventListener('abort', () => observer.disconnect(), { once: true });
}

/** Plays an animation only while its element is on screen, so loops cost nothing off screen. */
export function playWhileInView(
  element: Element,
  animation: gsap.core.Animation,
  signal: AbortSignal,
): void {
  animation.pause();
  whileInView(
    element,
    (visible) => {
      if (visible) animation.play();
      else animation.pause();
    },
    signal,
  );
}

/** Duration for a user-triggered transition: instant when the visitor asked for reduced motion. */
export const userDuration = (seconds: number): number => (prefersReducedMotion() ? 0 : seconds);

/** Opens or closes a disclosure panel by animating its height between 0 and its content. */
export function toggleHeight(element: HTMLElement, open: boolean): gsap.core.Tween {
  gsap.killTweensOf(element);
  return gsap.fromTo(
    element,
    { height: open ? 0 : element.offsetHeight },
    {
      height: open ? 'auto' : 0,
      duration: userDuration(timing.disclosure.duration),
      ease: 'disclosure',
      ...(open ? { clearProps: 'height' } : {}),
    },
  );
}

/** Fades a full-screen layer in or out; visibility follows opacity so hidden layers take no focus. */
export function fadeLayer(element: HTMLElement, visible: boolean): gsap.core.Tween {
  gsap.killTweensOf(element);
  return gsap.to(element, {
    autoAlpha: visible ? 1 : 0,
    duration: userDuration(timing.overlay.duration),
    ease: 'overlay',
  });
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
    // Splitting words too keeps each word's characters in one wrapper, so lines only break between words.
    const split = SplitText.create(element, { type: 'words,chars', aria: 'auto' });
    gsap.set(element, { autoAlpha: 1 });
    gsap.from(split.chars, {
      autoAlpha: 0,
      y: timing.characters.offsetY,
      duration: timing.characters.duration,
      stagger: timing.characters.stagger,
      ease: 'characters',
      scrollTrigger: { trigger: element, start: timing.characters.start },
      // Character wrappers break the font's kerning (e.g. "y'"), so restore plain text once in place.
      onComplete: () => split.revert(),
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
