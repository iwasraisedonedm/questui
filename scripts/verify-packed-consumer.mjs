import assert from 'node:assert/strict';
import {
  cpSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  renameSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import { gzipSync } from 'node:zlib';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const packageRoot = resolve(root, 'packages/ui');
const fixtureRoot = resolve(root, 'tests/consumer-fixture');
const packageManifest = JSON.parse(readFileSync(join(packageRoot, 'package.json'), 'utf8'));
const runRoot = mkdtempSync(join(tmpdir(), 'tui-components-packed-consumer-'));
const artifactDir = join(runRoot, 'artifact');
const consumerDir = join(runRoot, 'consumer');
mkdirSync(artifactDir);

function run(command, args, cwd) {
  const result = spawnSync(command, args, { cwd, encoding: 'utf8' });
  if (result.stdout) process.stdout.write(result.stdout);
  if (result.stderr) process.stderr.write(result.stderr);
  if (result.status !== 0) throw new Error(`${command} ${args.join(' ')} failed with status ${result.status}`);
}

const archiveFlagIndex = process.argv.indexOf('--archive');
let archivePath;
if (archiveFlagIndex >= 0) {
  const providedArchive = process.argv[archiveFlagIndex + 1];
  assert.ok(providedArchive, 'provide a path after --archive');
  archivePath = resolve(providedArchive);
  assert.ok(existsSync(archivePath), `provided package archive does not exist: ${archivePath}`);
} else {
  run('pnpm', ['build'], packageRoot);
  run('pnpm', ['pack', '--pack-destination', artifactDir], packageRoot);
  const archives = readdirSync(artifactDir).filter((name) => name.endsWith('.tgz'));
  assert.equal(archives.length, 1, 'package pack should produce exactly one tarball');
  archivePath = join(artifactDir, archives[0]);
}

cpSync(fixtureRoot, consumerDir, { recursive: true });
const manifestPath = join(consumerDir, 'package.json');
const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'));
manifest.dependencies[packageManifest.name] = `file:${archivePath}`;
writeFileSync(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`);

run('pnpm', ['install', '--no-frozen-lockfile'], consumerDir);
run('pnpm', ['exec', 'astro', 'build'], consumerDir);

const distDir = join(consumerDir, 'dist');
const html = readFileSync(join(distDir, 'index.html'), 'utf8');
assert.match(html, /Packed component consumer passed/, 'Astro output should render an imported package component page');
assert.match(html, /data-tui-theme="dark"/, 'consumer theme markup should render');
assert.match(html, /Open terminal/, 'named Button component should render');
assert.match(html, /SYSTEM READY/, 'packed Typewriter helper should render');
assert.match(html, /GLYPH READY/, 'packed CharacterReveal helper should render');
assert.match(html, /CONTENT READY/, 'packed Reveal should render');
assert.match(html, /PACKED NAVIGATION/, 'packed DashboardShell should render its named slot');
assert.match(html, /PACKED PROMPT/, 'packed AgentWorkspace should render its composer slot');
for (const label of [
  'PACKED COMMANDS',
  'PACKED DATA GRID',
  'PACKED STAGED FORM',
  'PACKED RESOURCE',
  'PACKED TOKEN COST',
]) {
  assert.ok(html.includes(label), 'packed cross-family fixture did not render: ' + label);
}
assert.match(html, /Linear scale: 0 ms to 24 ms/, 'packed chart should disclose its actual domain');
assert.match(html, /<td>0 ms<\/td>/, 'packed chart data must not suppress a measured zero');
const packedAgent = html.match(/id="packed-agent"[^>]*>([\s\S]*?)<\/section>/)?.[1];
assert.ok(packedAgent, 'packed AgentWorkspace should preserve its ID');
assert.doesNotMatch(packedAgent, /<(aside|footer)\b/, 'omitted roster and tools should not create empty panes');

const cssAssets = readdirSync(join(distDir, '_astro')).filter((name) => name.endsWith('.css'));
assert.ok(cssAssets.length > 0, 'Astro output should contain generated CSS');
const css = cssAssets.map((name) => readFileSync(join(distDir, '_astro', name), 'utf8')).join('\n');
assert.match(css, /\.tui-box/, 'packed package component styles should be present in generated CSS');
assert.match(css, /\.border-terminal-accent/, 'component Tailwind utilities should be present in generated CSS');
assert.match(css, /--tui-accent/, 'packed package theme tokens should be present in generated CSS');
assert.match(css, /\.tui-text-motion/, 'packed text motion styles should be present');
assert.match(css, /\.tui-reveal/, 'packed reveal styles should be present');
assert.match(css, /\.tui-widget-region/, 'packed workbench layout styles should be present');
assert.match(css, /@container tui-widget-region/, 'packed CSS should retain the widget region query');

console.log(
  `packed consumer verification passed: Node ${process.version}, Astro ${manifest.dependencies.astro}, Tailwind ${manifest.dependencies.tailwindcss}, static output`,
);
console.log(`fixture preserved for inspection at ${runRoot}`);

if (process.argv.includes('--compare-css')) {
  // One installed tarball and identical application HTML for both builds.
  cpSync(join(consumerDir, 'css-probe.astro'), join(consumerDir, 'src', 'pages', 'index.astro'));
  for (const mode of ['full', 'source']) {
    if (mode === 'source') cpSync(join(consumerDir, 'css-probe-source.css'), join(consumerDir, 'src', 'styles.css'));
    run('pnpm', ['exec', 'astro', 'build'], consumerDir);
    renameSync(distDir, join(consumerDir, 'dist-' + mode));
  }

  const measure = (mode) => {
    const output = join(consumerDir, 'dist-' + mode);
    const assets = readdirSync(join(output, '_astro')).filter((name) => name.endsWith('.css'));
    assert.equal(assets.length, 1, 'the one-route comparison expects one emitted stylesheet');
    const bytes = readFileSync(join(output, '_astro', assets[0]));
    const html = readFileSync(join(output, 'index.html'), 'utf8');
    assert.ok(html.includes('/_astro/' + assets[0]), 'the page must link the measured stylesheet');
    return { raw: bytes.length, gzip: gzipSync(bytes).length };
  };
  const full = measure('full');
  const source = measure('source');
  console.log(JSON.stringify({ full, source, gzipReductionPercent: Math.round((1 - source.gzip / full.gzip) * 100) }));

  const { chromium } = await import('@playwright/test');
  const browser = await chromium.launch();
  try {
    const snapshots = [];
    for (const mode of ['full', 'source']) {
      const page = await browser.newPage({ viewport: { width: 390, height: 760 } });
      const origin = 'https://css-probe.invalid';
      const directory = join(consumerDir, 'dist-' + mode);
      await page.route('**/*', async (route) => {
        const url = new URL(route.request().url());
        const path = url.pathname === '/' ? 'index.html' : url.pathname.slice(1);
        if (url.origin !== origin || !/^(index\.html|_astro\/[a-z0-9._-]+)$/i.test(path)) return route.abort();
        return route.fulfill({ path: join(directory, path) });
      });
      await page.goto(origin);
      const modes = [];
      for (const width of [390, 900]) {
        await page.setViewportSize({ width, height: 760 });
        await page.getByRole('button', { name: 'Choose start date' }).press('Enter');
        const selection = page.locator('[role="gridcell"][aria-selected="true"] > button');
        await selection.waitFor({ state: 'visible' });
        assert.equal(await selection.getAttribute('data-tui-date-value'), '2026-06-15');
        assert.equal(await selection.evaluate((button) => button === document.activeElement), true);
        const styles = await page.evaluate(() =>
          [
            [
              document.querySelector('#probe-action'),
              ['alignItems', 'paddingInlineStart', 'backgroundColor', 'color', 'borderRadius'],
            ],
            [document.querySelector('#probe-badge'), ['display', 'paddingInlineStart', 'color']],
            [document.querySelector('#probe-layout'), ['display', 'gap', 'gridTemplateColumns']],
            [
              document.querySelector('[aria-selected="true"] > button'),
              ['backgroundColor', 'borderColor', 'outlineStyle'],
            ],
          ].map(([element, properties]) => properties.map((property) => getComputedStyle(element)[property])),
        );
        modes.push(styles);
        await page.keyboard.press('ArrowRight');
        assert.equal(await page.evaluate(() => document.activeElement.dataset.tuiDateValue), '2026-06-16');
        assert.equal(await selection.getAttribute('data-tui-date-value'), '2026-06-15');
        await page.keyboard.press('Escape');
        assert.equal(
          await page
            .getByRole('button', { name: 'Choose start date' })
            .evaluate((button) => button === document.activeElement),
          true,
        );
      }
      snapshots.push(modes);
      await page.close();
    }
    assert.deepEqual(snapshots[0], snapshots[1], 'source and full imports must preserve probe styles');
    assert.equal(snapshots[1][0][0][0], 'center', 'probe must exercise a package-only utility');
    assert.equal(snapshots[1][0][2][2].split(' ').length, 1, 'narrow probe has one grid track');
    assert.equal(snapshots[1][1][2][2].split(' ').length, 2, 'wide probe has two grid tracks');
    console.log(
      'Chromium comparison passed: representative computed styles and date grid interaction at 390px and 900px.',
    );
  } finally {
    await browser.close();
  }
}
