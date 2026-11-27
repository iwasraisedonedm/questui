import assert from 'node:assert/strict';
import { cpSync, mkdirSync, mkdtempSync, readFileSync, realpathSync, symlinkSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const root = fileURLToPath(new URL('../', import.meta.url));
const app = mkdtempSync(join(tmpdir(), 'tui-infrastructure-starter-'));
cpSync(join(root, 'templates/infrastructure-console'), app, { recursive: true });
const run = (script, args) => {
  const result = spawnSync(process.execPath, [script, ...args], {
    cwd: app,
    encoding: 'utf8',
    env: { ...process.env, ASTRO_TELEMETRY_DISABLED: '1' },
  });
  assert.equal(result.status, 0, result.stdout + '\n' + result.stderr);
  return result.stdout;
};
const read = (path) => readFileSync(join(app, path), 'utf8');
const pages = ['src/pages/index.astro', 'src/pages/incidents.astro', 'src/components/ServiceSettings.astro'];
const before = pages.map(read);
const installer = join(root, 'scripts/tui-workflow.mjs');
for (const selector of [
  'block/operations-shell',
  'block/service-health',
  'block/server-capacity',
  'block/incident-updates',
  'staged-form',
]) {
  const args = ['add', selector, '--target', app, '--registry', join(root, 'apps/docs/dist/r')];
  assert.match(run(installer, [...args, '--diff']), new RegExp(selector.split('/').at(-1) + '\\.astro'));
  run(installer, [...args, '--apply']);
}
assert.deepEqual(pages.map(read), before, 'registry installation modified caller-owned pages');
mkdirSync(join(app, 'node_modules/@tailwindcss'), { recursive: true });
for (const name of ['astro', 'tailwindcss', '@tailwindcss/vite'])
  symlinkSync(realpathSync(join(root, 'apps/docs/node_modules', name)), join(app, 'node_modules', name), 'dir');
run(join(app, 'node_modules/astro', JSON.parse(read('node_modules/astro/package.json')).bin.astro), ['build']);
const overview = read('dist/index.html'),
  incidents = read('dist/incidents/index.html');
assert.match(overview, /Infrastructure console/);
assert.match(overview, /href="\/" aria-current="page"/);
assert.match(overview, /0 ms/);
assert.match(overview, /Not reported/);
assert.match(overview, /Service to configure/);
assert.match(overview, /Gateway configuration/);
assert.match(incidents, /href="\/incidents\/" aria-current="page"/);
assert.match(incidents, /Cache follow-up/);
assert.match(incidents, /Infrastructure incidents/);
assert.doesNotMatch(incidents, /Cache memory/);
console.log(
  'Standalone infrastructure starter verified: four registry blocks and StagedForm, unchanged consumer source, two rebuilt routes, real zero and missing values. Fixture: ' +
    app,
);
