import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { dirname, resolve, posix } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const mode = process.argv[2] ?? 'all';

if (!['registry', 'readme', 'all'].includes(mode)) {
  throw new Error('Usage: node scripts/verify-component-registry.mjs [registry|readme|all]');
}

async function read(relativePath) {
  return readFile(resolve(root, relativePath), 'utf8');
}

async function readJson(relativePath) {
  return JSON.parse(await read(relativePath));
}

function sorted(values) {
  return [...values].sort((a, b) => a.localeCompare(b));
}

function equalSets(actual, expected, label) {
  assert.deepEqual(sorted(actual), sorted(expected), `${label} does not match the package source`);
  assert.equal(new Set(actual).size, actual.length, `${label} contains duplicates`);
}

function toSlug(exportName) {
  // Keep the published IDELayout route; split acronym-to-word boundaries elsewhere.
  if (exportName === 'IDELayout') return 'idelayout';
  return exportName
    .replace(/([A-Z])([A-Z][a-z])/g, '$1-$2')
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .toLowerCase();
}

function section(markdown, heading) {
  const start = markdown.indexOf(`## ${heading}`);
  assert.notEqual(start, -1, `README is missing the "${heading}" section`);
  const bodyStart = markdown.indexOf('\n', start) + 1;
  const rest = markdown.slice(bodyStart);
  const nextHeading = rest.search(/^## /m);
  return nextHeading === -1 ? rest : rest.slice(0, nextHeading);
}

const indexSource = await read('packages/ui/src/index.ts');
const exports = [...indexSource.matchAll(
  /^export\s+\{\s*default\s+as\s+(\w+)\s*\}\s+from\s+['"]\.\/components\/(\w+)\.astro['"];?$/gm,
)];
const exportedComponents = exports.map(([, exportName, fileName]) => {
  assert.equal(exportName, fileName, `Export ${exportName} points to ${fileName}.astro`);
  return exportName;
});
assert.ok(exportedComponents.length > 0, 'No package component exports were found');
assert.equal(new Set(exportedComponents).size, exportedComponents.length, 'Package exports contain duplicates');

const manifestSource = await read('apps/docs/src/lib/registry-components.ts');
const manifestEntries = [...manifestSource.matchAll(
  /\{\s*name:\s*'([^']+)',\s*exportName:\s*'([^']+)'\s*\}/g,
)].map(([, name, exportName]) => ({ name, exportName }));
assert.equal(manifestEntries.length, exportedComponents.length, 'Registry manifest has the wrong number of entries');
assert.equal(new Set(manifestEntries.map(({ name }) => name)).size, manifestEntries.length, 'Registry manifest slugs contain duplicates');
assert.equal(new Set(manifestEntries.map(({ exportName }) => exportName)).size, manifestEntries.length, 'Registry manifest exports contain duplicates');

for (const { name, exportName } of manifestEntries) {
  assert.ok(exportedComponents.includes(exportName), `Registry manifest references unexported component ${exportName}`);
  assert.equal(name, toSlug(exportName), `Registry slug ${name} does not match ${exportName}`);
  await read(`packages/ui/src/components/${exportName}.astro`);
}
equalSets(manifestEntries.map(({ exportName }) => exportName), exportedComponents, 'Registry manifest');

if (mode === 'registry' || mode === 'all') {
  const index = await readJson('apps/docs/dist/r/registry.json');
  const items = index.items;
  assert.ok(Array.isArray(items), 'Built registry index is missing its items array');
  assert.equal(items.filter(({ name }) => name === 'theme').length, 1, 'Registry index must contain one theme item');

  const componentItems = items.filter(({ name }) => name !== 'theme');
  equalSets(componentItems.map(({ name }) => name), manifestEntries.map(({ name }) => name), 'Built registry index');

  for (const { name, exportName } of manifestEntries) {
    const indexedItem = componentItems.find((item) => item.name === name);
    assert.equal(indexedItem.title, exportName, `Registry title for ${name} is incorrect`);
    assert.equal(indexedItem.files?.[0]?.path, `packages/ui/src/components/${exportName}.astro`, `Registry source path for ${name} is incorrect`);
    assert.equal(indexedItem.files?.[0]?.target, `src/components/tui/${name}.astro`, `Registry target for ${name} is incorrect`);
    assert.ok(indexedItem.registryDependencies?.includes('@tui-components/theme'), `Registry item ${name} is missing its theme dependency`);

    const route = await readJson(`apps/docs/dist/r/${name}.json`);
    assert.equal(route.name, name, `Built route name for ${name} is incorrect`);
    assert.equal(route.title, exportName, `Built route title for ${name} is incorrect`);
    assert.equal(route.files?.[0]?.path, `packages/ui/src/components/${exportName}.astro`, `Built route source path for ${name} is incorrect`);
    assert.equal(route.files?.[0]?.target, `src/components/tui/${name}.astro`, `Built route target for ${name} is incorrect`);
    const source = await read(`packages/ui/src/components/${exportName}.astro`);
    assert.equal(route.files?.[0]?.content, source, `Built route for ${name} does not contain the component source`);
    const targets=new Set(route.files.map(file=>file.target));
    assert.equal(targets.size,route.files.length,`Duplicate install targets: ${name}`);
    for(const file of route.files){
      assert.equal(file.content,await read(file.path),`Registry source mismatch: ${file.path}`);
      for(const match of file.content.matchAll(/(?:from\s*|import\s*)['"](\.\.?\/[^'"]+\.(?:astro|ts|js|css))['"]/g)){
        const dependency=posix.normalize(posix.join(posix.dirname(file.target),match[1]));
        if(dependency.startsWith('src/components/tui/'))assert.ok(targets.has(dependency),`Missing install dependency: ${name} -> ${dependency}`);
      }
    }
  }

  const themeRoute = await readJson('apps/docs/dist/r/theme.json');
  assert.equal(themeRoute.name, 'theme', 'Built theme route is missing');
  assert.equal(themeRoute.files?.[0]?.target, 'src/styles/tui-theme.css', 'Theme entry point changed');
  const installedFiles = new Map(themeRoute.files.map(file => [file.target, file]));
  assert.equal(installedFiles.size, themeRoute.files.length, 'Duplicate theme install targets');
  const indexedTheme = items.find(item => item.name === 'theme');
  equalSets(indexedTheme.files.map(file => file.target), [...installedFiles.keys()], 'Theme index and item targets');
  for (const file of themeRoute.files) {
    const source = await read(file.path);
    const expected = file === themeRoute.files[0] ? source.replace('@source "./components";', '@source "../components/tui";') : source;
    assert.equal(file.content, expected, `Theme install does not match source: ${file.path}`);
    for (const [, dependency] of file.content.matchAll(/@import\s+["'](\.\/[^"']+)["']/g)) {
      const target = posix.normalize(posix.join(posix.dirname(file.target), dependency));
      assert.ok(installedFiles.has(target), `Missing imported theme file: ${target}`);
    }
  }
  assert.ok(installedFiles.has('src/styles/tokens.css'), 'Theme item does not ship generated tokens');

  const itemRouteSource = await read('apps/docs/src/pages/r/[name].json.ts');
  assert.match(itemRouteSource, /Registry item not found/);
  assert.match(itemRouteSource, /status:\s*404/);
  console.log(`registry verification passed: ${exportedComponents.length} components and theme`);
}

if (mode === 'readme' || mode === 'all') {
  const readme = await read('packages/ui/README.md');
  assert.match(readme, /^## Install$/m, 'README lost its installation instructions');
  assert.match(readme, /^## Use$/m, 'README lost its usage instructions');

  const documentedComponents = [...section(readme, 'Components').matchAll(/`([A-Za-z][A-Za-z0-9]*)`/g)].map(([, name]) => name);
  equalSets(documentedComponents, exportedComponents, 'README component inventory');

  const themeSource = await read('packages/ui/src/tokens.css');
  const themes = [...themeSource.matchAll(/\[data-tui-theme="([^"]+)"\]/g)].map(([, name]) => name);
  assert.equal(new Set(themes).size, themes.length, 'Theme stylesheet contains duplicate theme selectors');
  const themeList = section(readme, 'Themes').split('. Apply one with')[0];
  const documentedThemes = [...themeList.matchAll(/`([a-z][a-z0-9-]*)`/g)].map(([, name]) => name);
  equalSets(documentedThemes, themes, 'README theme inventory');

  console.log(`README inventory verification passed: ${exportedComponents.length} components, ${themes.length} themes`);
}
