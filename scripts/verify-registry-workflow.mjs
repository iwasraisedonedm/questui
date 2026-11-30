import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import {
  cpSync,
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
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { blocks } from '../packages/blocks/src/catalog.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const app = mkdtempSync(join(tmpdir(), 'tui-registry-consumer-'));
const registry = resolve(root, 'apps/docs/dist/r');
const tool = join(root, 'scripts/tui-workflow.mjs');
const manifest = (names) =>
  JSON.stringify(
    { name: 'isolated-tui-registry-consumer', private: true, type: 'module', dependencies: names },
    null,
    2,
  );
const read = (file) => readFileSync(join(app, file), 'utf8');
const put = (file, contents) => {
  const path = join(app, file);
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, contents);
};
const deps = { astro: '7.4.13', tailwindcss: '4.3.5', '@tailwindcss/vite': '4.3.5' };
put('package.json', manifest(deps));
const run = (args, expected = 0, source = registry) => {
  const result = spawnSync(process.execPath, [tool, ...args, '--target', app, '--registry', source], {
    encoding: 'utf8',
  });
  assert.equal(result.status, expected, result.stdout + '\n' + result.stderr);
  return result.stdout + result.stderr;
};
assert(!existsSync(join(app, '.tui-install.json')));
const discovered = JSON.parse(run(['search', 'Infrastructure & DevOps', '--kind', 'block']));
assert.equal(discovered.count, 10);
assert(discovered.items.some((item) => item.name === 'block/service-health'.replace('/', '-')));
const inspected = JSON.parse(run(['inspect', 'block/service-health']));
assert.equal(inspected.name, 'block-service-health');
assert(inspected.files.includes('src/components/tui/blocks/service-health.astro'));
assert.deepEqual(inspected.dependencies, ['@tui-components/theme']);
assert.match(run(['inspect', 'block/../service-health'], 1), /valid local registry item/);
assert.match(run(['search', 'service', '--apply'], 1), /read-only/);
assert(!existsSync(join(app, 'src')));

assert.match(run(['init', '--dry-run', '--diff']), /\+\+\+ src\/styles\/tui-theme.css/);
assert(!existsSync(join(app, 'src')));
run(['init', '--apply']);
assert(existsSync(join(app, 'src/components/tui/TuiTheme.astro')));
assert.equal(JSON.parse(read('src/components/tui/tui-theme.json')).name, 'tokyo-night-dark');

const local = 'src/components/tui/command-palette.astro';
put(local, '<!-- User code: do not overwrite -->');
assert.match(run(['add', 'command-palette', '--apply'], 1), /unmanaged file/);
assert.equal(read(local), '<!-- User code: do not overwrite -->');
rmSync(join(app, local));
run(['add', 'command-palette', '--apply']);
run(['add', 'frame', '--apply']);
run(['add', 'widgets', '--apply']);
run(['add', 'operations-dashboard', '--apply']);
run(['add', 'data-grid', '--apply']);
run(['add', 'staged-form', '--apply']);
assert(existsSync(join(app, 'src/components/tui/internal/DataTable.astro')));
const ledger = read('.tui-install.json');
assert.match(run(['add', 'data-grid', '--apply']), /"changes": \[\]/);
assert.equal(read('.tui-install.json'), ledger);

const orig = read(local);
put(local, orig + '\n<!-- local edits -->\n');
assert.match(run(['audit'], 1), /command-palette\.astro/);
assert.match(run(['update', '--apply'], 1), /reconcile without overwriting/);
assert.match(read(local), /local edits/);
put(local, orig);
assert.match(run(['doctor']), /"tailwind": "4\.3\.5"/);
assert.match(run(['theme', 'list']), /nord/);
for (const theme of ['tokyo-night-dark', 'tokyo-night-light']) {
  assert.match(run(['theme', 'list']), new RegExp(theme));
  run(['theme', 'apply', theme, '--apply']);
  assert.equal(JSON.parse(read('src/components/tui/tui-theme.json')).name, theme);
}
run(['theme', 'apply', 'nord', '--apply']);
assert.equal(JSON.parse(read('src/components/tui/tui-theme.json')).name, 'nord');
run(['migrate', '--apply']);
assert.equal(JSON.parse(read('src/components/tui/tui-theme.json')).name, 'nord');
run(['add', 'button', '--apply']);
const button = 'src/components/tui/button.astro';
const themeFile = 'src/components/tui/tui-theme.json';
const ledgerFile = '.tui-install.json';
const baselineTheme = read(themeFile);
const baselineButton = read(button);
const editedButton = baselineButton + '\n<!-- Copy-and-own Button -->\n';
put(button, editedButton);
const beforeTheme = read(ledgerFile);
run(['theme', 'apply', 'tokyo-night-dark', '--diff']);
assert.equal(read(ledgerFile), beforeTheme);
assert.equal(read(themeFile), baselineTheme);
run(['theme', 'apply', 'tokyo-night-dark', '--apply']);
const appliedTheme = read(themeFile);
const appliedLedger = read(ledgerFile);
assert.equal(JSON.parse(appliedTheme).name, 'tokyo-night-dark');
assert.equal(read(button), editedButton);
assert.equal(JSON.parse(appliedLedger).files[button], JSON.parse(beforeTheme).files[button]);
assert.match(run(['audit'], 1), /button\.astro/);
assert.match(run(['update', '--apply'], 1), /reconcile without overwriting/);
run(['theme', 'apply', 'tokyo-night-dark', '--apply']);
assert.equal(read(ledgerFile), appliedLedger);
const themeWrapper = 'src/components/tui/TuiTheme.astro';
const wrapperSource = read(themeWrapper);
rmSync(join(app, themeWrapper));
assert.match(run(['theme', 'apply', 'tokyo-night-light', '--apply'], 1), /Theme installation incomplete/);
assert.match(run(['rollback', '--apply'], 1), /Theme installation incomplete/);
assert.equal(read(ledgerFile), appliedLedger);
put(themeWrapper, wrapperSource);
put(themeFile, '{"name":"dark"}');
assert.match(run(['theme', 'apply', 'tokyo-night-light', '--apply'], 1), /tui-theme\.json/);
assert.match(run(['rollback', '--apply'], 1), /tui-theme\.json/);
assert.equal(read(themeFile), '{"name":"dark"}');
assert.equal(read(ledgerFile), appliedLedger);
put(themeFile, appliedTheme);
for (const tamper of [
  (previous) => {
    previous.files[button] = '0'.repeat(64);
  },
  (previous) => {
    previous.items = previous.items.filter((item) => item !== 'button');
  },
]) {
  const unsafe = JSON.parse(appliedLedger);
  tamper(unsafe.previous);
  put(ledgerFile, JSON.stringify(unsafe));
  assert.match(run(['rollback', '--apply'], 1), /button\.astro/);
  assert.equal(read(themeFile), appliedTheme);
}
put(ledgerFile, appliedLedger);
run(['rollback']);
assert.equal(read(ledgerFile), appliedLedger);
run(['rollback', '--apply']);
assert.equal(read(themeFile), baselineTheme);
assert.equal(read(button), editedButton);
assert.match(run(['audit'], 1), /button\.astro/);
assert.deepEqual(JSON.parse(read(ledgerFile)).files, JSON.parse(beforeTheme).files);
put(button, baselineButton);

const modified = mkdtempSync(join(tmpdir(), 'tui-registry-update-'));
cpSync(registry, modified, { recursive: true });
const palette = join(modified, 'command-palette.json');
const item = JSON.parse(readFileSync(palette, 'utf8'));
item.files[0].content += '\n<!-- fixture upgrade -->\n';
writeFileSync(palette, JSON.stringify(item));
assert.match(run(['update', '--diff'], 0, modified), /fixture upgrade/);
assert.equal(read(local), orig);
run(['update', '--apply'], 0, modified);
assert.match(read(local), /fixture upgrade/);
run(['rollback', '--apply']);
assert.equal(read(local), orig);

put('package.json', manifest({ ...deps, astro: '5.0.0' }));
assert.match(run(['update', '--apply'], 1), /Requires an Astro 7/);
put('package.json', manifest(deps));
item.files[0].target = '../../untouched';
writeFileSync(palette, JSON.stringify(item));
assert.match(run(['update', '--apply'], 1, modified), /Unsafe registry file target/);
assert.equal(read(local), orig);
item.files[0].target = local;
item.registryDependencies = ['https://example.invalid/run'];
writeFileSync(palette, JSON.stringify(item));
assert.match(run(['update', '--apply'], 1, modified), /Only local TUI registry dependencies/);
const external = join(modified, 'outside.css');
writeFileSync(external, '/* no changes */');
const cssPath = join(app, 'src/styles/tui-theme.css'),
  css = readFileSync(cssPath, 'utf8');
rmSync(cssPath);
symlinkSync(external, cssPath);
assert.match(run(['update', '--apply'], 1), /Blocked symbolic link/);
assert.equal(readFileSync(external, 'utf8'), '/* no changes */');
rmSync(cssPath);
writeFileSync(cssPath, css);

put(
  'astro.config.mjs',
  "import {defineConfig} from 'astro/config';\nimport tailwindcss from '@tailwindcss/vite';\nexport default defineConfig({vite:{plugins:[tailwindcss()]}});\n",
);
for (const block of blocks) {
  const name = 'block/' + block.slug;
  assert.match(run(['add', name, '--diff']), new RegExp(block.slug + '\\.astro'));
  assert(!existsSync(join(app, 'src/components/tui/blocks', block.slug + '.astro')));
  run(['add', name, '--apply']);
}
assert.match(run(['add', 'block/service-health', '--apply']), /"changes": \[\]/);
assert.match(run(['add', 'block/does-not-exist', '--apply'], 1), /Unknown local registry item/);
assert.match(run(['add', 'block/../service-health', '--apply'], 1), /Invalid preset/);
const installImports = blocks
  .map(({ slug }, index) => 'import B' + index + " from '../components/tui/blocks/" + slug + ".astro';")
  .join('\n');
const installPreviews = blocks.map((_block, index) => '<B' + index + ' />').join('\n');
put(
  'src/pages/index.astro',
  `---
import TuiTheme from '../components/tui/TuiTheme.astro';
import Palette from '../components/tui/command-palette.astro';
import Grid from '../components/tui/data-grid.astro';
import StagedForm from '../components/tui/staged-form.astro';
import Dashboard from '../components/tui/OperationsDashboardExample.astro';
${installImports}
---
<TuiTheme>
<Palette trigger="Installed commands" commands={[{label:'Back',href:'#top'}]} />
<Grid label="Installed registry grid" columns={[{key:'name',label:'Name',editor:{type:'text',required:true}}]} rows={[{id:'fixture',cells:{name:'Local only'}}]} />
<StagedForm label="Installed staged form" fields={[{name:"count",label:"Count",type:"number",value:0}]} />
<Dashboard />
${installPreviews}
</TuiTheme>
`,
);
mkdirSync(join(app, 'node_modules/@tailwindcss'), { recursive: true });
for (const name of Object.keys(deps)) {
  symlinkSync(realpathSync(join(root, 'apps/docs/node_modules', name)), join(app, 'node_modules', name), 'dir');
}
const astro = join(app, 'node_modules/astro', JSON.parse(read('node_modules/astro/package.json')).bin.astro);
const build = spawnSync(process.execPath, [astro, 'build'], {
  cwd: app,
  encoding: 'utf8',
  env: { ...process.env, ASTRO_TELEMETRY_DISABLED: '1' },
});
assert.equal(build.status, 0, build.stdout + '\n' + build.stderr);
const html = read('dist/index.html');
for (const proof of [
  'data-tui-theme="nord"',
  'Installed commands',
  'Installed registry grid',
  'Installed staged form',
  'Installed operations sample',
  'Local only',
  'Edit Name for fixture',
])
  assert(html.includes(proof), 'Missing built evidence: ' + proof);
for (const { title } of blocks)
  assert(html.includes(title.replaceAll('&', '&amp;')), 'Missing installed block: ' + title);
for (const empty of [
  'No destinations available',
  'No items to review',
  'No records available',
  'No reported measurements',
  'No events recorded',
  'No details supplied',
  'No checklist steps',
  'No changes.',
  'No progress records',
  'No draft fields configured',
])
  assert(html.includes(empty), 'Missing empty state: ' + empty);
console.log(
  'registry workflow passed: catalog blocks installed, isolated Astro/Tailwind source install, partial/repeat, dry run + diff, incompatible version, dirty files, update, rollback, traversal, dependency and symlink rejection',
);
console.log('fixture preserved at ' + app);
