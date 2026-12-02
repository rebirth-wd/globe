import { Draggable } from 'gsap/Draggable';
import { InertiaPlugin } from 'gsap/InertiaPlugin';
import { gsap, prefersReducedMotion, timing, userDuration, whileInView } from '@lib/motion';
import { carouselLabels } from '@data/ui';

// Draggable is imported here only, so it ships only with pages that render a Carousel.
gsap.registerPlugin(Draggable, InertiaPlugin);

export interface CarouselOptions {
  /** Milliseconds between slides; true uses the reference's interval, false turns it off. */
  autoplay: number | boolean;
  align: 'left' | 'center';
  /** Loops the cells endlessly instead of stopping at the ends. */
  wrap: boolean;
  draggable: boolean;
  dots: boolean;
  /** Drifts continuously, like a ticker; implies wrap. */
  ticker: boolean;
  /** Fits the carousel's height to the selected cell. */
  adaptiveHeight: boolean;
}

export const defaultCarouselOptions: CarouselOptions = {
  autoplay: false,
  align: 'left',
  wrap: false,
  draggable: true,
  dots: false,
  ticker: false,
  adaptiveHeight: false,
};

interface Metrics {
  lefts: number[];
  widths: number[];
  targets: number[];
  viewport: number;
  gap: number;
  loop: number;
  maxScroll: number;
  widest: number;
}

const parseOptions = (value: string | undefined): CarouselOptions => {
  const parsed: unknown = JSON.parse(value ?? '{}');
  return { ...defaultCarouselOptions, ...(parsed as Partial<CarouselOptions>) };
};

function createCarousel(root: HTMLElement, options: CarouselOptions, signal: AbortSignal): void {
  const viewport = root.querySelector<HTMLElement>('[data-carousel-viewport]');
  const track = root.querySelector<HTMLElement>('[data-carousel-track]');
  if (!viewport || !track) return;
  const cells = [...track.children].filter(
    (cell): cell is HTMLElement => cell instanceof HTMLElement,
  );
  if (cells.length < 2) return;

  const reduced = prefersReducedMotion();
  const wrap = options.wrap || options.ticker;
  const ticker = options.ticker && !reduced;
  const autoplayDelay =
    reduced || options.autoplay === false
      ? 0
      : options.autoplay === true
        ? timing.carousel.autoplay
        : options.autoplay;

  const state = { position: 0 };
  const pauses = new Set<string>();
  let selected = 0;
  let metrics = measure();
  let autoplayCall: gsap.core.Tween | undefined;
  const cellSetters = cells.map((cell) => gsap.quickSetter(cell, 'x', 'px'));
  const trackSetter = gsap.quickSetter(track, 'x', 'px');

  cells.forEach((cell, index) => {
    cell.setAttribute('role', 'group');
    cell.setAttribute('aria-roledescription', carouselLabels.slideRoleDescription);
    cell.setAttribute('aria-label', carouselLabels.slide(index + 1, cells.length));
  });

  function measure(): Metrics {
    gsap.set([track, ...cells], { x: 0 });
    const lefts = cells.map((cell) => cell.offsetLeft);
    const widths = cells.map((cell) => cell.offsetWidth);
    const width = viewport?.clientWidth ?? 0;
    const gap = track ? parseFloat(getComputedStyle(track).columnGap) || 0 : 0;
    const end = (lefts.at(-1) ?? 0) + (widths.at(-1) ?? 0);
    const maxScroll = Math.max(0, end - width);
    const targets = lefts.map((left, index) => {
      const target =
        options.align === 'center' ? left + (widths[index] ?? 0) / 2 - width / 2 : left;
      return wrap ? target : gsap.utils.clamp(0, maxScroll, target);
    });
    return {
      lefts,
      widths,
      targets,
      viewport: width,
      gap,
      loop: end + gap,
      maxScroll,
      widest: Math.max(...widths),
    };
  }

  function render(): void {
    if (!wrap) {
      trackSetter(-state.position);
      return;
    }
    // Each cell is placed within one loop length starting just left of the viewport, so the
    // strip never shows a gap however far it has travelled.
    const start = -(metrics.widest + metrics.gap);
    const place = gsap.utils.wrap(start, start + metrics.loop);
    cellSetters.forEach((setX, index) => {
      const left = metrics.lefts[index] ?? 0;
      setX(place(left - state.position) - left);
    });
  }

  function targetFor(index: number, from: number, direction = 0): number {
    const target = metrics.targets[index] ?? 0;
    if (!wrap) return target;
    let nearest = target + metrics.loop * Math.round((from - target) / metrics.loop);
    if (direction > 0 && nearest <= from) nearest += metrics.loop;
    if (direction < 0 && nearest >= from) nearest -= metrics.loop;
    return nearest;
  }

  function nearestIndex(position: number): number {
    let best = 0;
    let bestDistance = Infinity;
    metrics.targets.forEach((_, index) => {
      const distance = Math.abs(targetFor(index, position) - position);
      if (distance < bestDistance) {
        bestDistance = distance;
        best = index;
      }
    });
    return best;
  }

  const dots = createDots();

  function settle(): void {
    if (ticker) return;
    // Cells out of view leave the tab order and the accessibility tree until they slide in.
    cells.forEach((cell, index) => {
      const offset = Number(gsap.getProperty(cell, 'x')) + Number(gsap.getProperty(track, 'x'));
      const left = (metrics.lefts[index] ?? 0) + offset;
      const right = left + (metrics.widths[index] ?? 0);
      cell.inert = right <= 1 || left >= metrics.viewport - 1;
    });
  }

  function updateSelection(index: number): void {
    selected = index;
    dots.forEach((dot, dotIndex) => {
      if (dotIndex === index) dot.setAttribute('aria-current', 'true');
      else dot.removeAttribute('aria-current');
    });
    if (options.adaptiveHeight && viewport) {
      gsap.to(viewport, {
        height: cells[index]?.offsetHeight ?? 'auto',
        duration: userDuration(timing.carousel.settle),
        ease: 'carousel',
      });
    }
  }

  function select(index: number, direction = 0, animate = true): void {
    const count = cells.length;
    const next = wrap ? gsap.utils.wrap(0, count, index) : gsap.utils.clamp(0, count - 1, index);
    updateSelection(next);
    gsap.killTweensOf(state);
    gsap.to(state, {
      position: targetFor(next, state.position, direction),
      duration: animate ? userDuration(timing.carousel.settle) : 0,
      ease: 'carousel',
      onUpdate: render,
      onComplete: settle,
    });
    scheduleAutoplay();
  }

  const next = (): void => {
    if (!wrap && selected === cells.length - 1) select(0, -1);
    else select(selected + 1, 1);
  };
  const previous = (): void => select(selected - 1, -1);

  function createDots(): HTMLButtonElement[] {
    const host = root.querySelector<HTMLElement>('[data-carousel-dots]');
    const template = root.querySelector<HTMLTemplateElement>('[data-carousel-dot-template]');
    if (!options.dots || !host || !template) return [];
    return cells.map((_, index) => {
      const fragment = template.content.cloneNode(true) as DocumentFragment;
      const dot = fragment.querySelector('button');
      if (!dot) throw new Error('Carousel dot template needs a button.');
      dot.setAttribute('aria-label', carouselLabels.goToSlide(index + 1, cells.length));
      dot.addEventListener('click', () => select(index), { signal });
      host.append(dot);
      return dot;
    });
  }

  function scheduleAutoplay(): void {
    autoplayCall?.kill();
    if (autoplayDelay <= 0 || pauses.size > 0) return;
    autoplayCall = gsap.delayedCall(autoplayDelay / 1000, next);
  }

  const pause = (reason: string, paused: boolean): void => {
    if (paused) pauses.add(reason);
    else pauses.delete(reason);
    scheduleAutoplay();
  };

  root.addEventListener('pointerenter', () => pause('hover', true), { signal });
  root.addEventListener('pointerleave', () => pause('hover', false), { signal });
  root.addEventListener('focusin', () => pause('focus', true), { signal });
  root.addEventListener(
    'focusout',
    (event) => {
      if (!(event.relatedTarget instanceof Node && root.contains(event.relatedTarget))) {
        pause('focus', false);
      }
    },
    { signal },
  );
  whileInView(root, (visible) => pause('offscreen', !visible), signal);

  viewport.addEventListener(
    'keydown',
    (event) => {
      if (event.key === 'ArrowRight') next();
      else if (event.key === 'ArrowLeft') previous();
      else return;
      event.preventDefault();
    },
    { signal },
  );

  let draggable: Draggable | undefined;
  if (options.draggable) {
    const proxy = document.createElement('div');
    [draggable] = Draggable.create(proxy, {
      type: 'x',
      trigger: viewport,
      inertia: !reduced,
      minimumMovement: timing.carousel.dragThreshold,
      edgeResistance: wrap ? 0 : 0.75,
      ...(wrap ? {} : { bounds: { minX: -metrics.maxScroll, maxX: 0 } }),
      snap: { x: (value: number) => -targetFor(nearestIndex(-value), -value) },
      onPress() {
        gsap.killTweensOf(state);
        pause('drag', true);
        gsap.set(proxy, { x: -state.position });
        this.update();
      },
      onDrag() {
        state.position = -this.x;
        render();
      },
      onThrowUpdate() {
        state.position = -this.x;
        render();
      },
      onRelease() {
        if (!this.isThrowing) {
          pause('drag', false);
          select(nearestIndex(state.position));
        }
      },
      onThrowComplete() {
        updateSelection(nearestIndex(state.position));
        settle();
        pause('drag', false);
      },
    });
  }

  const drift = (): void => {
    if (pauses.size > 0) return;
    state.position += timing.carousel.tickerPixelsPerFrame * gsap.ticker.deltaRatio(60);
    render();
  };
  if (ticker) gsap.ticker.add(drift);

  const resize = new ResizeObserver(() => {
    metrics = measure();
    if (!wrap) draggable?.applyBounds({ minX: -metrics.maxScroll, maxX: 0 });
    if (!ticker) state.position = targetFor(selected, state.position);
    render();
    updateSelection(selected);
    settle();
  });
  resize.observe(viewport);

  select(0, 0, false);

  signal.addEventListener(
    'abort',
    () => {
      resize.disconnect();
      gsap.ticker.remove(drift);
      autoplayCall?.kill();
      draggable?.kill();
      gsap.killTweensOf([state, viewport]);
    },
    { once: true },
  );
}

export function initCarousels(signal: AbortSignal): void {
  document.querySelectorAll<HTMLElement>('[data-carousel]').forEach((root) => {
    createCarousel(root, parseOptions(root.dataset.carousel), signal);
  });
}
