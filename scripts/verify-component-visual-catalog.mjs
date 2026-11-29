import { readFileSync, readdirSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';
import { catalogFamilies } from '../apps/docs/src/lib/catalog-families.mjs';

const root = resolve(fileURLToPath(new URL('..', import.meta.url)));
const mode = process.argv[2];
const componentExports = readFileSync(resolve(root, 'packages/ui/src/index.ts'), 'utf8');
const registrySource = readFileSync(resolve(root, 'apps/docs/src/lib/registry-components.ts'), 'utf8');
const htmlPath = resolve(root, 'apps/docs/dist/components/index.html');
const html = readFileSync(htmlPath, 'utf8');
const exports = [...componentExports.matchAll(/export\s*\{\s*default\s+as\s+(\w+)/g)].map((match) => match[1]);
const registry = [...registrySource.matchAll(/\{ name: '([^']+)', exportName: '(\w+)' \}/g)].map((match) => ({
  slug: match[1],
  exportName: match[2],
}));
const previews = [...html.matchAll(/data-component-preview="([^"]+)"/g)].map((match) => match[1]);

function fail(message) {
  console.error(`component visual catalog verification failed: ${message}`);
  process.exit(1);
}

if (!['previews', 'screenshots'].includes(mode)) fail('use mode "previews" or "screenshots".');
if (exports.length === 0 || registry.length !== exports.length)
  fail(`expected matching package exports and registry entries; got ${exports.length} and ${registry.length}.`);
if (new Set(exports).size !== exports.length) fail('package exports contain duplicates.');
if (new Set(registry.map(({ slug }) => slug)).size !== registry.length) fail('registry slugs contain duplicates.');
if (new Set(registry.map(({ exportName }) => exportName)).size !== registry.length)
  fail('registry export names contain duplicates.');

const exportsByName = new Set(exports);
const registryNames = new Set(registry.map(({ exportName }) => exportName));
for (const item of registry) {
  if (!exportsByName.has(item.exportName)) fail(`registry export ${item.exportName} is not exported by the package.`);
}
if (registryNames.size !== registry.length || registryNames.size !== exportsByName.size) {
  fail('package exports and registry entries do not have one-to-one parity.');
}
if (previews.length !== exports.length || new Set(previews).size !== previews.length)
  fail(`expected ${exports.length} unique previews; got ${previews.length}.`);

for (const { slug, exportName } of registry) {
  const escapedSlug = slug.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const entry = new RegExp(
    `<article\\b(?=[^>]*\\bdata-component-entry="${escapedSlug}")[^>]*>[\\s\\S]*?<h3[^>]*>${exportName}<\\/h3>[\\s\\S]*?</article>`,
  );
  if (!entry.test(html)) fail(`catalog entry, component name, or preview is missing for ${slug}.`);
  if (!html.includes(`data-preview-frame="${slug}"`) || !html.includes(`data-component-preview="${slug}"`))
    fail(`${slug} has no matching isolated capture frame.`);
  if (
    (html.match(new RegExp(`href="#api-${escapedSlug}"`, 'g')) ?? []).length !== 1 ||
    (html.match(new RegExp(`id="api-${escapedSlug}"`, 'g')) ?? []).length !== 1
  ) {
    fail(`${slug} does not have exactly one working API guidance link and target.`);
  }
  if (
    (html.match(new RegExp(`href="#usage-${escapedSlug}"`, 'g')) ?? []).length !== 1 ||
    (html.match(new RegExp(`id="usage-${escapedSlug}"`, 'g')) ?? []).length !== 1
  ) {
    fail(`${slug} does not have exactly one working usage link and target.`);
  }
  if (
    mode === 'screenshots' &&
    (!html.includes(`src="/screenshots/components/${slug}.png"`) ||
      !html.includes(`alt="${exportName} component in its documented dark-theme preview state"`))
  ) {
    fail(`${slug} is missing its default screenshot link or accessible alternative text.`);
  }
}

for (const [image] of html.matchAll(/<img\b[^>]*src="\/screenshots\/components\/[^"]+\.png"[^>]*>/g)) {
  if (!/\bwidth="[1-9]\d*"/.test(image) || !/\bheight="[1-9]\d*"/.test(image) || !image.includes('loading="lazy"'))
    fail('captured preview needs intrinsic dimensions and lazy loading.');
}

const docsRoot = resolve(root, 'apps/docs/dist');
let skipPages = 0;
for (const file of readdirSync(docsRoot, { recursive: true }).filter((path) => path.endsWith('.html'))) {
  if (file === 'playground/index.html') continue; // Redirect, not a content page.
  const document = readFileSync(resolve(docsRoot, file), 'utf8');
  const firstLink = document.match(/<a\b[^>]*>/)?.[0];
  const targetId = firstLink?.match(/\bhref="#([a-z-]+)"/)?.[1];
  if (!firstLink?.includes('data-site-skip') || !targetId) fail('missing first skip link in ' + file);
  const targets = [...document.matchAll(/<[a-z][^>]*\bid="([a-z-]+)"[^>]*>/g)].filter((match) => match[1] === targetId);
  if (targets.length !== 1 || !targets[0][0].includes('tabindex="-1"'))
    fail('missing or non-unique skip target in ' + file);
  skipPages++;
}
console.log(`Skip link verification passed: ${skipPages} content pages.`);

const browseRoot = resolve(root, 'apps/docs/dist/components/browse');
const directory = readFileSync(resolve(browseRoot, 'index.html'), 'utf8');
if (/<script\b/i.test(directory)) fail('the component directory must remain script-free.');
const compressedDocumentAndCss = (markup) => {
  const urls = new Set(
    [...markup.matchAll(/<link[^>]*href="(\/_astro\/[\w.-]+\.css)"[^>]*>/g)].map((match) => match[1]),
  );
  return (
    gzipSync(markup).length +
    [...urls].reduce(
      (total, url) => total + gzipSync(readFileSync(resolve(root, 'apps/docs/dist', url.slice(1)))).length,
      0,
    )
  );
};
const fullCompressedBytes = compressedDocumentAndCss(html);
if (compressedDocumentAndCss(directory) >= fullCompressedBytes / 4)
  fail('the directory lost its HTML and CSS size advantage.');
const catalog = JSON.parse(readFileSync(resolve(docsRoot, 'component-catalog.json'), 'utf8'));
const catalogBySlug = new Map(catalog.components.map((item) => [item.slug, item]));
if (catalogBySlug.size !== previews.length || catalog.components.length !== previews.length)
  fail('generated component catalog coverage mismatch.');
const familyPreviews = [];
for (const { id, preview } of catalogFamilies) {
  if (!directory.includes(`href="/components/browse/${id}/"`) || !html.includes(`id="${id}"`))
    fail('missing directory or legacy family anchor: ' + id);
  const source = readFileSync(resolve(root, 'apps/docs/src/components/previews', preview + '.astro'), 'utf8');
  const expected = [...source.matchAll(/<ComponentPreview\s+name="[^"]+"\s+slug="([^"]+)"/g)].map((match) => match[1]);
  const family = readFileSync(resolve(browseRoot, id, 'index.html'), 'utf8');
  if (compressedDocumentAndCss(family) >= fullCompressedBytes / 2) fail('the split family is too large: ' + id);
  if (!family.includes(`href="/components/#${id}"`)) fail('missing full catalog link for ' + id);
  const mounted = [...family.matchAll(/data-component-preview="([^"]+)"/g)].map((match) => match[1]);
  if (!expected.length || JSON.stringify(mounted.sort()) !== JSON.stringify(expected.sort()))
    fail('wrong preview family: ' + id);
  for (const slug of mounted) {
    const entry = catalogBySlug.get(slug);
    if (
      !['api', 'usage'].every(
        (kind) =>
          entry?.family === id &&
          entry[kind + 'Url'] === `/components/browse/${id}/#${kind}-${slug}` &&
          family.includes(`href="#${kind}-${slug}"`) &&
          family.includes(`id="${kind}-${slug}"`),
      )
    )
      fail('missing family API or usage anchor: ' + slug);
  }
  familyPreviews.push(...mounted);
}
if (
  new Set(familyPreviews).size !== previews.length ||
  familyPreviews.length !== previews.length ||
  familyPreviews.some((slug) => !previews.includes(slug))
)
  fail('family catalog coverage mismatch.');
console.log(
  `Directory verification passed: ${catalogFamilies.length} static families, ${familyPreviews.length} previews, legacy anchors preserved.`,
);

if (mode === 'screenshots') {
  const screenshotDir = resolve(root, 'apps/docs/public/screenshots/components');
  const builtScreenshotDir = resolve(root, 'apps/docs/dist/screenshots/components');
  const provenance = JSON.parse(readFileSync(resolve(root, 'apps/docs/public/screenshots/provenance.json'), 'utf8'));
  const digest = (b) => createHash('sha256').update(b).digest('hex');
  let totalBytes = 0;
  for (const { slug, exportName } of registry) {
    const record = provenance.entries?.[slug];
    if (record?.deviceScaleFactor !== 2 || record.theme !== 'dark' || record.density !== 'standard')
      fail(`missing valid capture provenance: ${slug}`);
    if (record.sourceDigest !== digest(readFileSync(resolve(root, `packages/ui/src/components/${exportName}.astro`))))
      fail(`stale capture source: ${slug}`);
    for (const directory of [screenshotDir, builtScreenshotDir]) {
      const path = resolve(directory, `${slug}.png`);
      let stat;
      try {
        stat = statSync(path);
      } catch {
        fail(`screenshot is missing: ${path}`);
      }
      if (!stat.isFile() || stat.size < 100) fail(`screenshot is empty or too small: ${path}`);
      const data = readFileSync(path);
      if (data.subarray(0, 8).toString('hex') !== '89504e470d0a1a0a') fail(`screenshot is not a PNG: ${path}`);
      const width = data.readUInt32BE(16);
      const height = data.readUInt32BE(20);
      if (width < 1 || height < 1 || width > 2560 || height > 1800)
        fail(`screenshot has unexpected dimensions ${width}x${height}: ${path}`);
      if (record.imageDigest !== digest(data) || record.width !== width || record.height !== height)
        fail(`capture digest or dimensions mismatch: ${path}`);
      if (directory === screenshotDir) totalBytes += stat.size;
    }
  }
  const screenshotFiles = readdirSync(screenshotDir).filter((name) => name.endsWith('.png'));
  if (screenshotFiles.length !== registry.length)
    fail(`expected ${registry.length} PNGs; found ${screenshotFiles.length}.`);
  console.log(`screenshot verification passed: ${registry.length} components (${Math.round(totalBytes / 1024)} KiB)`);
} else {
  console.log(`preview verification passed: ${previews.length} components`);
}
