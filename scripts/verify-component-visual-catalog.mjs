import { readFileSync, readdirSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';
import { catalogCategories } from '../apps/docs/src/lib/catalog-categories.mjs';

const root = resolve(fileURLToPath(new URL('..', import.meta.url)));
const mode = process.argv[2];
const componentExports = readFileSync(resolve(root, 'packages/ui/src/index.ts'), 'utf8');
const componentIndexSource = readFileSync(resolve(root, 'apps/docs/src/lib/component-index.ts'), 'utf8');
const browseRoot = resolve(root, 'apps/docs/dist/components/browse');
const html = catalogCategories.map(({ id }) => readFileSync(resolve(browseRoot, id, 'index.html'), 'utf8')).join('\n');
const exports = [...componentExports.matchAll(/export\s*\{\s*default\s+as\s+(\w+)/g)].map((match) => match[1]);
const componentIndex = [...componentIndexSource.matchAll(/\{ name: '([^']+)', exportName: '(\w+)' \}/g)].map(
  (match) => ({
    slug: match[1],
    exportName: match[2],
  }),
);
const previews = [...html.matchAll(/data-component-preview="([^"]+)"/g)].map((match) => match[1]);

function fail(message) {
  console.error(`component visual catalog verification failed: ${message}`);
  process.exit(1);
}

if (!['previews', 'screenshots'].includes(mode)) fail('use mode "previews" or "screenshots".');
if (exports.length === 0 || componentIndex.length !== exports.length)
  fail(
    `expected matching package exports and component index entries; got ${exports.length} and ${componentIndex.length}.`,
  );
if (new Set(exports).size !== exports.length) fail('package exports contain duplicates.');
if (new Set(componentIndex.map(({ slug }) => slug)).size !== componentIndex.length)
  fail('component index slugs contain duplicates.');
if (new Set(componentIndex.map(({ exportName }) => exportName)).size !== componentIndex.length)
  fail('component index export names contain duplicates.');

const exportsByName = new Set(exports);
const indexNames = new Set(componentIndex.map(({ exportName }) => exportName));
for (const item of componentIndex) {
  if (!exportsByName.has(item.exportName))
    fail(`component index export ${item.exportName} is not exported by the package.`);
}
if (indexNames.size !== componentIndex.length || indexNames.size !== exportsByName.size) {
  fail('package exports and component index entries do not have one-to-one parity.');
}
if (previews.length !== exports.length || new Set(previews).size !== previews.length)
  fail(`expected ${exports.length} unique previews; got ${previews.length}.`);

for (const { slug, exportName } of componentIndex) {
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
const categoryCompressedBytes = catalogCategories.reduce(
  (total, { id }) => total + compressedDocumentAndCss(readFileSync(resolve(browseRoot, id, 'index.html'), 'utf8')),
  0,
);
if (compressedDocumentAndCss(directory) >= categoryCompressedBytes / 4)
  fail('the main category directory lost its HTML and CSS size advantage.');
const categoryPreviews = [];
for (const { id, previews } of catalogCategories) {
  if (!directory.includes(`href="/components/browse/${id}/"`)) fail('missing main category link: ' + id);
  const expected = previews.flatMap((preview) => {
    const source = readFileSync(resolve(root, 'apps/docs/src/components/previews', preview + '.astro'), 'utf8');
    return [...source.matchAll(/<ComponentPreview\s+name="[^"]+"\s+slug="([^"]+)"/g)].map((match) => match[1]);
  });
  const category = readFileSync(resolve(browseRoot, id, 'index.html'), 'utf8');
  if (!category.includes(`href="/components/#${id}"`)) fail('missing full catalog link for ' + id);
  const mounted = [...category.matchAll(/data-component-preview="([^"]+)"/g)].map((match) => match[1]);
  if (!expected.length || JSON.stringify(mounted.sort()) !== JSON.stringify(expected.sort()))
    fail('wrong component content in category: ' + id);
  for (const slug of mounted) {
    if (
      !['api', 'usage'].every(
        (kind) => category.includes(`href="#${kind}-${slug}"`) && category.includes(`id="${kind}-${slug}"`),
      )
    )
      fail('missing API or usage anchor: ' + slug);
    if (!category.includes(`id="source-code-${slug}"`) || !category.includes(`data-copy-code="source-code-${slug}"`))
      fail('missing copyable Astro source: ' + slug);
    if (!category.includes(`id="usage-code-${slug}"`) || !category.includes(`data-copy-code="usage-code-${slug}"`))
      fail('missing copyable Astro usage: ' + slug);
    const component = componentIndex.find((entry) => entry.slug === slug);
    const sourcePath = resolve(root, `apps/docs/public/component-source/${slug}.astro.txt`);
    if (!category.includes(`data-source-url="/component-source/${slug}.astro.txt"`))
      fail('missing source download for ' + slug);
    if (
      readFileSync(sourcePath, 'utf8') !==
      readFileSync(resolve(root, `packages/ui/src/components/${component.exportName}.astro`), 'utf8')
    )
      fail('source download is stale for ' + slug);
  }
  categoryPreviews.push(...mounted);
}
if (
  new Set(categoryPreviews).size !== previews.length ||
  categoryPreviews.length !== previews.length ||
  categoryPreviews.some((slug) => !previews.includes(slug))
)
  fail('main category coverage mismatch.');
console.log(
  `Directory verification passed: ${catalogCategories.length} main categories, ${categoryPreviews.length} previews, copyable Astro source and usage.`,
);

if (mode === 'screenshots') {
  const screenshotDir = resolve(root, 'apps/docs/public/screenshots/components');
  const builtScreenshotDir = resolve(root, 'apps/docs/dist/screenshots/components');
  const provenance = JSON.parse(readFileSync(resolve(root, 'apps/docs/public/screenshots/provenance.json'), 'utf8'));
  const digest = (b) => createHash('sha256').update(b).digest('hex');
  let totalBytes = 0;
  for (const { slug, exportName } of componentIndex) {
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
  if (screenshotFiles.length !== componentIndex.length)
    fail(`expected ${componentIndex.length} PNGs; found ${screenshotFiles.length}.`);
  console.log(
    `screenshot verification passed: ${componentIndex.length} components (${Math.round(totalBytes / 1024)} KiB)`,
  );
} else {
  console.log(`preview verification passed: ${previews.length} components`);
}
