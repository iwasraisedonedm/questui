import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, realpathSync, symlinkSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const scratch = mkdtempSync(join(tmpdir(), 'tui-infrastructure-starter-'));
const app = join(scratch, 'app');
const run = (script, args, cwd = app) => {
  const result = spawnSync(process.execPath, [script, ...args], {
    cwd,
    encoding: 'utf8',
    env: { ...process.env, ASTRO_TELEMETRY_DISABLED: '1' },
  });
  assert.equal(result.status, 0, result.stdout + '\n' + result.stderr);
  return result.stdout;
};
const installer = join(root, 'scripts/tui-workflow.mjs');
const plan = JSON.parse(
  run(installer, ['starter', 'create', 'infrastructure-console', '--out', app, '--apply'], scratch),
);
const read = (path) => readFileSync(join(app, path), 'utf8');
const pages = plan.files.filter((path) => path.startsWith('src/'));
const before = pages.map(read);
const ledgerPath = '.tui-install.json';
for (const selector of plan.selectors) {
  const args = ['add', selector, '--target', app, '--registry', join(root, 'apps/docs/dist/r')];
  const existingLedger = existsSync(join(app, ledgerPath)) ? read(ledgerPath) : null;
  assert.match(run(installer, [...args, '--diff']), /"apply": false/);
  if (existingLedger === null) assert.ok(!existsSync(join(app, ledgerPath)));
  else assert.equal(read(ledgerPath), existingLedger);
  run(installer, [...args, '--apply']);
}
assert.deepEqual(
  JSON.parse(read(ledgerPath)).items,
  plan.selectors.map((selector) => selector.replace(/^block\//, 'block-')).sort(),
);
assert.deepEqual(pages.map(read), before, 'registry installation modified caller-owned pages');
mkdirSync(join(app, 'node_modules/@tailwindcss'), { recursive: true });
for (const name of ['astro', 'tailwindcss', '@tailwindcss/vite'])
  symlinkSync(realpathSync(join(root, 'apps/docs/node_modules', name)), join(app, 'node_modules', name), 'dir');
run(join(app, 'node_modules/astro', JSON.parse(read('node_modules/astro/package.json')).bin.astro), ['build']);
const overview = read('dist/index.html'),
  incidents = read('dist/incidents/index.html');
assert.match(overview, /Infrastructure console/);
assert.match(overview, /data-tui-theme="tokyo-night-dark"/);
assert.match(overview, /href="\/" aria-current="page"/);
assert.match(overview, /0 ms/);
assert.match(overview, /Not reported/);
assert.match(overview, /Service to configure/);
assert.match(overview, /Gateway configuration/);
assert.match(incidents, /href="\/incidents\/" aria-current="page"/);
assert.match(incidents, /Cache follow-up/);
assert.match(incidents, /Infrastructure incidents/);
assert.doesNotMatch(incidents, /Cache memory/);
assert.deepEqual(plan.routes, ['/', '/incidents/', '/services/']);
const inventory = read('dist/services/index.html');
assert.ok(overview.includes('href="/services/"'));
assert.ok(inventory.includes('href="/services/" aria-current="page"'));
assert.match(inventory, /6 services/);
assert.match(inventory, /Status across all service records/);
assert.match(inventory, /<caption>Service records<\/caption>/);
assert.match(inventory, /<th scope="col"[^>]*>Owner<\/th>/);
const records = [...inventory.matchAll(/href="(\/services\/[a-z-]+\/)"/g)].map((match) => match[1]);
assert.equal(new Set(records).size, 6);
for (const url of records) {
  const page = read('dist' + url + 'index.html');
  assert.match(page, /Latest observation/);
  assert.ok(page.includes('href="/services/"'));
}
const ingest = read('dist/services/event-ingest/index.html');
assert.match(ingest, />0 ms</);
assert.match(ingest, /Dependency map for Event ingest/);
assert.match(ingest, /Edge gateway → Event ingest/);
assert.match(ingest, /Report export → Event ingest/);
assert.match(ingest, /Event ingest → Queue worker/);
for (const id of ['edge-gateway', 'report-export', 'queue-worker'])
  assert.ok(ingest.includes('href="/services/' + id + '/"'));
assert.match(read('dist/services/cache-mirror/index.html'), />Not reported</);
console.log(
  'Standalone infrastructure starter verified: registry imports, unchanged caller source, all nine routes, and measured zero vs missing latency. Fixture: ' +
    app,
);
