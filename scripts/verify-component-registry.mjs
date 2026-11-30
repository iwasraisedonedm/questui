import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { dirname, resolve, posix } from 'node:path';
import { fileURLToPath } from 'node:url';
import { roadmap, decodeExample } from '../packages/blocks/src/roadmap.mjs';
import { termcnVariants } from '../apps/docs/src/lib/termcn-variants.mjs';
import { illustrationFamilies } from '../packages/blocks/src/illustration-catalog.mjs';
import { blocks, blockDescriptor, emitBlockFiles } from '../apps/docs/src/lib/registry-blocks.mjs';
import { emitWidget, widgetRecipes } from '../apps/docs/src/lib/registry-widgets.mjs';
import { emitRegistryModules } from '../apps/docs/src/lib/registry-dependencies.mjs';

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
const exports = [
  ...indexSource.matchAll(
    /^export\s+\{\s*default\s+as\s+(\w+)\s*\}\s+from\s+['"]\.\/components\/(\w+)\.astro['"];?$/gm,
  ),
];
const exportedComponents = exports.map(([, exportName, fileName]) => {
  assert.equal(exportName, fileName, `Export ${exportName} points to ${fileName}.astro`);
  return exportName;
});
assert.ok(exportedComponents.length > 0, 'No package component exports were found');
assert.equal(new Set(exportedComponents).size, exportedComponents.length, 'Package exports contain duplicates');

const manifestSource = await read('apps/docs/src/lib/registry-components.ts');
const manifestEntries = [...manifestSource.matchAll(/\{\s*name:\s*'([^']+)',\s*exportName:\s*'([^']+)'\s*\}/g)].map(
  ([, name, exportName]) => ({ name, exportName }),
);
assert.equal(manifestEntries.length, exportedComponents.length, 'Registry manifest has the wrong number of entries');
assert.equal(
  new Set(manifestEntries.map(({ name }) => name)).size,
  manifestEntries.length,
  'Registry manifest slugs contain duplicates',
);
assert.equal(
  new Set(manifestEntries.map(({ exportName }) => exportName)).size,
  manifestEntries.length,
  'Registry manifest exports contain duplicates',
);

for (const { name, exportName } of manifestEntries) {
  assert.ok(exportedComponents.includes(exportName), `Registry manifest references unexported component ${exportName}`);
  assert.equal(name, toSlug(exportName), `Registry slug ${name} does not match ${exportName}`);
  await read(`packages/ui/src/components/${exportName}.astro`);
}
equalSets(
  manifestEntries.map(({ exportName }) => exportName),
  exportedComponents,
  'Registry manifest',
);

if (mode === 'registry' || mode === 'all') {
  const index = await readJson('apps/docs/dist/r/registry.json');
  const items = index.items;
  assert.ok(Array.isArray(items), 'Built registry index is missing its items array');
  assert.equal(items.filter(({ name }) => name === 'theme').length, 1, 'Registry index must contain one theme item');

  const names = new Map(manifestEntries.map(({ name, exportName }) => [exportName, name]));
  const widgetNames = new Set(widgetRecipes.map(({ name }) => name));
  const widgetItems = items.filter(({ name }) => widgetNames.has(name));
  equalSets(
    widgetItems.map(({ name }) => name),
    [...widgetNames],
    'Widget recipes',
  );
  for (const widget of widgetRecipes) {
    const expected = await emitWidget(root, widget, names);
    const { $schema, ...actual } = await readJson('apps/docs/dist/r/' + widget.name + '.json');
    assert.equal($schema, 'https://ui.shadcn.com/schema/registry-item.json');
    assert.deepEqual(actual, expected);
    const indexed = widgetItems.find(({ name }) => name === widget.name);
    assert.deepEqual(indexed, {
      ...actual,
      files: actual.files.map(({ content: _content, ...file }) => file),
    });
    assert.ok(
      actual.registryDependencies.every((dependency) =>
        items.some(({ name }) => dependency === '@tui-components/' + name),
      ),
    );
    assert.ok(
      (await read('apps/docs/dist/widgets/' + widget.batch + '/index.html')).includes('id="' + widget.slug + '"'),
    );
  }
  console.log('Widget registry verification passed: ' + widgetItems.length + ' recipes.');
  const componentItems = items.filter(
    ({ name, type }) => name !== 'theme' && !widgetNames.has(name) && type !== 'registry:block',
  );
  equalSets(
    componentItems.map(({ name }) => name),
    manifestEntries.map(({ name }) => name),
    'Built registry index',
  );

  for (const { name, exportName } of manifestEntries) {
    const indexedItem = componentItems.find((item) => item.name === name);
    assert.equal(indexedItem.title, exportName, `Registry title for ${name} is incorrect`);
    assert.equal(
      indexedItem.files?.[0]?.path,
      `packages/ui/src/components/${exportName}.astro`,
      `Registry source path for ${name} is incorrect`,
    );
    assert.equal(
      indexedItem.files?.[0]?.target,
      `src/components/tui/${name}.astro`,
      `Registry target for ${name} is incorrect`,
    );
    assert.ok(
      indexedItem.registryDependencies?.includes('@tui-components/theme'),
      `Registry item ${name} is missing its theme dependency`,
    );

    const route = await readJson(`apps/docs/dist/r/${name}.json`);
    assert.equal(route.name, name, `Built route name for ${name} is incorrect`);
    assert.equal(route.title, exportName, `Built route title for ${name} is incorrect`);
    assert.equal(
      route.files?.[0]?.path,
      `packages/ui/src/components/${exportName}.astro`,
      `Built route source path for ${name} is incorrect`,
    );
    assert.equal(
      route.files?.[0]?.target,
      `src/components/tui/${name}.astro`,
      `Built route target for ${name} is incorrect`,
    );
    const expected = await emitRegistryModules(
      root,
      exportName,
      new Map(manifestEntries.map(({ name, exportName }) => [exportName, name])),
    );
    assert.deepEqual(
      route.files,
      expected,
      `Built route for ${name} must contain the complete deterministic module closure`,
    );
    const targets = new Set(route.files.map((file) => file.target));
    for (const file of route.files) {
      for (const [, fragment] of file.content.matchAll(
        /(?:\bfrom\s*|\bimport\s*(?:\(\s*)?)['"](\.{1,2}\/[^'"]+)['"]/g,
      )) {
        const dependency = posix.normalize(posix.join(posix.dirname(file.target), fragment));
        assert.ok(targets.has(dependency), `Missing install dependency: ${name} -> ${dependency}`);
      }
    }
  }

  const blockItems = items.filter((item) => item.type === 'registry:block');
  equalSets(
    blockItems.map(({ name }) => name),
    blocks.map(({ name }) => name),
    'Built block catalog',
  );
  assert.equal(blockItems.length, blocks.length);
  assert.equal(new Set(blocks.map((block) => block.title)).size, blocks.length);
  assert.equal(new Set(blocks.map((block) => block.description)).size, blocks.length);
  const validRoutes = new Set(blocks.map((block) => block.route));
  for (const { kind, raw, slug } of roadmap) {
    const data = decodeExample(kind, raw);
    assert.ok(
      Object.values(data).some((value) => Array.isArray(value) && value.length > 1),
      'Incomplete specimen: ' + slug,
    );
    if (data.destinations)
      for (const { href } of data.destinations) {
        if (href.startsWith('/blocks/') && href !== '/blocks/')
          assert.ok(validRoutes.has(href), 'Broken specimen link: ' + href);
      }
    if (data.columns)
      for (const { cells } of data.rows)
        assert.equal(Object.keys(cells).length, data.columns.length, 'Invalid record columns: ' + slug);
    if (data.fields)
      assert.equal(
        new Set(data.fields.map((field) => field.name)).size,
        data.fields.length,
        'Duplicate draft field: ' + slug,
      );
    if (data.observations)
      assert.ok(
        data.observations.every((row) => row.value === null || Number.isFinite(row.value)),
        'Nonfinite fixture: ' + slug,
      );
  }

  for (const block of blocks) {
    const descriptor = blockDescriptor(block);
    assert.deepEqual(
      blockItems.find((item) => item.name === block.name),
      descriptor,
    );
    const route = await readJson('apps/docs/dist/r/' + block.name + '.json');
    assert.deepEqual(route.files, await emitBlockFiles(root, block, names));
    const available = new Set(route.files.map((file) => file.target));
    for (const file of route.files) {
      for (const [, fragment] of file.content.matchAll(
        /(?:\bfrom\s*|\bimport\s*(?:\(\s*)?)['"](\.{1,2}\/[^'"]+)['"]/g,
      )) {
        assert.ok(
          available.has(posix.normalize(posix.join(posix.dirname(file.target), fragment))),
          'Missing block dependency: ' + block.name + ' -> ' + fragment,
        );
      }
    }
    const page = await read('apps/docs/dist' + block.route + 'index.html');
    assert.ok(page.includes('Fixture data only.'), 'Missing block preview: ' + block.name);
  }
  console.log(`block registry verification passed: ${blocks.length} routes and complete install closures`);

  const agentIndex = await read('apps/docs/dist/llms.txt');
  for (const path of ['/widgets/diagram-atlas/', '/illustrations/', '/terminal-study/', '/terminal-patterns/']) {
    assert.ok(agentIndex.includes(`](${path})`), `Missing agent discovery link: ${path}`);
    await read(`apps/docs/dist${path}index.html`);
  }
  const termcnRows = (await read('docs/references/TERMCN-EXAMPLES.tsv')).trimEnd().split('\n').slice(1);
  const linked = new Set(termcnRows.map((row) => row.split('\t')[3]));
  for (const group of ['charts', 'controls', 'style']) {
    const route = `/terminal-patterns/${group}/`;
    const html = await read(`apps/docs/dist${route}index.html`);
    const slugs = Object.entries(termcnVariants)
      .filter(([, value]) => value === group)
      .map(([slug]) => slug);
    equalSets(
      [...html.matchAll(/data-termcn-specimen="([^"]+)"/gu)].map((match) => match[1]),
      slugs,
      `TermCN ${group} live specimens`,
    );
    for (const slug of slugs) assert.ok(linked.has(`${route}#${slug}`), `Missing TermCN example evidence: ${slug}`);
  }
  const atlas = await read('apps/docs/dist/illustrations/index.html');
  const references = illustrationFamilies.flatMap(({ entries }) => entries.flatMap((entry) => entry.references));
  assert.equal(new Set(references).size, references.length, 'Illustration reference IDs must map once');
  for (const { entries, route, slug } of illustrationFamilies) {
    assert.ok(atlas.includes(`href="${route}"`), `Missing illustration family: ${slug}`);
    const page = await read(`apps/docs/dist${route}index.html`);
    const ids = [...page.matchAll(/data-reference="([^"]+)"/gu)].flatMap((match) => match[1].split(' '));
    equalSets(
      ids,
      entries.flatMap((entry) => entry.references),
      `Illustration family ${slug}`,
    );
    assert.ok(blockItems.some((block) => block.name === `block-illustration-${slug}`));
    for (const { href } of entries) {
      if (!href) continue;
      const [path, fragment] = href.split('#');
      const target = await read(`apps/docs/dist${path}index.html`);
      if (fragment) assert.ok(target.includes(`id="${fragment}"`), `Missing illustration reuse target: ${href}`);
    }
  }
  console.log(`Illustration atlas verification passed: ${references.length} mapped reference IDs.`);

  const themeRoute = await readJson('apps/docs/dist/r/theme.json');
  assert.equal(themeRoute.name, 'theme', 'Built theme route is missing');
  assert.equal(themeRoute.files?.[0]?.target, 'src/styles/tui-theme.css', 'Theme entry point changed');
  const installedFiles = new Map(themeRoute.files.map((file) => [file.target, file]));
  assert.equal(installedFiles.size, themeRoute.files.length, 'Duplicate theme install targets');
  const indexedTheme = items.find((item) => item.name === 'theme');
  equalSets(
    indexedTheme.files.map((file) => file.target),
    [...installedFiles.keys()],
    'Theme index and item targets',
  );
  for (const file of themeRoute.files) {
    const source = await read(file.path);
    const expected =
      file === themeRoute.files[0] ? source.replace('@source "./components";', '@source "../components/tui";') : source;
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

  const documentedComponents = [...section(readme, 'Components').matchAll(/`([A-Za-z][A-Za-z0-9]*)`/g)].map(
    ([, name]) => name,
  );
  equalSets(documentedComponents, exportedComponents, 'README component inventory');

  const themeSource = await read('packages/ui/src/tokens.css');
  const themes = [...themeSource.matchAll(/\[data-tui-theme="([^"]+)"\]/g)].map(([, name]) => name);
  assert.equal(new Set(themes).size, themes.length, 'Theme stylesheet contains duplicate theme selectors');
  const themeList = section(readme, 'Themes').split('. Apply one with')[0];
  const documentedThemes = [...themeList.matchAll(/`([a-z][a-z0-9-]*)`/g)].map(([, name]) => name);
  equalSets(documentedThemes, themes, 'README theme inventory');

  console.log(`README inventory verification passed: ${exportedComponents.length} components, ${themes.length} themes`);
}
