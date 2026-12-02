import { chromium } from 'playwright';
import { readFile, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { routes, widths, viewportHeight, baseUrl } from './routes.mjs';
import { startServer } from './server.mjs';
import { preparePage, animatingElements } from './measure.mjs';

// Motion regression gate: the number of animating elements in each section must match the
// accepted baseline, and with reduced motion no reveal target may stay hidden.
const update = process.argv.includes('--update');
const baselineFile = 'qa/baseline/motion.json';
const baseline = existsSync(baselineFile) ? JSON.parse(await readFile(baselineFile, 'utf8')) : {};
const current = {};
const failures = [];

const server = await startServer();
const browser = await chromium.launch();

for (const route of routes) {
  current[route.page] = {};
  for (const width of widths) {
    const context = await browser.newContext({ viewport: { width, height: viewportHeight } });
    const page = await context.newPage();
    await preparePage(page, baseUrl + route.path);
    current[route.page][width] = await animatingElements(page);
    await context.close();

    const reduced = await browser.newContext({
      viewport: { width, height: viewportHeight },
      reducedMotion: 'reduce',
    });
    const still = await reduced.newPage();
    await preparePage(still, baseUrl + route.path);
    const hidden = await still.evaluate(
      () =>
        [...document.querySelectorAll('[data-reveal]')].filter(
          (element) => getComputedStyle(element).visibility === 'hidden',
        ).length,
    );
    if (hidden > 0)
      failures.push(`${route.page} @${width}: ${hidden} elements hidden with reduced motion`);
    await reduced.close();
  }
}

await browser.close();
server.close();

if (update) {
  await writeFile(baselineFile, JSON.stringify(current, null, 2) + '\n');
  console.log('Motion baseline updated.');
  process.exit(0);
}
for (const [pageName, byWidth] of Object.entries(baseline)) {
  for (const [width, sections] of Object.entries(byWidth)) {
    for (const [section, count] of Object.entries(sections)) {
      const actual = current[pageName]?.[width]?.[section];
      if (actual !== count) {
        failures.push(
          `${pageName} @${width} ${section}: ${actual ?? 'missing'} animating (baseline ${count})`,
        );
      }
    }
  }
}
if (failures.length) {
  console.error(failures.join('\n'));
  process.exit(1);
}
console.log('Motion gate passed.');
