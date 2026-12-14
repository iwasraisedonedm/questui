import { mkdirSync, readFileSync, writeFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { resolve, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';
import { catalogCategories } from '../apps/docs/src/lib/catalog-categories.mjs';
const root = fileURLToPath(new URL('../', import.meta.url));
const read = (p) => readFileSync(resolve(root, p));
const hash = (b) => createHash('sha256').update(b).digest('hex');
const componentIndex = [
  ...read('apps/docs/src/lib/component-index.ts')
    .toString()
    .matchAll(/\{ name: '([^']+)', exportName: '([^']+)' \}/g),
].map((m) => ({ slug: m[1], name: m[2] }));
if (!componentIndex.length || new Set(componentIndex.map((c) => c.slug)).size !== componentIndex.length)
  throw Error('Invalid component index');
const categoryBySlug = new Map();
for (const category of catalogCategories) {
  for (const preview of category.previews) {
    const source = read('apps/docs/src/components/previews/' + preview + '.astro').toString();
    for (const [, slug] of source.matchAll(/<ComponentPreview\s+name="[^"]+"\s+slug="([^"]+)"/g))
      categoryBySlug.set(slug, category.id);
  }
}
if (componentIndex.some(({ slug }) => !categoryBySlug.has(slug)))
  throw Error('Component is missing a preview category');
const args = process.argv.slice(2);
const url = args[0] && !args[0].startsWith('--') ? args.shift() : 'http://localhost:4321/components/browse/';
const missing = args.includes('--missing');
const requested = args.filter((a) => a !== '--missing');
if (requested.some((a) => !componentIndex.some((c) => c.slug === a))) throw Error('Unknown slug');
const output = resolve(root, 'apps/docs/public/screenshots/components');
const manifestPath = resolve(root, 'apps/docs/public/screenshots/provenance.json');
mkdirSync(output, { recursive: true });
const manifest = existsSync(manifestPath)
  ? JSON.parse(readFileSync(manifestPath, 'utf8'))
  : { version: 1, entries: {} };
function digestTree(path) {
  const dir = resolve(root, path);
  const entries = [];
  function walk(d) {
    for (const name of readdirSync(d).sort()) {
      const p = resolve(d, name);
      if (statSync(p).isDirectory()) walk(p);
      else entries.push([relative(root, p), hash(readFileSync(p))]);
    }
  }
  walk(dir);
  return hash(JSON.stringify(entries));
}
const fixtureDigest = hash(
  JSON.stringify(
    ['apps/docs/src/components/previews', 'apps/docs/src/layouts', 'apps/docs/src/styles', 'packages/ui/src'].map(
      digestTree,
    ),
  ),
);
const targets = componentIndex
  .filter((c) => !requested.length || requested.includes(c.slug))
  .filter((c) => {
    const path = resolve(output, c.slug + '.png');
    const old = manifest.entries[c.slug];
    return (
      !missing ||
      !existsSync(path) ||
      old?.fixtureDigest !== fixtureDigest ||
      old?.sourceDigest !== hash(read('packages/ui/src/components/' + c.name + '.astro')) ||
      old?.imageDigest !== hash(readFileSync(path))
    );
  });
if (!targets.length) {
  console.log('All requested captures are current.');
  process.exit(0);
}
const browser = await chromium.launch();
try {
  const context = await browser.newContext({
    viewport: { width: 1280, height: 900 },
    deviceScaleFactor: 2,
    colorScheme: 'dark',
    reducedMotion: 'reduce',
    locale: 'en-US',
    timezoneId: 'UTC',
  });
  const page = await context.newPage();
  await page.route('**/*', (route) => {
    const u = new URL(route.request().url());
    return ['http:', 'https:'].includes(u.protocol) && u.origin !== origin ? route.abort() : route.continue();
  });
  const origin = new URL(url).origin;
  let currentCategory;
  for (const c of targets) {
    const category = categoryBySlug.get(c.slug);
    if (category !== currentCategory) {
      const previewUrl = new URL(`/components/browse/${category}/`, origin).toString();
      const response = await page.goto(previewUrl, { waitUntil: 'load' });
      if (!response?.ok()) throw Error('Preview page failed: ' + previewUrl);
      await page.evaluate(async () => {
        document.documentElement.dataset.tuiTheme = 'dark';
        document.body.dataset.tuiDensity = 'standard';
        await document.fonts.ready;
      });
      await page.addStyleTag({
        content:
          '*,*::before,*::after{animation-duration:0s!important;transition-duration:0s!important;scroll-behavior:auto!important} video{animation:none!important}',
      });
      currentCategory = category;
    }
    const frame = page.locator('[data-preview-frame="' + c.slug + '"]');
    if ((await frame.count()) !== 1) throw Error('Missing or duplicate frame: ' + c.slug);
    await frame.scrollIntoViewIfNeeded();
    await frame.evaluate(async (el) => {
      for (const img of el.querySelectorAll('img')) {
        img.loading = 'eager';
        await img.decode();
        if (!img.naturalWidth) throw Error('Preview image failed: ' + img.getAttribute('src'));
      }
    });
    const box = await frame.boundingBox();
    if (!box || box.width < 1 || box.height < 1 || box.width > 1280 || box.height > 900)
      throw Error('Invalid CSS capture bounds: ' + c.slug);
    const image = await frame.screenshot({ animations: 'disabled', caret: 'hide', scale: 'device' });
    const width = image.readUInt32BE(16),
      height = image.readUInt32BE(20);
    if (width < 1 || height < 1 || width > 2560 || height > 1800)
      throw Error('Invalid physical capture bounds: ' + c.slug);
    writeFileSync(resolve(output, c.slug + '.png'), image);
    manifest.entries[c.slug] = {
      sourceDigest: hash(read('packages/ui/src/components/' + c.name + '.astro')),
      fixtureDigest,
      imageDigest: hash(image),
      width,
      height,
      deviceScaleFactor: 2,
      theme: 'dark',
      density: 'standard',
      browser: browser.version(),
    };
    writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + '\n');
    console.log('Captured ' + c.slug + ' ' + width + 'x' + height);
  }
  await context.close();
} finally {
  await browser.close();
}
console.log('Captured ' + targets.length + ' actual component previews.');
