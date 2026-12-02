// Runs in GitHub Actions only: the Unsplash key lives in the repository secrets.
// "search" saves small previews plus metadata for review; "fetch" downloads the chosen photos
// at full size and records the API download event, as the Unsplash API guidelines require.
import { mkdir, readFile, writeFile, rm } from 'node:fs/promises';
import { existsSync } from 'node:fs';

const key =
  process.env.UNSPLASH_ACCESS_KEY || process.env.UNSPLASH_API_KEY || process.env.UNSPLASH_KEY;
if (!key) throw new Error('No Unsplash access key found in the environment');

const api = async (url) => {
  const res = await fetch(url, { headers: { Authorization: `Client-ID ${key}`, 'Accept-Version': 'v1' } });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return res.json();
};
const save = async (url, path) => {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  await writeFile(path, Buffer.from(await res.arrayBuffer()));
};

const mode = process.argv[2];
const root = 'tools/images';

if (mode === 'search') {
  const queries = JSON.parse(await readFile(`${root}/queries.json`, 'utf8'));
  const results = {};
  await mkdir(`${root}/candidates`, { recursive: true });
  for (const { slug, query, count } of queries) {
    const url = `https://api.unsplash.com/search/photos?query=${encodeURIComponent(query)}&per_page=${count}&orientation=landscape&content_filter=high`;
    const data = await api(url);
    results[slug] = data.results.map((p) => ({
      id: p.id,
      alt: p.alt_description,
      color: p.color,
      width: p.width,
      height: p.height,
      raw: p.urls.raw,
      downloadLocation: p.links.download_location,
      page: p.links.html,
      photographer: p.user.name,
      profile: p.user.links.html,
    }));
    for (const p of results[slug]) {
      await save(`${p.raw}&w=360&q=60&fm=jpg`, `${root}/candidates/${slug}--${p.id}.jpg`);
    }
  }
  await writeFile(`${root}/candidates.json`, JSON.stringify(results, null, 2) + '\n');
}

if (mode === 'fetch') {
  const chosen = JSON.parse(await readFile(`${root}/chosen.json`, 'utf8'));
  const outDir = 'src/assets/images/photos';
  await mkdir(outDir, { recursive: true });
  const credits = [];
  for (const p of chosen) {
    const file = `${outDir}/${p.name}.jpg`;
    if (!existsSync(file)) {
      await api(p.downloadLocation);
      await save(`${p.raw}&w=2400&q=78&fm=jpg`, file);
    }
    credits.push({ name: p.name, id: p.id, photographer: p.photographer, profile: p.profile, page: p.page });
  }
  await writeFile(`${root}/credits.json`, JSON.stringify(credits, null, 2) + '\n');
  await rm(`${root}/candidates`, { recursive: true, force: true });
}
