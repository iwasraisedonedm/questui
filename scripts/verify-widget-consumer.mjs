import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  realpathSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { widgetRecipes } from '../packages/widgets/src/catalog.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const registry = join(root, 'apps/docs/dist/r');
assert.ok(
  existsSync(join(registry, 'registry.json')),
  'No built registry. Run pnpm build before pnpm test:widget-consumer.',
);

const app = mkdtempSync(join(tmpdir(), 'tui-widget-consumer-'));
try {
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
    if (result.error) throw result.error;
    assert.equal(result.status, 0, `${cmd} ${args.join(' ')} failed:\n${result.stdout}\n${result.stderr}`);
    return result.stdout;
  };
  const installer = join(root, 'scripts/tui-workflow.mjs');
  for (const { name } of widgetRecipes)
    run(installer, ['add', name, '--target', app, '--registry', registry, '--apply']);
  const audit = JSON.parse(run(installer, ['audit', '--target', app]));
  assert.deepEqual([...audit.items].sort(), widgetRecipes.map(({ name }) => name).sort());
  assert.deepEqual(audit.drift, []);
  const imports = widgetRecipes.map(({ slug }, i) => `import W${i} from '../components/tui/widgets/${slug}.astro';`);
  const ready = widgetRecipes.map(
    ({ slug }, i) => `<section data-ready="${slug}"><W${i} title={titles[${i}]} data={fixtures[${i}]} /></section>`,
  );
  const empty = widgetRecipes.map(
    ({ slug }, i) => `<section data-empty="${slug}"><W${i} title={titles[${i}]} /></section>`,
  );
  writeFileSync(
    join(dir, 'index.astro'),
    [
      '---',
      "import TuiTheme from '../components/tui/TuiTheme.astro';",
      ...imports,
      `const fixtures = ${JSON.stringify(widgetRecipes.map(({ fixture }) => fixture))};`,
      `const titles = ${JSON.stringify(widgetRecipes.map(({ title }) => title))};`,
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
    const label = title.replaceAll('&', '&amp;').replaceAll('"', '&quot;');
    for (const state of ['ready', 'empty']) {
      assert.ok(
        html.includes(`<section data-${state}="${slug}"><section aria-label="${label}"`),
        `Missing rendered ${state} widget: ${slug}`,
      );
    }
  }
  assert.ok(html.includes('data-tui-theme="tokyo-night-dark"'));
  console.log(
    `Built isolated consumer on Node ${process.version} with all ${widgetRecipes.length} copied widgets, ready + empty fixtures.`,
  );
} finally {
  rmSync(app, { recursive: true, force: true });
}
