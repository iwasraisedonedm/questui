import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const dist = fileURLToPath(new URL('../apps/docs/dist/', import.meta.url));

function countHtml(directory) {
  return readdirSync(directory).reduce((total, name) => {
    const path = join(directory, name);
    const stats = statSync(path);
    return total + (stats.isDirectory() ? countHtml(path) : name.endsWith('.html') ? 1 : 0);
  }, 0);
}

const htmlPageCount = countHtml(dist);
assert.ok(htmlPageCount <= 100, `Expected at most 100 active HTML pages; found ${htmlPageCount}.`);

const catalog = readFileSync(join(dist, 'catalog/index.html'), 'utf8');
for (const route of ['/components/browse/', '/widgets/monochrome-atlas/', '/pixel-ui/']) {
  assert.ok(catalog.includes(`href="${route}"`), `Current catalog is missing ${route}.`);
}
assert.ok(!catalog.includes('/bubble-tea/'), 'The retired Bubble Tea collection must stay out of the catalog.');

for (const path of [
  'bubble-tea',
  'pages',
  'flagships',
  'illustrations',
  'instruments',
  'reference-patterns',
  'reference-variants',
  'starters',
  'terminal-patterns',
  'delivery-workbench',
  'operations',
  'r',
  'code',
  'component-catalog.json',
  'ui-catalog.json',
  'page-catalog.json',
  'starter-catalog.json',
  'reference-patterns.json',
  'reference-variants.json',
]) {
  assert.ok(!existsSync(join(dist, path)), `Retired manifest or catalog output still exists: ${path}.`);
}

const llms = readFileSync(join(dist, 'llms.txt'), 'utf8');
assert.ok(llms.split('\n').length <= 20, 'The generated docs index should stay compact.');
assert.doesNotMatch(llms, /\/r\/|catalog\.json|\.json\)/i, 'The docs index must not advertise removed manifests.');

console.log(`Verified compact catalog and ${htmlPageCount} HTML pages; registry manifests are absent.`);
