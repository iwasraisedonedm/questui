import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const dist = fileURLToPath(new URL('../apps/docs/dist/', import.meta.url));
const readJson = (file) => JSON.parse(readFileSync(join(dist, file), 'utf8'));
const { directories, sharedNames } = readJson('ui-catalog.json');
const byCategory = new Map(directories.map((directory) => [directory.id, directory]));
assert.deepEqual(
  [...byCategory.keys()],
  ['components', 'primitives', 'blocks', 'illustrations', 'pages', 'animations', 'widgets', 'diagrams', 'starters'],
);
const items = ({ sections }) => sections.flatMap(({ families }) => families.flatMap((family) => family.items));
const ids = (...categories) => categories.flatMap((category) => items(byCategory.get(category)).map(({ id }) => id));
const registry = readJson('r/registry.json');
const equalIds = (actual, expected) => assert.deepEqual(actual.toSorted(), expected.toSorted());
equalIds(
  ids('components', 'primitives', 'animations'),
  readJson('component-catalog.json').components.map(({ slug }) => slug),
);
equalIds(
  ids('blocks'),
  readJson('block-catalog.json').blocks.map(({ name }) => name),
);
equalIds(
  ids('pages'),
  readJson('page-catalog.json').pages.flatMap(({ variants }) =>
    variants.map(({ kind, variant }) => `${kind}/${variant}`),
  ),
);
equalIds(
  ids('widgets', 'diagrams'),
  registry.items.filter(({ name }) => name.startsWith('widget-')).map(({ name }) => name),
);
equalIds(
  ids('starters'),
  readJson('starter-catalog.json').starters.map(({ name }) => name),
);

const htmlCache = new Map();
const local = (url) => {
  assert.match(url, /^\/(?!\/)/);
  const { pathname, hash } = new URL(url, 'https://catalog.invalid/');
  const path = join(dist, pathname, pathname.endsWith('/') ? 'index.html' : '');
  assert.ok(existsSync(path), 'Missing built file: ' + url);
  if (hash) {
    if (!htmlCache.has(path)) {
      htmlCache.set(
        path,
        new Set([...readFileSync(path, 'utf8').matchAll(/\bid="([^"]+)"/g)].map((match) => match[1])),
      );
    }
    assert.ok(htmlCache.get(path).has(decodeURIComponent(hash.slice(1))), 'Missing preview anchor: ' + url);
  }
};
const entries = new Map();
const key = (name) =>
  name
    .normalize('NFKC')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]/gu, '');
const crossType = new Map();
for (const dir of directories) {
  local('/catalog/' + dir.id + '/');
  local(dir.gallery);
  const records = items(dir);
  assert.equal(records.length, dir.count);
  assert.equal(new Set(records.map(({ id }) => id)).size, records.length);
  const placement = new Map();
  for (const { families } of dir.sections) {
    for (const family of families) {
      for (const item of family.items) {
        const name = key(item.title);
        if (placement.has(name)) assert.equal(placement.get(name), family, 'Same-name variants split across families');
        placement.set(name, family);
      }
    }
  }
  for (const item of records) {
    local(item.preview);
    if (item.registryUrl) local(item.registryUrl);
    const identity = dir.title + '/' + item.id;
    entries.set(identity, item);
    const name = key(item.title);
    if (!crossType.has(name)) crossType.set(name, new Set());
    crossType.get(name).add(dir.title);
  }
}
equalIds(
  sharedNames.map(({ name }) => key(name)),
  [...crossType].filter(([, types]) => types.size > 1).map(([name]) => name),
);
for (const group of sharedNames) {
  for (const item of group.items) {
    assert.equal(entries.get(item.category + '/' + item.id)?.preview, item.preview);
  }
}
console.log(
  `UI catalog verified: ${entries.size} entries across ${directories.length} categories; ${sharedNames.length} cross-category name groups.`,
);
