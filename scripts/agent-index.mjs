import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const sourceRoot = join(root, 'src');
const outputDir = join(root, '.agent');
const sourceFile = /\.(astro|tsx?|jsx?|css|mdx?)$/;

function walk(directory) {
  return readdirSync(directory, { withFileTypes: true })
    .sort((a, b) => a.name.localeCompare(b.name))
    .flatMap((entry) => {
      const path = join(directory, entry.name);
      return entry.isDirectory() ? walk(path) : [path];
    });
}

const files = walk(sourceRoot).filter((file) => sourceFile.test(file));
const entries = files.map((file) => {
  const path = relative(root, file).split(sep).join('/');

  if (!file.endsWith('.astro')) return `- ${path}`;

  const source = readFileSync(file, 'utf8');
  const props = source
    .match(/^interface\s+Props\s*\{([\s\S]*?)^\}/m)?.[1]
    ?.replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/^\s*\/\/.*$/gm, '')
    .replace(/\s+/g, ' ')
    .trim();

  return `- ${path}${props ? `  Props: { ${props} }` : ''}`;
});

const output = [
  '# Codebase Index',
  '',
  `Generated ${new Date().toISOString().slice(0, 10)} by \`npm run index\`. Do not hand-edit.`,
  '',
  ...entries,
  '',
].join('\n');

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'index.md'), output);
console.log(`Wrote ${files.length} entries to .agent/index.md`);
