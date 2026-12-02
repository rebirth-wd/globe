// Disclosure menus: a button that shows a list of links. Closes on Escape, a click outside, or
// when focus leaves, so keyboard users never get stuck behind an open menu.
export function initDropdowns(signal: AbortSignal): void {
  document.querySelectorAll<HTMLElement>('[data-dropdown]').forEach((dropdown) => {
    const toggle = dropdown.querySelector<HTMLButtonElement>('[data-dropdown-toggle]');
    const menu = dropdown.querySelector<HTMLElement>('[data-dropdown-menu]');
    if (!toggle || !menu) return;

    const isOpen = (): boolean => toggle.getAttribute('aria-expanded') === 'true';
    const setOpen = (open: boolean): void => {
      toggle.setAttribute('aria-expanded', String(open));
      menu.hidden = !open;
    };
    const firstLink = (): HTMLAnchorElement | null => menu.querySelector('a');

    toggle.addEventListener('click', () => setOpen(!isOpen()), { signal });

    toggle.addEventListener(
      'keydown',
      (event) => {
        if (event.key !== 'ArrowDown') return;
        event.preventDefault();
        setOpen(true);
        firstLink()?.focus();
      },
      { signal },
    );

    dropdown.addEventListener(
      'keydown',
      (event) => {
        if (event.key !== 'Escape' || !isOpen()) return;
        event.preventDefault();
        setOpen(false);
        toggle.focus();
      },
      { signal },
    );

    dropdown.addEventListener(
      'focusout',
      (event) => {
        const next = event.relatedTarget;
        if (isOpen() && !(next instanceof Node && dropdown.contains(next))) setOpen(false);
      },
      { signal },
    );

    document.addEventListener(
      'pointerdown',
      (event) => {
        if (isOpen() && !(event.target instanceof Node && dropdown.contains(event.target))) {
          setOpen(false);
        }
      },
      { signal },
    );
  });
}
