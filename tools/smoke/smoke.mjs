import { chromium } from 'playwright';
import { routes, baseUrl } from '../../qa/routes.mjs';
import { startServer } from '../../qa/server.mjs';

// Every route: 200, no console errors, one h1, title, description, canonical, and no
// horizontal overflow from 320 to 1680px.
const overflowWidths = [320, 390, 480, 768, 992, 1280, 1440, 1680];
const server = await startServer();
const browser = await chromium.launch();
const failures = [];

for (const route of routes) {
  const page = await browser.newPage({ viewport: { width: 1280, height: 1000 } });
  const errors = [];
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  page.on('pageerror', (error) => errors.push(error.message));
  const response = await page.goto(baseUrl + route.path, { waitUntil: 'networkidle' });
  const check = (ok, message) => {
    if (!ok) failures.push(`${route.path}: ${message}`);
  };
  check(response?.status() === 200, `status ${response?.status()}`);
  const meta = await page.evaluate(() => ({
    h1: document.querySelectorAll('h1').length,
    title: document.title.trim(),
    description: document.querySelector('meta[name="description"]')?.getAttribute('content') ?? '',
    canonical: document.querySelector('link[rel="canonical"]')?.getAttribute('href') ?? '',
  }));
  check(meta.h1 === 1, `${meta.h1} h1 elements`);
  check(meta.title.length > 0, 'missing title');
  check(meta.description.length > 0, 'missing description');
  check(meta.canonical.startsWith('http'), 'missing canonical');
  for (const width of overflowWidths) {
    await page.setViewportSize({ width, height: 1000 });
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    check(overflow <= 0, `horizontal overflow of ${overflow}px at ${width}px`);
  }
  check(errors.length === 0, `console errors: ${errors.join(' | ')}`);
  await page.close();
  console.log(
    `${failures.some((f) => f.startsWith(route.path + ':')) ? 'FAIL' : 'ok  '} ${route.path}`,
  );
}

await browser.close();
server.close();
if (failures.length) {
  console.error(failures.join('\n'));
  process.exit(1);
}
console.log(`Smoke test passed for ${routes.length} routes.`);
