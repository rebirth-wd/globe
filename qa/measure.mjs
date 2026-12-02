// Shared page preparation for the gates: load the built page, let fonts and lazy images settle
// and return to the top so geometry and screenshots are deterministic.
export async function preparePage(page, url) {
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.evaluate(async () => {
    await document.fonts.ready;
    const step = window.innerHeight / 2;
    for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((resolve) => setTimeout(resolve, 40));
    }
    window.scrollTo(0, 0);
    // Lazy images inside hidden content (e.g. posts held back for "Load more") never load, so
    // each wait settles on load, error or a short timeout rather than hanging the gate.
    await Promise.all(
      [...document.images]
        .filter((image) => !image.complete)
        .map(
          (image) =>
            new Promise((resolve) => {
              image.addEventListener('load', resolve, { once: true });
              image.addEventListener('error', resolve, { once: true });
              setTimeout(resolve, 3000);
            }),
        ),
    );
  });
  await page.waitForLoadState('networkidle');
}

export async function sectionGeometry(page) {
  return page.evaluate(() =>
    Object.fromEntries(
      [...document.querySelectorAll('[data-section]')].map((element) => {
        const box = element.getBoundingClientRect();
        return [
          element.getAttribute('data-section'),
          {
            y: Math.round(box.top + window.scrollY),
            h: Math.round(box.height),
            x: Math.round(box.left),
            w: Math.round(box.width),
          },
        ];
      }),
    ),
  );
}

export async function animatingElements(page) {
  return page.evaluate(() =>
    Object.fromEntries(
      [...document.querySelectorAll('[data-section]')].map((section) => [
        section.getAttribute('data-section'),
        section.querySelectorAll('[data-reveal], [data-animation]').length,
      ]),
    ),
  );
}
