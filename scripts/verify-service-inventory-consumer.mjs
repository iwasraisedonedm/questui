import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, readFileSync, realpathSync, symlinkSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const root = fileURLToPath(new URL('../', import.meta.url));
const app = mkdtempSync(join(tmpdir(), 'tui-service-inventory-'));
const read = (path) => readFileSync(join(app, path), 'utf8');
const source = (path) => readFileSync(join(root, 'apps/docs', path), 'utf8');
const write = (path, body) => {
  const target = join(app, path);
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, body);
};
const run = (script, args) => {
  const result = spawnSync(process.execPath, [script, ...args], {
    cwd: app,
    encoding: 'utf8',
    env: { ...process.env, ASTRO_TELEMETRY_DISABLED: '1' },
  });
  assert.equal(result.status, 0, result.stdout + '\n' + result.stderr);
};

const deps = { astro: '7.4.13', tailwindcss: '4.3.5', '@tailwindcss/vite': '4.3.5' };
write(
  'package.json',
  JSON.stringify({ name: 'isolated-service-inventory', private: true, type: 'module', dependencies: deps }),
);
write('astro.config.mjs', source('astro.config.mjs'));
const items = new Map([
  ['Badge', 'badge'],
  ['Button', 'button'],
  ['Input', 'input'],
  ['KeyValue', 'key-value'],
  ['SectionFrame', 'section-frame'],
  ['Select', 'select'],
]);
for (const item of items.values()) {
  run(join(root, 'scripts/tui-workflow.mjs'), ['add', item, '--registry', join(root, 'apps/docs/dist/r'), '--apply']);
}
const ledger = JSON.parse(read('.tui-install.json'));
assert.deepEqual(ledger.items, [...items.values()].sort());
const dir = 'src/components/flagships/';
for (const path of ['ServiceInventory.astro', 'ServiceDetails.astro']) {
  const body = source(dir + path).replace(/import \{([^}]+)\} from 'astro-tui-components';/, (_match, names) =>
    names
      .split(',')
      .map((name) => {
        const component = name.trim();
        assert.ok(items.has(component), `Missing registry selector for ${component}`);
        return `import ${component} from '../tui/${items.get(component)}.astro';`;
      })
      .join('\n'),
  );
  assert.doesNotMatch(body, /'astro-tui-components'/);
  write(dir + path, body);
}
write(
  dir + 'FlagshipFrame.astro',
  `---
import TuiTheme from '../tui/TuiTheme.astro';
interface Props {title: string; description: string}
const { title, description } = Astro.props;
---
<!doctype html>
<html lang="en"><head><meta charset="utf-8" /><meta name="viewport" content="width=device-width" /><title>{title}</title></head>
<body><TuiTheme><main class="tui-flow p-3 bg-terminal-bg text-terminal-fg"><h1>{title}</h1><p>{description}</p><slot /></main></TuiTheme></body></html>
`,
);
for (const path of [
  'src/lib/service-inventory.ts',
  'src/pages/flagships/infrastructure/services/index.astro',
  'src/pages/flagships/infrastructure/services/[service].astro',
])
  write(path, source(path));

for (const dep of Object.keys(deps)) {
  const link = join(app, 'node_modules', dep);
  mkdirSync(dirname(link), { recursive: true });
  symlinkSync(realpathSync(join(root, 'apps/docs/node_modules', dep)), link, 'dir');
}
const astro = join(app, 'node_modules/astro', JSON.parse(read('node_modules/astro/package.json')).bin.astro);
run(astro, ['build']);

const route = 'dist/flagships/infrastructure/services/';
assert.match(read(route + 'index.html'), /6 services/);
for (const service of [
  'edge-gateway',
  'event-ingest',
  'queue-worker',
  'report-export',
  'artifact-store',
  'cache-mirror',
]) {
  assert.ok(read(route + 'index.html').includes(`href="/flagships/infrastructure/services/${service}/"`));
  assert.match(read(route + service + '/index.html'), /Latest observation/);
}
assert.match(read(route + 'event-ingest/index.html'), />0 ms</);
assert.match(read(route + 'cache-mirror/index.html'), />Not reported</);
console.log('Service Inventory built from six registry components and theme; all seven static routes verified.');
