import { fadeLayer, gsap, timing, userDuration } from '@lib/motion';
import { maxWidth, minWidth } from '@lib/breakpoints';

const focusableSelector = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Full-screen menu below md. While open it locks page scroll, keeps focus inside the header (the
 * toggle, the bar and the menu) and closes on Escape or when the window grows past md.
 */
export function initMobileMenu(signal: AbortSignal): void {
  const header = document.querySelector<HTMLElement>('[data-site-header]');
  const toggle = header?.querySelector<HTMLButtonElement>('[data-mobile-menu-toggle]');
  const panel = document.getElementById(toggle?.getAttribute('aria-controls') ?? '');
  if (!header || !toggle || !panel) return;

  const [topBar, bottomBar] = toggle.querySelectorAll<HTMLElement>('[data-mobile-menu-bar]');
  const root = document.documentElement;
  let open = false;

  // The home nav is taller than the fixed subpage header was, so keep the panel content clear of
  // whichever header is actually rendering.
  const syncOffset = (): void => {
    panel.style.paddingBlockStart = `${header.offsetHeight}px`;
  };
  syncOffset();
  window.addEventListener('resize', syncOffset, { signal });

  // The closed bars sit one bar-height-and-a-bit above and below the centre line.
  const closedOffset = 200;
  gsap.set([topBar, bottomBar], {
    y: 0,
    yPercent: (index: number) => (index ? 1 : -1) * closedOffset,
  });

  const setOpen = (next: boolean): void => {
    open = next;
    toggle.setAttribute('aria-expanded', String(next));
    toggle.setAttribute(
      'aria-label',
      (next ? toggle.dataset.labelClose : toggle.dataset.labelOpen) ?? '',
    );
    header.dataset.menuOpen = String(next);
    root.style.overflow = next ? 'hidden' : '';
    fadeLayer(panel, next);
    gsap.to([topBar, bottomBar], {
      yPercent: (index: number) => (next ? 0 : (index ? 1 : -1) * closedOffset),
      rotate: (index: number) => (next ? (index ? -45 : 45) : 0),
      duration: userDuration(timing.overlay.duration),
      ease: 'overlay',
    });
  };

  const focusables = (): HTMLElement[] =>
    [...header.querySelectorAll<HTMLElement>(focusableSelector)].filter(
      (element) => !element.hasAttribute('data-skip-link') && element.getClientRects().length > 0,
    );

  toggle.addEventListener('click', () => setOpen(!open), { signal });

  panel.addEventListener(
    'click',
    (event) => {
      if (event.target instanceof Element && event.target.closest('a')) setOpen(false);
    },
    { signal },
  );

  document.addEventListener(
    'keydown',
    (event) => {
      if (!open) return;
      if (event.key === 'Escape') {
        event.preventDefault();
        setOpen(false);
        toggle.focus();
        return;
      }
      if (event.key !== 'Tab') return;
      const items = focusables();
      const first = items[0];
      const last = items[items.length - 1];
      if (!first || !last) return;
      const active = document.activeElement;
      if (event.shiftKey && (active === first || !header.contains(active))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (active === last || !header.contains(active))) {
        event.preventDefault();
        first.focus();
      }
    },
    { signal },
  );

  // The wheel owns navigation below sm; the hamburger only exists from sm to md.
  const menuRange = window.matchMedia(`${minWidth('sm')} and ${maxWidth('md')}`);
  menuRange.addEventListener(
    'change',
    (event) => {
      if (!event.matches && open) setOpen(false);
    },
    { signal },
  );

  signal.addEventListener(
    'abort',
    () => {
      if (open) root.style.overflow = '';
    },
    { once: true },
  );
}
