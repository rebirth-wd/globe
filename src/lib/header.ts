import { ScrollTrigger, scoped } from '@lib/motion';

/**
 * Header scroll state. The header turns transparent while it sits over an element marked
 * data-header-overlay (until that element's bottom reaches the header), and <html> carries
 * data-scrolling-down while the visitor scrolls down. Both change colour or visibility only, so
 * they run with reduced motion too.
 */
export function initHeader(signal: AbortSignal): void {
  const header = document.querySelector<HTMLElement>('[data-site-header]');
  if (!header) return;
  const root = document.documentElement;

  scoped(() => {
    const overlay = document.querySelector<HTMLElement>('[data-header-overlay]');
    if (overlay) {
      // Progress rather than isActive: at the very top the scroll equals the start, which
      // ScrollTrigger does not count as active, yet the header is over the overlay there.
      const update = (self: ScrollTrigger): void => {
        header.dataset.overlay = String(self.progress < 1);
      };
      ScrollTrigger.create({
        trigger: overlay,
        start: 0,
        end: () => `bottom-=${header.offsetHeight} top`,
        onUpdate: update,
        onRefresh: update,
      });
    } else {
      header.dataset.overlay = 'false';
    }

    ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (self) => root.toggleAttribute('data-scrolling-down', self.direction === 1),
    });
  }, signal);

  signal.addEventListener('abort', () => root.removeAttribute('data-scrolling-down'), {
    once: true,
  });
}
