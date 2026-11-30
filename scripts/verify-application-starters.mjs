import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, realpathSync, symlinkSync } from 'node:fs';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { extname, join, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { applicationStarters, starterRoutePaths } from '../templates/application-catalog.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const registry = join(root, 'apps/docs/dist/r');
const installer = join(root, 'scripts/tui-workflow.mjs');
const scaffold = join(root, 'scripts/scaffold-application-starter.mjs');
const scratch = mkdtempSync(join(tmpdir(), 'tui-all-starters-'));
const run = (cwd, script, args, expected = 0) => {
  const result = spawnSync(process.execPath, [script, ...args], {
    cwd,
    encoding: 'utf8',
    env: { ...process.env, ASTRO_TELEMETRY_DISABLED: '1' },
  });
  assert.equal(result.status, expected, result.stdout + '\n' + result.stderr);
  return expected === 0 ? result.stdout : result.stderr;
};
const listed = JSON.parse(run(root, scaffold, ['list']));
assert.equal(listed.length, applicationStarters.length);
assert.deepEqual(
  listed.map((entry) => entry.name),
  applicationStarters.map((entry) => entry.name),
);
assert.match(
  run(root, scaffold, ['../not-a-template', '--out', join(scratch, 'invalid'), '--apply'], 1),
  /exact starter name/,
);
assert(!existsSync(join(scratch, 'invalid')));
const guarded = join(scratch, 'guarded');
symlinkSync(join(scratch, 'absent'), guarded, 'dir');
assert.match(run(root, scaffold, ['analytics-platform', '--out', guarded, '--apply'], 1), /Output already exists/);
assert(!existsSync(join(scratch, 'absent')));
const built = {};
let typed = 0;
for (const { name, kind, selectors, detail, additionalRoutes, firstProof, secondProof } of applicationStarters) {
  const app = join(scratch, name);
  const read = (path) => readFileSync(join(app, path), 'utf8');
  const plan = JSON.parse(run(root, scaffold, [name, '--out', app]));
  assert.deepEqual(plan.routes, starterRoutePaths({ detail, additionalRoutes }));
  assert.equal(plan.apply, false);
  assert(!existsSync(app), 'scaffold plan wrote files');
  assert.equal(JSON.parse(run(root, scaffold, [name, '--out', app, '--apply'])).apply, true);
  assert.match(run(root, scaffold, [name, '--out', app, '--apply'], 1), /Output already exists/);
  const pages = ['src/pages/index.astro', 'src/pages/' + detail + '.astro'];
  const before = pages.map(read);
  const args = (selector, flag) => ['add', selector, '--target', app, '--registry', registry, flag];
  assert.match(run(app, installer, args(selectors[0], '--diff')), /tui-theme\.css/);
  assert(!existsSync(join(app, 'src/components/tui')), 'registry plan wrote files');
  for (const selector of selectors) run(app, installer, args(selector, '--apply'));
  assert.deepEqual(pages.map(read), before, 'registry installation altered caller pages');
  mkdirSync(join(app, 'node_modules/@tailwindcss'), { recursive: true });
  for (const dep of ['astro', 'tailwindcss', '@tailwindcss/vite'])
    symlinkSync(realpathSync(join(root, 'apps/docs/node_modules', dep)), join(app, 'node_modules', dep), 'dir');
  const astro = join(app, 'node_modules/astro', JSON.parse(read('node_modules/astro/package.json')).bin.astro);
  if (kind === 'generated') {
    mkdirSync(join(app, 'node_modules/@astrojs'), { recursive: true });
    for (const dep of ['@astrojs/check', 'typescript'])
      symlinkSync(realpathSync(join(root, 'apps/docs/node_modules', dep)), join(app, 'node_modules', dep), 'dir');
    run(app, astro, ['check']);
    typed++;
  }
  run(app, astro, ['build']);
  const first = read('dist/index.html'),
    second = read('dist/' + detail + '/index.html');
  assert.ok(first.includes(firstProof), name + ' overview evidence missing');
  assert.ok(second.includes(secondProof), name + ' second-route evidence missing');
  assert.ok(first.includes('href="/" aria-current="page"'));
  assert.ok(second.includes('href="/' + detail + '/" aria-current="page"'));
  built[name] = join(app, 'dist');
}

async function openStatic(directory) {
  const server = createServer((req, res) => {
    const route = new URL(req.url, 'http://127.0.0.1').pathname;
    const path = resolve(directory, '.' + (route.endsWith('/') ? route + 'index.html' : route));
    if (!path.startsWith(directory + sep) || !existsSync(path)) {
      res.writeHead(404).end();
      return;
    }
    const type =
      { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript' }[extname(path)] ??
      'application/octet-stream';
    res.writeHead(200, { 'content-type': type }).end(readFileSync(path));
  });
  await new Promise((done) => server.listen(0, '127.0.0.1', done));
  return server;
}

if (process.argv.includes('--browser')) {
  const { chromium } = await import('@playwright/test');
  const browser = await chromium.launch();
  try {
    for (const { name, detail, link } of applicationStarters) {
      const server = await openStatic(built[name]);
      const origin = 'http://127.0.0.1:' + server.address().port;
      const page = await browser.newPage({ viewport: { width: 320, height: 820 } });
      const remote = [];
      page.on('request', (request) => {
        if (new URL(request.url()).origin !== origin) remote.push(request.url());
      });
      try {
        await page.goto(origin + '/');
        const checked = () => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1);
        assert.ok(await checked(), name + ' overflowed overview at 320px');
        const destination = page.getByRole('link', { name: link, exact: true });
        await destination.press('Enter');
        assert.equal(new URL(page.url()).pathname, '/' + detail + '/');
        assert.equal(await destination.getAttribute('aria-current'), 'page');
        assert.ok(await checked(), name + ' overflowed detail at 320px');
        if (name === 'infrastructure-console') {
          await page.getByRole('link', { name: 'Overview', exact: true }).press('Enter');
          const selector = page.getByRole('combobox', { name: 'Service to configure' });
          await selector.press('ArrowDown');
          await selector.press('Enter');
          assert.equal(await selector.inputValue(), 'cache');
          const panel = page.getByRole('region', { name: 'Cache settings' });
          const replicas = panel.getByRole('spinbutton', { name: 'Replicas' });
          const retries = panel.getByRole('spinbutton', { name: 'Retry limit' });
          const review = panel.getByRole('button', { name: 'Review changes' });
          const dialog = panel.getByRole('dialog');
          await replicas.fill('21');
          await review.press('Enter');
          assert.equal(await replicas.getAttribute('aria-invalid'), 'true');
          assert.equal(await replicas.evaluate((el) => el === document.activeElement), true);
          await replicas.fill('3');
          await retries.fill('1');
          await selector.selectOption('gateway');
          assert.equal(
            await page
              .getByRole('region', { name: 'Gateway settings' })
              .getByRole('spinbutton', { name: 'Replicas' })
              .inputValue(),
            '2',
          );
          await selector.selectOption('cache');
          await review.press('Enter');
          assert.deepEqual(await dialog.getByRole('listitem').allTextContents(), [
            'Replicas: 1 → 3',
            'Retry limit: 0 → 1',
          ]);
          assert.equal(await panel.locator('[data-settings-replicas]').textContent(), '1');
          assert.ok(await checked(), 'review overflowed at 320px');
          await dialog.getByRole('button', { name: 'Apply changes' }).press('Enter');
          assert.equal(await panel.locator('[data-settings-replicas]').textContent(), '3');
          assert.equal(await panel.locator('[data-settings-retries]').textContent(), '1');
          await retries.fill('0');
          await review.press('Enter');
          await dialog.getByRole('button', { name: 'Discard changes' }).press('Enter');
          assert.equal(await retries.inputValue(), '1');
          assert.ok(await checked(), 'settings overflowed at 320px');
          await page.reload();
          await selector.selectOption('cache');
          assert.equal(await panel.locator('[data-settings-replicas]').textContent(), '1');
          assert.equal(await panel.locator('[data-settings-retries]').textContent(), '0');
        }
        if (name === 'developer-workbench') {
          await page.evaluate(() => customElements.whenDefined('tui-command-palette').then(() => undefined));
          const palette = page.getByRole('dialog', { name: 'Workbench commands' });
          const search = palette.getByRole('searchbox', { name: 'Search commands' });
          const current = page.getByRole('link', { name: 'Request records', exact: true });
          await current.focus();
          await page.keyboard.press('Control+k');
          await search.waitFor();
          assert.equal(await search.evaluate((node) => node === document.activeElement), true);
          await page.keyboard.press('Escape');
          assert.equal(await current.evaluate((node) => node === document.activeElement), true);
          await page.keyboard.press('Meta+k');
          await search.fill('draft notes');
          await search.press('Enter');
          assert.equal(new URL(page.url()).hash, '#request-draft');
          assert.equal(await page.evaluate(() => document.activeElement.id), 'request-draft');
          const draft = page.getByRole('textbox', { name: 'Request description' });
          await draft.focus();
          await draft.press('Control+k');
          assert.equal(await palette.isVisible(), false);
          await draft.fill('Local evidence only');
          await page.getByRole('button', { name: 'Open commands' }).click();
          await search.fill('repo history');
          await search.press('Enter');
          await page.waitForURL(origin + '/');
          await page.getByRole('button', { name: 'Open commands' }).press('Control+k');
          await search.fill('warning logs');
          await search.press('ArrowDown');
          await palette.getByRole('link', { name: /Find text in build output/ }).press('Enter');
          assert.equal(new URL(page.url()).hash, '#build-output-search');
          assert.equal(await page.evaluate(() => document.activeElement.id), 'build-output-search');
          await page.getByRole('searchbox', { name: 'Find text' }).fill('timing');
          await page.getByRole('status').filter({ hasText: '1 of 2 lines' }).waitFor();
          assert.ok(await checked(), 'developer workbench overflowed at 320px in the keyboard flow');
        }
        if (name === 'crm-workspace') {
          await page.getByRole('textbox', { name: 'Subject' }).fill('Review notes');
          await page.getByRole('textbox', { name: 'Proposed follow-up' }).fill('Check the local snapshot.');
          await page.getByRole('button', { name: 'Review draft' }).click();
          await page.getByText('Draft ready for local review. Nothing was sent.').waitFor();
        }
        if (name === 'analytics-platform') {
          await page.getByRole('searchbox', { name: 'Filter rows' }).fill('acquisition');
          await page.getByRole('status').filter({ hasText: '1 of 2 rows' }).waitFor();
        }
        if (name === 'ai-operations') {
          await page.getByRole('checkbox', { name: 'Review evidence locally', exact: true }).check();
          await page.getByText('2 of 3 complete', { exact: true }).waitFor();
        }
        assert.deepEqual(remote, [], name + ' contacted an external origin');
      } finally {
        await page.close();
        await new Promise((done) => server.close(done));
      }
    }
  } finally {
    await browser.close();
  }
}
console.log(
  JSON.stringify({
    count: Object.keys(built).length,
    routes: Object.values(built)
      .flatMap((dir) => readdirSync(dir, { recursive: true }))
      .filter((path) => path.endsWith('.html')).length,
    typed,
    browser: process.argv.includes('--browser'),
    built,
  }),
);
