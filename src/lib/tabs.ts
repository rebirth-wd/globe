import { ScrollTrigger } from '@lib/motion';

/**
 * Tabs that filter one panel: each item in the panel lists the tab ids it belongs to in
 * data-tab-item, and a tab with data-tab-all shows every item. Roving tabindex with arrow keys,
 * Home and End; a tab is selected as soon as it receives focus.
 */
export function initTabs(signal: AbortSignal): void {
  document.querySelectorAll<HTMLElement>('[data-tabs]').forEach((tabs) => {
    const buttons = [...tabs.querySelectorAll<HTMLButtonElement>('[role="tab"]')];
    const panel = tabs.querySelector<HTMLElement>('[role="tabpanel"]');
    if (!panel || buttons.length === 0) return;

    const select = (selected: HTMLButtonElement, focus: boolean): void => {
      buttons.forEach((button) => {
        const active = button === selected;
        button.setAttribute('aria-selected', String(active));
        button.tabIndex = active ? 0 : -1;
      });
      panel.setAttribute('aria-labelledby', selected.id);
      const showAll = selected.hasAttribute('data-tab-all');
      const id = selected.dataset.tab ?? '';
      panel.querySelectorAll<HTMLElement>('[data-tab-item]').forEach((item) => {
        const groups = (item.dataset.tabItem ?? '').split(' ');
        item.hidden = !showAll && !groups.includes(id);
      });
      if (focus) selected.focus();
      ScrollTrigger.refresh();
    };

    buttons.forEach((button, index) => {
      button.addEventListener('click', () => select(button, false), { signal });
      button.addEventListener(
        'keydown',
        (event) => {
          const last = buttons.length - 1;
          const targets: Record<string, number> = {
            ArrowRight: index === last ? 0 : index + 1,
            ArrowLeft: index === 0 ? last : index - 1,
            Home: 0,
            End: last,
          };
          const target = targets[event.key];
          const next = target === undefined ? undefined : buttons[target];
          if (!next) return;
          event.preventDefault();
          select(next, true);
        },
        { signal },
      );
    });

    const initial = buttons.find((button) => button.getAttribute('aria-selected') === 'true');
    if (initial && !initial.hasAttribute('data-tab-all')) select(initial, false);
  });
}
