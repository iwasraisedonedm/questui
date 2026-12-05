import { constants, closeSync, fstatSync, lstatSync, openSync, readFileSync, realpathSync } from 'node:fs';
import { join } from 'node:path';

export const localRegistryPrefix = '@questui/';

export const validSlug = (s) => typeof s === 'string' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(s);
const targetPattern =
  /^(?:src\/components\/tui\/(?:[\w-]+\/)*[\w-]+\.(?:astro|ts|mjs|js|css|json)|src\/styles\/[\w-]+\.css)$/;
export const isManagedPath = (name) => typeof name === 'string' && targetPattern.test(name);
export const registryName = (name) =>
  typeof name === 'string' && /^block\/[a-z0-9]+(?:-[a-z0-9]+)*$/.test(name) ? 'block-' + name.slice(6) : name;
const maxBytes = 8_000_000;
const kindOf = (item) => (item.name === 'theme' ? 'theme' : item.type === 'registry:block' ? 'block' : 'component');
const categories = (item) =>
  Array.isArray(item.categories) ? item.categories.filter((category) => typeof category === 'string') : [];
const facts = (item) => {
  const kind = kindOf(item);
  const variantDocs =
    kind === 'block' &&
    item.name.startsWith('variant-') &&
    ['/reference-variants/#','/reference-patterns/#'].some((prefix)=>item.meta?.docsUrl === prefix + item.name.slice('variant-'.length))
      ? item.meta.docsUrl
      : null;
  const plateDocs = kind === 'block' && /^variant-illustration-(.+)-(plate-\d+)$/.exec(item.name);
  const illustrationDocs = plateDocs && item.meta?.docsUrl === '/illustrations/' + plateDocs[1] + '/#' + plateDocs[2]
    ? item.meta.docsUrl
    : null;
  const docsUrl =
    kind === 'theme'
      ? '/design-system/'
      : kind === 'block'
        ? variantDocs ?? illustrationDocs ?? '/blocks/' + item.name.slice(6) + '/'
        : item.name.startsWith('widget-') && /^\/widgets\/\d{2}\/#[a-z0-9-]+$/.test(item.meta?.docsUrl ?? '')
          ? item.meta.docsUrl
          : '/components/#usage-' + item.name;
  return {
    name: item.name,
    title: item.title,
    description: item.description,
    categories: categories(item),
    kind,
    docsUrl,
  };
};

export function readRegistry(path) {
  if (!path) throw Error('Supply the verified local registry folder via --registry.');
  const root = realpathSync(path);
  const read = (name) => {
    if (!validSlug(name)) throw Error('Invalid registry item: ' + name);
    const file = join(root, name + '.json');
    const entry = lstatSync(file);
    if (entry.isSymbolicLink()) throw Error('Registry file must not be a symbolic link');
    if (!entry.isFile() || entry.size > maxBytes) throw Error('Registry manifest is not a bounded regular file.');
    const fd = openSync(file, constants.O_RDONLY | (constants.O_NOFOLLOW ?? 0));
    try {
      const stat = fstatSync(fd);
      if (!stat.isFile() || stat.size > maxBytes) throw Error('Registry manifest is not a bounded regular file.');
      return JSON.parse(readFileSync(fd, 'utf8'));
    } finally {
      closeSync(fd);
    }
  };
  const index = read('registry');
  if (
    index?.name !== 'questui' ||
    !Array.isArray(index.items) ||
    index.items.length > 5000 ||
    !index.items.every(
      (item) =>
        item &&
        validSlug(item.name) &&
        typeof item.title === 'string' &&
        item.title.length <= 200 &&
        typeof item.description === 'string' &&
        item.description.length <= 2000 &&
        categories(item).every((category) => category.length <= 150),
    ) ||
    new Set(index.items.map((item) => item.name)).size !== index.items.length
  )
    throw Error('Not the canonical TUI registry index.');
  return { index, read };
}

export function searchRegistry(registry, { query = '', kind, limit, offset = 0 } = {}) {
  if (typeof query !== 'string' || query.length > 200) throw Error('Query must be at most 200 characters.');
  if (kind !== undefined && !['block', 'component', 'theme'].includes(kind))
    throw Error('Choose kind block, component or theme.');
  if (
    !Number.isInteger(offset) ||
    offset < 0 ||
    offset > 5000 ||
    (limit !== undefined && (!Number.isInteger(limit) || limit < 1 || limit > 100))
  )
    throw Error('Invalid search page.');
  const key = query.trim().toLowerCase();
  const words = (value) => value.replace(/[-_\s]+/g, ' ').trim();
  const phrase = /\S\s+\S|\w_\w/.test(key) ? words(key) : '';
  const items = registry.index.items.filter((item) => {
    if (kind && kindOf(item) !== kind) return false;
    const fields = [item.name, item.title, item.description, ...categories(item)].map((field) => field.toLowerCase());
    return fields.join(' ').includes(key) || (phrase && fields.some((field) => words(field).includes(phrase)));
  });
  const result = limit === undefined ? items.slice(offset) : items.slice(offset, offset + limit);
  return {
    action: 'search',
    query: key,
    kind: kind ?? 'all',
    count: items.length,
    ...(limit === undefined
      ? {}
      : { offset, limit, nextOffset: offset + result.length < items.length ? offset + result.length : null }),
    items: result.map(facts),
  };
}

export function inspectRegistry(registry, selector, kind) {
  const name = registryName(selector);
  if (!validSlug(name)) throw Error('Choose a valid local registry item.');
  if (kind !== undefined && !['block', 'component', 'theme'].includes(kind))
    throw Error('Choose kind block, component or theme.');
  const indexed = registry.index.items.find((entry) => entry.name === name);
  if (!indexed || (kind && kindOf(indexed) !== kind)) throw Error('Unknown local registry item: ' + name);
  const item = registry.read(name);
  if (item?.name !== name || !Array.isArray(item.files) || item.files.length > 1000)
    throw Error('Invalid registry manifest: ' + name);
  if (item.files.some((file) => !file || !isManagedPath(file.target))) throw Error('Unsafe registry file target.');
  const dependencies = item.registryDependencies ?? [];
  if (
    !Array.isArray(dependencies) ||
    dependencies.length > 100 ||
    !dependencies.every(
      (dep) =>
        typeof dep === 'string' &&
        dep.startsWith(localRegistryPrefix) &&
        validSlug(dep.slice(localRegistryPrefix.length)),
    )
  ) {
    throw Error('Only local TUI registry dependencies are allowed.');
  }
  return { action: 'inspect', ...facts(indexed), dependencies, files: item.files.map((file) => file.target) };
}
