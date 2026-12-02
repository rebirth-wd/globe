import { chromium } from 'playwright';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { PNG } from 'pngjs';
import pixelmatch from 'pixelmatch';
import { routes, widths, viewportHeight, baseUrl } from './routes.mjs';
import { startServer } from './server.mjs';
import { preparePage, sectionGeometry } from './measure.mjs';

// Layout regression gate. Compares section geometry (1px tolerance) and reduced-motion full-page
// screenshots (0.3% pixel limit) against the accepted baseline in qa/baseline.
// `--update` records the current build as the new baseline after a section is accepted.
// `--reference` additionally reports each section against the measured reference site.
const update = process.argv.includes('--update');
const compareReference = process.argv.includes('--reference');
const baselineDir = 'qa/baseline';
const outputDir = 'qa/output';
const geometryTolerance = 1;
const pixelLimit = 0.003;

await mkdir(baselineDir, { recursive: true });
await mkdir(outputDir, { recursive: true });
const baselineFile = `${baselineDir}/geometry.json`;
const baseline = existsSync(baselineFile) ? JSON.parse(await readFile(baselineFile, 'utf8')) : {};
const reference = JSON.parse(await readFile('qa/reference/geometry.json', 'utf8'));
const current = {};
const failures = [];
const report = [];

const server = await startServer();
const browser = await chromium.launch();

for (const route of routes) {
  current[route.page] = {};
  for (const width of widths) {
    const context = await browser.newContext({
      viewport: { width, height: viewportHeight },
      reducedMotion: 'reduce',
      deviceScaleFactor: 1,
    });
    const page = await context.newPage();
    await preparePage(page, baseUrl + route.path);
    const geometry = await sectionGeometry(page);
    current[route.page][width] = geometry;

    const shotName = `${route.page}-${width}.png`;
    const shot = PNG.sync.read(await page.screenshot({ fullPage: true }));
    if (update) {
      await writeFile(`${baselineDir}/${shotName}`, PNG.sync.write(shot));
    } else if (existsSync(`${baselineDir}/${shotName}`)) {
      const expected = PNG.sync.read(await readFile(`${baselineDir}/${shotName}`));
      if (expected.width !== shot.width || expected.height !== shot.height) {
        failures.push(
          `${route.page} @${width}: page size ${shot.width}x${shot.height}, baseline ${expected.width}x${expected.height}`,
        );
      } else {
        const diff = new PNG({ width: shot.width, height: shot.height });
        const changed = pixelmatch(expected.data, shot.data, diff.data, shot.width, shot.height, {
          threshold: 0.1,
        });
        const ratio = changed / (shot.width * shot.height);
        if (ratio > pixelLimit) {
          failures.push(`${route.page} @${width}: ${(ratio * 100).toFixed(2)}% pixels changed`);
          await writeFile(`${outputDir}/${route.page}-${width}-diff.png`, PNG.sync.write(diff));
        }
      }
    } else {
      failures.push(`${route.page} @${width}: no baseline screenshot (run with --update)`);
    }

    if (!update) {
      const expected = baseline[route.page]?.[width] ?? {};
      for (const [name, box] of Object.entries(expected)) {
        const actual = geometry[name];
        if (!actual) {
          failures.push(`${route.page} @${width}: section "${name}" missing`);
          continue;
        }
        for (const key of ['y', 'h', 'x', 'w']) {
          if (Math.abs(actual[key] - box[key]) > geometryTolerance) {
            failures.push(
              `${route.page} @${width} ${name}.${key}: ${actual[key]} (baseline ${box[key]})`,
            );
          }
        }
      }
    }

    if (compareReference) {
      const expected = reference[route.reference]?.[width] ?? {};
      for (const [name, referenceName] of Object.entries(route.sections)) {
        const box = expected[referenceName];
        if (!box) continue;
        const actual = geometry[name];
        if (!actual) {
          report.push(`${route.page} @${width} ${name}: not built`);
          continue;
        }
        const dy = actual.y - box.y;
        const dh = actual.h - box.h;
        const within = width === 1680 ? Math.abs(dh) <= 3 : true;
        report.push(
          `${route.page} @${width} ${name}: y ${actual.y} (ref ${box.y}, ${dy >= 0 ? '+' : ''}${dy}) h ${actual.h} (ref ${box.h}, ${dh >= 0 ? '+' : ''}${dh})${width === 1680 ? (within ? ' within 3px' : ' OUTSIDE 3px') : ''}`,
        );
      }
    }
    await context.close();
  }
}

await browser.close();
server.close();

if (update) {
  await writeFile(baselineFile, JSON.stringify(current, null, 2) + '\n');
  console.log('Layout baseline updated.');
}
if (compareReference) {
  await writeFile(`${outputDir}/reference-report.txt`, report.join('\n') + '\n');
  console.log(report.join('\n'));
}
if (!update && failures.length) {
  console.error(failures.join('\n'));
  process.exit(1);
}
if (!update) console.log('Layout gate passed.');
