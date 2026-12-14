import { readFileSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { catalogCategories } from '../apps/docs/src/lib/catalog-categories.mjs';
const root = fileURLToPath(new URL('../', import.meta.url));
const read = (p) => readFileSync(resolve(root, p), 'utf8');
const idx = [
  ...read('packages/ui/src/index.ts').matchAll(
    /export\s*\{\s*default\s+as\s+(\w+)\s*\}\s*from\s*'\.\/components\/([^']+)'/g,
  ),
].map((m) => ({ name: m[1], path: 'packages/ui/src/components/' + m[2] }));
const componentIndex = [
  ...read('apps/docs/src/lib/component-index.ts').matchAll(/\{ name: '([^']+)', exportName: '(\w+)' \}/g),
].map((m) => ({ slug: m[1], name: m[2] }));
const readme = [
  ...read('packages/ui/README.md')
    .split('## Components')[1]
    .split('## Themes')[0]
    .matchAll(/\x60(\w+)\x60/g),
].map((m) => m[1]);
const api = [...read('docs/components/API.md').matchAll(/^\| \x60(\w+)\x60 \|/gm)].map((m) => m[1]);
const sources = readdirSync(resolve(root, 'packages/ui/src/components'))
  .filter((p) => p.endsWith('.astro'))
  .map((p) => 'packages/ui/src/components/' + p);
const errors = [];
function equal(label, actual, expected) {
  if (
    actual.length !== expected.length ||
    new Set(actual).size !== actual.length ||
    JSON.stringify([...actual].sort()) !== JSON.stringify([...expected].sort())
  )
    errors.push(label + ' parity mismatch');
}
const names = idx.map((c) => c.name),
  slugs = componentIndex.map((c) => c.slug);
if (
  !names.length ||
  new Set(names).size !== names.length ||
  new Set(slugs).size !== slugs.length ||
  componentIndex.length !== names.length
)
  errors.push('Invalid component inventory');
equal(
  'source',
  sources,
  idx.map((c) => c.path),
);
for (const c of idx)
  if (c.path !== 'packages/ui/src/components/' + c.name + '.astro') errors.push('Export path mismatch ' + c.name);
equal(
  'preview index',
  componentIndex.map((c) => c.name),
  names,
);
equal('README', readme, names);
equal('API', [...new Set(api)], names);
const previewPairs = [];
for (const category of catalogCategories) {
  for (const preview of category.previews) {
    const previewPath = 'apps/docs/src/components/previews/' + preview + '.astro';
    for (const m of read(previewPath).matchAll(/<ComponentPreview\s+name="([^"]+)"\s+slug="([^"]+)"/g))
      previewPairs.push(m[1] + ':' + m[2]);
  }
}
equal(
  'source preview',
  previewPairs,
  componentIndex.map((c) => c.name + ':' + c.slug),
);
if (errors.length) {
  console.error(errors.join('\n'));
  process.exitCode = 1;
} else
  console.log(
    'Catalog inventory: ' +
      names.length +
      ' exports, source files, README, API, preview index and source previews match.',
  );
