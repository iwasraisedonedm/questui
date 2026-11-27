import { spawnSync } from 'node:child_process';
import { parseArgs } from 'node:util';
try {
  const { values } = parseArgs({
    options: { repo: { type: 'string' }, ref: { type: 'string' }, query: { type: 'string' } },
  });
  const { repo, ref, query } = values;
  if (!repo || !/^[0-9a-f]{40}$/i.test(ref ?? '') || !query?.trim())
    throw Error('Supply --repo, --ref (full 40-character commit SHA), and --query.');
  const git = (...args) => {
    const result = spawnSync('git', ['-C', repo, ...args], { encoding: 'utf8', maxBuffer: 4 * 1024 * 1024 });
    if (result.status !== 0) throw Error('Cannot read the requested commit/provider files from this checkout.');
    return result.stdout;
  };
  const pin = git('rev-parse', '--verify', ref + '^{commit}').trim();
  if (pin !== ref.toLowerCase()) throw Error('The requested SHA must identify the commit directly.');
  const show = (path) => git('show', pin + ':' + path);
  const manifest = JSON.parse(show('packages/ui/package.json'));
  if (manifest.name !== 'astro-tui-components') throw Error('Checkout does not match the required provider package.');
  const exports = new Map(
    [
      ...show('packages/ui/src/index.ts').matchAll(
        /^export\s*\{\s*default\s+as\s+(\w+)\s*\}\s+from\s+['"]\.\/components\/(\w+\.astro)['"]/gm,
      ),
    ].map(([, name, file]) => [name, file]),
  );
  const records = [
    ...show('apps/docs/src/lib/registry-components.ts').matchAll(
      /\{\s*name:\s*'([a-z0-9-]+)'\s*,\s*exportName:\s*'(\w+)'\s*\}/g,
    ),
  ].map(([, slug, name]) => ({ slug, name }));
  if (
    !exports.size ||
    records.length !== exports.size ||
    new Set(records.map((x) => x.slug)).size !== records.length ||
    new Set(records.map((x) => x.name)).size !== exports.size ||
    records.some((x) => !exports.has(x.name))
  )
    throw Error('Export and registry inventories disagree; inspect the pinned source manually.');
  const key = query.trim().toLowerCase();
  const matches = records.filter(({ name, slug }) => slug === key || name.toLowerCase() === key);
  if (matches.length > 1)
    throw Error('Multiple exact matches; specify the case-sensitive export or full registry slug.');
  const match = matches[0];
  const source = match ? 'packages/ui/src/components/' + exports.get(match.name) : null;
  if (source) show(source);
  const patterns = new Set([
    'terminal-workbench',
    'shell-workbench',
    'data-workbench',
    'signal-workbench',
    'productivity-workbench',
    'agent-workbench',
    'site-workbench',
    'widget-workbench',
  ]);
  const slug = key.replace(/\s+/g, '-');
  let composition = null;
  if (!match && patterns.has(slug)) {
    const page = 'apps/docs/src/pages/' + slug + '.astro';
    const exists = spawnSync('git', ['-C', repo, 'cat-file', '-e', pin + ':' + page], { stdio: 'ignore' }).status === 0;
    if (exists) {
      const contents = show(page);
      const matchImports = contents.match(/import\s*\{([^}]+)\}\s*from\s*['"]astro-tui-components['"]/);
      if (!matchImports) throw Error('Composition imports could not be verified against ' + page + '.');
      const components = matchImports[1]
        .split(',')
        .map((x) => x.trim())
        .filter(Boolean)
        .map((name) => {
          const file = exports.get(name);
          if (!file) throw Error('Composition depends on a non-exported component: ' + name);
          show('packages/ui/src/components/' + file);
          return records.find((record) => record.name === name);
        });
      composition = { slug, source: page, route: '/' + slug + '/', components };
    }
  }
  const response = {
    status: match ? 'found' : composition ? 'composition' : 'missing',
    commit: pin,
    package: manifest.name,
    declaredVersion: manifest.version,
    query,
    match: match ? { ...match, source } : null,
  };
  console.log(JSON.stringify(composition ? { ...response, composition } : response));
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
