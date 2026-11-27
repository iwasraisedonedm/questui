import { readFileSync, readdirSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(fileURLToPath(new URL('..', import.meta.url)));
const mode = process.argv[2];
const componentExports = readFileSync(resolve(root, 'packages/ui/src/index.ts'), 'utf8');
const registrySource = readFileSync(resolve(root, 'apps/docs/src/lib/registry-components.ts'), 'utf8');
const htmlPath = resolve(root, 'apps/docs/dist/components/index.html');
const html = readFileSync(htmlPath, 'utf8');
const exports = [...componentExports.matchAll(/export\s*\{\s*default\s+as\s+(\w+)/g)].map((match) => match[1]);
const registry = [...registrySource.matchAll(/\{ name: '([^']+)', exportName: '(\w+)' \}/g)].map((match) => ({ slug: match[1], exportName: match[2] }));
const previews = [...html.matchAll(/data-component-preview="([^"]+)"/g)].map((match) => match[1]);

function fail(message) {
  console.error(`component visual catalog verification failed: ${message}`);
  process.exit(1);
}

if (!['previews', 'screenshots'].includes(mode)) fail('use mode "previews" or "screenshots".');
if (exports.length === 0 || registry.length !== exports.length) fail(`expected matching package exports and registry entries; got ${exports.length} and ${registry.length}.`);
if (new Set(exports).size !== exports.length) fail('package exports contain duplicates.');
if (new Set(registry.map(({ slug }) => slug)).size !== registry.length) fail('registry slugs contain duplicates.');
if (new Set(registry.map(({ exportName }) => exportName)).size !== registry.length) fail('registry export names contain duplicates.');

const exportsByName = new Set(exports);
const registryNames = new Set(registry.map(({ exportName }) => exportName));
for (const item of registry) {
  if (!exportsByName.has(item.exportName)) fail(`registry export ${item.exportName} is not exported by the package.`);
}
if (registryNames.size !== registry.length || registryNames.size !== exportsByName.size) {
  fail('package exports and registry entries do not have one-to-one parity.');
}
if (previews.length !== exports.length || new Set(previews).size !== previews.length) fail(`expected ${exports.length} unique previews; got ${previews.length}.`);

for (const { slug, exportName } of registry) {
  const escapedSlug = slug.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const entry = new RegExp(`<article\\b(?=[^>]*\\bdata-component-entry="${escapedSlug}")[^>]*>[\\s\\S]*?<h3[^>]*>${exportName}<\\/h3>[\\s\\S]*?<\/article>`);
  if (!entry.test(html)) fail(`catalog entry, component name, or preview is missing for ${slug}.`);
  if (!html.includes(`data-preview-frame="${slug}"`) || !html.includes(`data-component-preview="${slug}"`)) fail(`${slug} has no matching isolated capture frame.`);
  if ((html.match(new RegExp(`href="#api-${escapedSlug}"`, 'g')) ?? []).length !== 1 || (html.match(new RegExp(`id="api-${escapedSlug}"`, 'g')) ?? []).length !== 1) {
    fail(`${slug} does not have exactly one working API guidance link and target.`);
  }
  if ((html.match(new RegExp(`href="#usage-${escapedSlug}"`, 'g')) ?? []).length !== 1 || (html.match(new RegExp(`id="usage-${escapedSlug}"`, 'g')) ?? []).length !== 1) {
    fail(`${slug} does not have exactly one working usage link and target.`);
  }
  if (mode === "screenshots" && (!html.includes(`src="/screenshots/components/${slug}.png"`) || !html.includes(`alt="${exportName} component in its documented dark-theme preview state"`))) {
    fail(`${slug} is missing its default screenshot link or accessible alternative text.`);
  }
}

if (mode === 'screenshots') {
  const screenshotDir = resolve(root, 'apps/docs/public/screenshots/components');
  const builtScreenshotDir = resolve(root, 'apps/docs/dist/screenshots/components');
  const provenance=JSON.parse(readFileSync(resolve(root,'apps/docs/public/screenshots/provenance.json'),'utf8'));
  const digest=b=>createHash('sha256').update(b).digest('hex');
  let totalBytes = 0;
  for (const { slug, exportName } of registry) {
    const record=provenance.entries?.[slug];
    if(!record||record.deviceScaleFactor!==2||record.theme!=='dark'||record.density!=='standard')fail(`missing valid capture provenance: ${slug}`);
    if(record.sourceDigest!==digest(readFileSync(resolve(root,`packages/ui/src/components/${exportName}.astro`))))fail(`stale capture source: ${slug}`);
    for (const directory of [screenshotDir, builtScreenshotDir]) {
      const path = resolve(directory, `${slug}.png`);
      let stat;
      try { stat = statSync(path); } catch { fail(`screenshot is missing: ${path}`); }
      if (!stat.isFile() || stat.size < 100) fail(`screenshot is empty or too small: ${path}`);
      const data = readFileSync(path);
      if (data.subarray(0, 8).toString('hex') !== '89504e470d0a1a0a') fail(`screenshot is not a PNG: ${path}`);
      const width = data.readUInt32BE(16);
      const height = data.readUInt32BE(20);
      if (width < 1 || height < 1 || width > 2560 || height > 1800) fail(`screenshot has unexpected dimensions ${width}x${height}: ${path}`);
      if(record.imageDigest!==digest(data)||record.width!==width||record.height!==height)fail(`capture digest or dimensions mismatch: ${path}`);
      if (directory === screenshotDir) totalBytes += stat.size;
    }
  }
  const screenshotFiles = readdirSync(screenshotDir).filter((name) => name.endsWith('.png'));
  if (screenshotFiles.length !== registry.length) fail(`expected ${registry.length} PNGs; found ${screenshotFiles.length}.`);
  console.log(`screenshot verification passed: ${registry.length} components (${Math.round(totalBytes / 1024)} KiB)`);
} else {
  console.log(`preview verification passed: ${previews.length} components`);
}
