import { toggleHeight } from '@lib/motion';

// Closed panels use hidden="until-found" so find-in-page can still reach the answers.
const closedValue = 'until-found';

export function initAccordions(signal: AbortSignal): void {
  document
    .querySelectorAll<HTMLButtonElement>('[data-accordion] [data-accordion-trigger]')
    .forEach((trigger) => {
      const panel = document.getElementById(trigger.getAttribute('aria-controls') ?? '');
      if (!panel) return;

      const setOpen = (open: boolean, animate: boolean): void => {
        trigger.setAttribute('aria-expanded', String(open));
        if (open) {
          panel.removeAttribute('hidden');
          if (animate) toggleHeight(panel, true);
          return;
        }
        if (!animate) {
          panel.setAttribute('hidden', closedValue);
          return;
        }
        toggleHeight(panel, false).eventCallback('onComplete', () => {
          panel.setAttribute('hidden', closedValue);
          panel.style.removeProperty('height');
        });
      };

      trigger.addEventListener(
        'click',
        () => setOpen(trigger.getAttribute('aria-expanded') !== 'true', true),
        { signal },
      );
      panel.addEventListener('beforematch', () => setOpen(true, false), { signal });
    });
}
