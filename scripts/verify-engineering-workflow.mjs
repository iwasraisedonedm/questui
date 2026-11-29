import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { cpSync, readFileSync, writeFileSync, mkdtempSync, mkdirSync, readdirSync, existsSync } from 'node:fs';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { dirname, extname, join, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';

const repo = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const scratch = mkdtempSync(join(tmpdir(), 'tui-engineering-'));
const target = join(scratch, 'service-desk');
const archive = join(scratch, 'skill.zip');
const skill = join(scratch, 'tui-design-engineering');
const read = (path) => readFileSync(join(target, path), 'utf8');
const write = (path, value) => {
  const dest = join(target, path);
  mkdirSync(dirname(dest), { recursive: true });
  writeFileSync(dest, value);
};
const hash = (value) => createHash('sha256').update(value).digest('hex');
function run(cmd, args, { cwd = repo, expected = 0 } = {}) {
  const result = spawnSync(cmd, args, {
    cwd,
    encoding: 'utf8',
    maxBuffer: 8 * 1024 * 1024,
    env: { ...process.env, ASTRO_TELEMETRY_DISABLED: '1', npm_config_offline: 'true', XDG_RUNTIME_DIR: scratch },
  });
  assert.equal(result.status, expected, [cmd, ...args, '\n', result.stdout, result.stderr, result.error].join(' '));
  return result.stdout.trim();
}
const fromSkill = (name, ...args) => run(process.execPath, [join(skill, 'scripts', name), ...args]);
const audit = () => JSON.parse(fromSkill('audit.mjs', '--root', target));
const baselineFolder = join(skill, 'assets/baseline');
try {
  // Reference, extract, contract: exact shipped sources in a standalone environment.
  run('python3', ['scripts/package-tui-skill.py', '--out', archive]);
  run('unzip', ['-q', archive, '-d', scratch]);
  const p = JSON.parse(readFileSync(join(skill, 'assets/PROVENANCE.json')));
  for (const [path, entry] of Object.entries(p.inputs))
    assert.equal(hash(readFileSync(join(skill, path))), entry.sha256);
  const canonical = JSON.parse(
    fromSkill('resolve-provider.mjs', '--repo', repo, '--ref', p.fallback_commit, '--query', 'Box'),
  );
  assert.equal(canonical.match.name, 'Box');
  assert.equal(
    JSON.parse(
      fromSkill('resolve-provider.mjs', '--repo', repo, '--ref', p.fallback_commit, '--query', 'widget-workbench'),
    ).status,
    'composition',
  );
  assert.equal(
    JSON.parse(
      fromSkill('resolve-provider.mjs', '--repo', repo, '--ref', p.fallback_commit, '--query', 'not-a-tui-export'),
    ).status,
    'missing',
  );
  run(
    process.execPath,
    [join(skill, 'scripts/resolve-provider.mjs'), '--repo', repo, '--ref', 'main', '--query', 'Box'],
    { expected: 1 },
  );
  const baselineTokens = join(baselineFolder, 'packages/ui/src/design-tokens.json');
  const broken = JSON.parse(readFileSync(baselineTokens, 'utf8'));
  const themeCount = broken.themes.length;
  assert.equal(JSON.parse(fromSkill('validate-tokens.mjs', baselineTokens)).themes, themeCount);
  broken.semantic.radius.surface = '{semantic.radius.surface}';
  const brokenPath = join(scratch, 'broken-tokens.json');
  writeFileSync(brokenPath, JSON.stringify(broken));
  run(process.execPath, [join(skill, 'scripts/validate-tokens.mjs'), brokenPath], { expected: 1 });

  // Inventory and baseline Astro behavior.
  cpSync(join(repo, 'tests/engineering-fixture'), target, { recursive: true });
  const inventory = JSON.parse(fromSkill('inventory.mjs', '--root', target));
  assert.deepEqual(inventory.routes, ['src/pages/help.astro', 'src/pages/index.astro']);
  assert.deepEqual(inventory.layouts, ['src/layouts/ServiceLayout.astro']);
  assert.deepEqual(inventory.styles, ['src/styles.css']);
  const baselineHashes = ['src/lib/services.mjs', 'src/pages/help.astro'].map((path) => hash(read(path)));
  assert.ok(audit().findings.some((f) => f.rule === 'radius' && f.path === 'src/styles.css'));
  const manifest = JSON.parse(read('package.json'));
  delete manifest.dependencies['astro-tui-components'];
  write('package.json', JSON.stringify(manifest, null, 2) + '\n');
  run('pnpm', ['install', '--offline', '--no-frozen-lockfile'], { cwd: target });
  run('pnpm', ['build'], { cwd: target });
  const originalMarkup = read('dist/index.html');
  assert.match(originalMarkup, /Unavailable/);

  // Foundation, widgets and migration: use the verified packed canonical component.
  const artifact = join(scratch, 'packed');
  mkdirSync(artifact);
  run('pnpm', ['build'], { cwd: join(repo, 'packages/ui') });
  run('pnpm', ['pack', '--pack-destination', artifact], { cwd: join(repo, 'packages/ui') });
  const packed = readdirSync(artifact).find((f) => f.endsWith('.tgz'));
  assert.ok(packed);
  manifest.dependencies['astro-tui-components'] = 'file:' + join(artifact, packed);
  write('package.json', JSON.stringify(manifest, null, 2) + '\n');
  run('pnpm', ['install', '--offline', '--no-frozen-lockfile'], { cwd: target });
  const originalPage = read('src/pages/index.astro');
  write(
    'src/pages/index.astro',
    originalPage
      .replace('import ServiceLayout', "import { Box } from 'astro-tui-components';\nimport ServiceLayout")
      .replace('<section aria-labelledby="services-title">', '<Box variant="square" aria-labelledby="services-title">')
      .replace('</section>', '</Box>'),
  );
  write(
    'src/layouts/ServiceLayout.astro',
    read('src/layouts/ServiceLayout.astro').replace(
      '<body>',
      '<body data-tui-theme="dark" data-tui-density="compact">',
    ),
  );
  const oldStyle = read('src/styles.css');
  const repairedStyle =
    "@import 'astro-tui-components/styles.css';\nbody { max-width:54rem; margin-inline:auto; padding:var(--tui-density-pad); font-family:var(--tui-font-mono); background:var(--tui-bg); color:var(--tui-fg); }\nmain .tui-box { padding:var(--tui-density-pad); }\n:focus-visible { outline: var(--tui-geometry-emphasis) solid var(--tui-accent); }\n";
  assert.equal(read('src/styles.css'), oldStyle, 'audit must not mutate the target');
  write('src/styles.css', repairedStyle);

  // Target-specific documentation and tooling, consolidated under the fixture's conventions.
  for (const [name, body] of Object.entries({
    AGENTS: 'Use the project pnpm commands; preserve filter semantics, URLs, keyboard and caller snapshot.',
    DESIGN:
      'Square terminal service desk; use caller snapshot text and native controls. See docs/design/ENGINEERING.md.',
    DESIGNTOKENS:
      'Pinned canonical token JSON recorded in design-tokens/source.json. Runtime CSS is from the exact packed provider.',
    BRAND: 'Operations service desk, compact mono, low ornament and explicit state messaging.',
    COMPONENTS:
      'Canonical Box frame, native search control, named status and native service list. Navigation belongs to ServiceLayout.',
  }))
    write(name + '.md', '# ' + name + '\n\n' + body + '\n');
  write('design-tokens/source.json', readFileSync(join(baselineFolder, 'packages/ui/src/design-tokens.json')));
  write(
    'docs/design/ENGINEERING.md',
    [
      '# Fixture engineering record',
      'Principles: square, dense, honest native status; reference: pinned canonical CONCEPT/design.',
      'Typography/color/spacing/borders: canonical token JSON and package CSS; iconography: text only.',
      'Layout/responsive: native flex-free list and shared shell; motion: none; accessibility: labels, Tab and live status.',
      'States: baseline Ready/Unavailable, filtered set and empty result; no fake backend.',
      'Specifications: Box, native search and layout. Plan: shell, service route, narrow repair. Coverage: both routes.',
      'Verification: baseline and migrated builds, static audit, Chromium; rollback: restore fixture baseline files.',
      'Styles: canonical reset/theme/motion/utilities; local global, layout and focus styles. No duplicated layers.',
    ].join('\n') + '\n',
  );
  assert.equal(
    JSON.parse(fromSkill('validate-tokens.mjs', join(target, 'design-tokens/source.json'))).themes,
    themeCount,
  );
  const after = JSON.parse(fromSkill('inventory.mjs', '--root', target));
  for (const path of [
    'AGENTS.md',
    'DESIGN.md',
    'DESIGNTOKENS.md',
    'BRAND.md',
    'COMPONENTS.md',
    'docs/design/ENGINEERING.md',
    'design-tokens/source.json',
  ])
    assert.ok(after.files.includes(path), path);
  assert.deepEqual(after.routes, inventory.routes);
  assert.deepEqual(
    ['src/lib/services.mjs', 'src/pages/help.astro'].map((path) => hash(read(path))),
    baselineHashes,
  );
  assert.equal(read('src/pages/index.astro').split('<script>')[1], originalPage.split('<script>')[1]);
  assert.deepEqual(audit().findings, []);
  run('pnpm', ['build'], { cwd: target });
  assert.match(read('dist/index.html'), /tui-box/);
  assert.match(read('dist/help/index.html'), /Missing observations are not zero/);

  // Offline invocation: no resolver path and no modular plugin, only the named fallback props/styles.
  const offline = join(scratch, 'offline');
  mkdirSync(offline);
  cpSync(join(target, 'node_modules'), join(offline, 'node_modules'), { recursive: true, verbatimSymlinks: true });
  writeFileSync(
    join(offline, 'astro.config.mjs'),
    read('astro.config.mjs').replace("output: 'static'", "output: 'static', base: '/offline'"),
  );
  mkdirSync(join(offline, 'src/pages'), { recursive: true });
  const offlineManifest = structuredClone(manifest);
  delete offlineManifest.dependencies['astro-tui-components'];
  writeFileSync(join(offline, 'package.json'), JSON.stringify(offlineManifest));
  cpSync(join(skill, 'assets/OfflineFrame.astro'), join(offline, 'src/OfflineFrame.astro'));
  for (const css of ['tokens.css', 'contract.css'])
    cpSync(join(baselineFolder, 'packages/ui/src', css), join(offline, 'src', css));
  writeFileSync(
    join(offline, 'src/pages/index.astro'),
    "---\nimport Frame from '../OfflineFrame.astro';\nimport '../tokens.css';\nimport '../contract.css';\n---\n<Frame label=\"Offline\"><h1>Offline fallback</h1></Frame>\n",
  );
  run('pnpm', ['build'], { cwd: offline });
  assert.match(readFileSync(join(offline, 'dist/index.html'), 'utf8'), /tui-frame/);

  const server = createServer((req, res) => {
    const route = new URL(req.url, 'http://127.0.0.1').pathname;
    const offlineRoute = route.startsWith('/offline/');
    const root = join(offlineRoute ? offline : target, 'dist');
    const relative = offlineRoute ? route.slice('/offline'.length) : route;
    const path = resolve(root, '.' + (relative.endsWith('/') ? relative + 'index.html' : relative));
    if (!path.startsWith(root + sep) || !existsSync(path)) {
      res.writeHead(404).end();
      return;
    }
    const type = { '.js': 'text/javascript', '.css': 'text/css', '.html': 'text/html' }[extname(path)];
    res.writeHead(200, { 'content-type': type || 'application/octet-stream' }).end(readFileSync(path));
  });
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  try {
    const browser = await chromium.launch();
    try {
      const base = 'http://127.0.0.1:' + server.address().port;
      const page = await browser.newPage({ viewport: { width: 320, height: 800 }, reducedMotion: 'reduce' });
      await page.goto(base + '/');
      await page.keyboard.press('Tab');
      await page.keyboard.press('Tab');
      await page.keyboard.press('Tab');
      const query = page.getByRole('searchbox', { name: 'Filter services' });
      assert.ok(await query.evaluate((el) => document.activeElement === el));
      assert.ok(await page.getByText('No latency data').isVisible());
      await query.fill('QUEUE');
      await page.getByText('1 service', { exact: true }).waitFor();
      assert.equal(await page.locator('[data-service]:visible').count(), 1);
      await query.fill('nothing');
      await page.getByText('No services match').waitFor();
      await query.clear();
      await page.getByText('2 services', { exact: true }).waitFor();
      const frames = page.locator('.tui-box').first();
      assert.equal(await frames.evaluate((el) => getComputedStyle(el).borderTopLeftRadius), '0px');
      for (const width of [320, 1280]) {
        await page.setViewportSize({ width, height: 800 });
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
      }
      await page.getByRole('link', { name: 'Help', exact: true }).click();
      await page.getByRole('heading', { name: 'Help' }).waitFor();
      await page.goto(base + '/offline/');
      await page.getByRole('heading', { name: 'Offline fallback' }).waitFor();
    } finally {
      await browser.close();
    }
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
  console.log(
    'Engineering workflow verified: baseline/migrated Astro fixture, independent packaged skill, pinned exact/composition/missing resolution, no-write audit/repair, scope/docs, offline build, and Chromium native filter/navigation at 320/1280px.',
  );
  console.log('Isolated evidence workspace: ' + scratch);
} catch (error) {
  console.error('Isolated evidence workspace: ' + scratch);
  throw error;
}
