import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, realpathSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { widgetRecipes } from '../packages/widgets/src/catalog.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const app = mkdtempSync(join(tmpdir(), 'tui-widget-consumer-'));
const dir = join(app, 'src/pages');
mkdirSync(dir, { recursive: true });
writeFileSync(join(app, 'package.json'), readFileSync(join(root, 'templates/infrastructure-console/package.json')));
writeFileSync(
  join(app, 'astro.config.mjs'),
  readFileSync(join(root, 'templates/infrastructure-console/astro.config.mjs')),
);
const run = (cmd, args) => {
  const result = spawnSync(process.execPath, [cmd, ...args], {
    cwd: app,
    encoding: 'utf8',
    env: { ...process.env, ASTRO_TELEMETRY_DISABLED: '1' },
  });
  assert.equal(result.status, 0, result.stdout + '\n' + result.stderr);
  return result.stdout;
};
const installer = join(root, 'scripts/tui-workflow.mjs');
const registry = join(root, 'apps/docs/dist/r');
for (const { name } of widgetRecipes) run(installer, ['add', name, '--target', app, '--registry', registry, '--apply']);
const audit = JSON.parse(run(installer, ['audit', '--target', app]));
assert.equal(audit.items.length, widgetRecipes.length);
assert.deepEqual(audit.drift, []);
const imports = widgetRecipes.map(({ slug }, i) => `import W${i} from '../components/tui/widgets/${slug}.astro';`);
const ready = widgetRecipes.map(
  ({ slug }, i) => `<section data-ready="${slug}"><W${i} title={titles[${i}]} data={fixtures[${i}]} /></section>`,
);
const empty = widgetRecipes.map(
  ({ slug }, i) => `<section data-empty="${slug}"><W${i} title="Empty sample" /></section>`,
);
writeFileSync(
  join(dir, 'index.astro'),
  [
    '---',
    "import TuiTheme from '../components/tui/TuiTheme.astro';",
    ...imports,
    'const fixtures = ' + JSON.stringify(widgetRecipes.map(({ fixture }) => fixture)) + ';',
    'const titles = ' + JSON.stringify(widgetRecipes.map(({ title }) => title)) + ';',
    '---',
    '<TuiTheme>',
    ...ready,
    ...empty,
    '</TuiTheme>',
  ].join('\n'),
);
mkdirSync(join(app, 'node_modules/@tailwindcss'), { recursive: true });
for (const dep of ['astro', 'tailwindcss', '@tailwindcss/vite'])
  symlinkSync(realpathSync(join(root, 'apps/docs/node_modules', dep)), join(app, 'node_modules', dep), 'dir');
const astro = join(
  app,
  'node_modules/astro',
  JSON.parse(readFileSync(join(app, 'node_modules/astro/package.json'), 'utf8')).bin.astro,
);
run(astro, ['build']);
const html = readFileSync(join(app, 'dist/index.html'), 'utf8');
for (const { slug, title } of widgetRecipes) {
  assert.ok(html.includes('data-ready="' + slug + '"'), 'Missing rendered recipe ' + slug);
  assert.ok(html.includes('data-empty="' + slug + '"'), 'Missing empty recipe ' + slug);
  assert.ok(
    html.includes('aria-label="' + title.replaceAll('&', '&amp;').replaceAll('"', '&quot;') + '"'),
    'Missing recipe title ' + title,
  );
}
assert.ok(html.includes('data-tui-theme="tokyo-night-dark"'));
console.log('Built isolated consumer with all ' + widgetRecipes.length + ' copied widgets, ready + empty fixtures.');
