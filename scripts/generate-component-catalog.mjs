import { readFileSync, readdirSync, writeFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('../', import.meta.url));
const read = (p) => readFileSync(resolve(root, p), 'utf8');
const registry = [
  ...read('apps/docs/src/lib/registry-components.ts').matchAll(/\{ name: '([^']+)', exportName: '([^']+)' \}/g),
].map((m) => ({ slug: m[1], name: m[2] }));
const dir = 'apps/docs/src/components/previews/';
const previewMap = new Map();
// Extract only literal preview metadata, never execute Astro expressions.
function literal(header, key) {
  if (!['description', 'usage', 'api'].includes(key)) throw Error('Unknown metadata key');
  const m = header.match(
    new RegExp('\\b' + key + '\\s*=\\s*(?:\\{\\s*)?("(?:\\\\.|[^"\\\\])*"|\'(?:\\\\.|[^\'\\\\])*\')'),
  );
  if (!m) return null;
  if (m[1][0] === '"') {
    try {
      return JSON.parse(m[1]);
    } catch {
      return m[1].slice(1, -1);
    }
  }
  return m[1]
    .slice(1, -1)
    .replace(/\\(['\\])/g, '$1')
    .replace(/\\n/g, '\n')
    .replace(/\\t/g, '\t');
}
for (const file of readdirSync(resolve(root, dir)).filter((p) => p.endsWith('.astro'))) {
  const source = read(dir + file);
  for (const m of source.matchAll(/<ComponentPreview\s+name="([^"]+)"\s+slug="([^"]+)"/g)) {
    if (previewMap.has(m[2])) throw Error('Duplicate preview ' + m[2]);
    const header = source.slice(m.index, source.indexOf('</ComponentPreview>', m.index));
    previewMap.set(m[2], {
      name: m[1],
      category: file.slice(0, -6),
      previewSource: dir + file,
      description: literal(header, 'description'),
      usage: literal(header, 'usage'),
      previewApi: literal(header, 'api'),
    });
  }
}
const api = read('docs/components/API.md');
const components = registry.map((c) => {
  const sourcePath = 'packages/ui/src/components/' + c.name + '.astro';
  const source = read(sourcePath);
  const preview = previewMap.get(c.slug);
  if (!preview || preview.name !== c.name) throw Error('Missing matching preview ' + c.slug);
  const row = api.split('\n').find((line) => line.startsWith('| \x60' + c.name + '\x60 |'));
  return {
    ...c,
    ...preview,
    sourcePath,
    importStatement: 'import { ' + c.name + ' } from "astro-tui-components";',
    apiNotes: preview.previewApi ?? row ?? null,
    apiStatus: preview.previewApi || row ? 'documented' : 'consult-source-and-preview',
    apiUrl: '/components/#api-' + c.slug,
    usageUrl: '/components/#usage-' + c.slug,
    registryUrl: '/r/' + c.slug + '.json',
    slots: [...new Set([...source.matchAll(/<slot(?:\s+name="([^"]+)")?/g)].map((m) => m[1] ?? 'default'))],
    screenshot: existsSync(resolve(root, 'apps/docs/public/screenshots/components/' + c.slug + '.png'))
      ? '/screenshots/components/' + c.slug + '.png'
      : null,
    verification: 'not-certified-by-catalog',
  };
});
if (
  !registry.length ||
  new Set(registry.map((c) => c.slug)).size !== registry.length ||
  new Set(registry.map((c) => c.name)).size !== registry.length ||
  previewMap.size !== registry.length
)
  throw Error('Catalog parity mismatch');
const publicDir = resolve(root, 'apps/docs/public');
writeFileSync(
  resolve(publicDir, 'component-catalog.json'),
  JSON.stringify({ version: 1, package: 'astro-tui-components', count: components.length, components }, null, 2) + '\n',
);
writeFileSync(
  resolve(publicDir, 'llms.txt'),
  '# Astro TUI Components\n\nAstro-native terminal-inspired components. Import shared styles once. See component source for exact typed props; catalog metadata is not runtime certification.\n\n- [Component catalog](/component-catalog.json)\n- [Block catalog](/block-catalog.json)\n- [Starter catalog](/starter-catalog.json)\n- [Browse component families](/components/browse/)\n- [Full live preview catalog](/components/)\n- [Registry](/r/registry.json)\n\n## Components\n\n' +
    components
      .map((c) => '- [' + c.name + '](' + c.usageUrl + '): ' + c.category + '; source registry ' + c.registryUrl)
      .join('\n') +
    '\n',
);
console.log('Generated catalog for ' + components.length + ' exports.');
