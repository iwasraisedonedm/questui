import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, readFileSync, realpathSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, resolve, sep } from 'node:path';
import { tmpdir } from 'node:os';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';

const root = fileURLToPath(new URL('../', import.meta.url));
const app = mkdtempSync(join(tmpdir(), 'tui-grid-bench-'));
const counts = [250, 1000, 5000];
function run(file, args) {
  const result = spawnSync(process.execPath, [file, ...args], {
    cwd: app,
    encoding: 'utf8',
    env: { ...process.env, ASTRO_TELEMETRY_DISABLED: '1' },
  });
  assert.equal(result.status, 0, result.stdout + result.stderr);
}
let server, browser;
try {
  writeFileSync(
    join(app, 'package.json'),
    JSON.stringify({
      type: 'module',
      dependencies: { astro: '7.4.13', tailwindcss: '4.3.5', '@tailwindcss/vite': '4.3.5' },
    }),
  );
  run(join(root, 'scripts/tui-workflow.mjs'), [
    'add',
    'data-grid',
    '--registry',
    join(root, 'apps/docs/dist/r'),
    '--target',
    app,
    '--apply',
  ]);
  mkdirSync(join(app, 'node_modules/@tailwindcss'), { recursive: true });
  for (const name of ['astro', 'tailwindcss', '@tailwindcss/vite'])
    symlinkSync(realpathSync(join(root, 'apps/docs/node_modules', name)), join(app, 'node_modules', name), 'dir');
  writeFileSync(
    join(app, 'astro.config.mjs'),
    "import tailwindcss from '@tailwindcss/vite'; export default {vite:{plugins:[tailwindcss()]}};",
  );
  mkdirSync(join(app, 'src/pages'), { recursive: true });
  writeFileSync(
    join(app, 'src/pages/[count].astro'),
    `---
import TuiTheme from '../components/tui/TuiTheme.astro';
import DataGrid from '../components/tui/data-grid.astro';
export function getStaticPaths(){return ${JSON.stringify(counts)}.map(count=>({params:{count:String(count)},props:{count}}));}
const {count}=Astro.props;
const rows=Array.from({length:count},(_,i)=>({id:'svc-'+i,cells:{name:'Service '+i,zone:i%20===0?'Edge':'Core',replicas:i%16}}));
---
<TuiTheme>
<DataGrid label="Benchmark services" columns={[{key:'name',label:'Service'},{key:'zone',label:'Zone'},{key:'replicas',label:'Replicas',type:'number',editor:{type:'number',min:0,max:20}}]} {rows} />
</TuiTheme>
`,
  );
  const astro = join(
    app,
    'node_modules/astro',
    JSON.parse(readFileSync(join(app, 'node_modules/astro/package.json'), 'utf8')).bin.astro,
  );
  run(astro, ['build']);
  const dist = join(app, 'dist');
  server = createServer((req, res) => {
    const pathname = new URL(req.url, 'http://localhost').pathname;
    const filepath = resolve(dist, '.' + (pathname.endsWith('/') ? pathname + 'index.html' : pathname));
    if (!filepath.startsWith(dist + sep)) return res.writeHead(404).end();
    try {
      const data = readFileSync(filepath);
      const type =
        { '.css': 'text/css', '.js': 'text/javascript', '.html': 'text/html' }[extname(filepath)] ??
        'application/octet-stream';
      res.writeHead(200, { 'content-type': type }).end(data);
    } catch {
      res.writeHead(404).end();
    }
  });
  await new Promise((done) => server.listen(0, '127.0.0.1', done));
  browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  const data = [];
  for (const count of counts) {
    const samples = [];
    for (let sample = 0; sample < 5; sample++) {
      await page.goto(`http://127.0.0.1:${server.address().port}/${count}/`);
      await page.locator('[data-cell-edit]').first().waitFor();
      const values = await page.evaluate(async () => {
        const root = document.querySelector('tui-data-table');
        const filter = root.querySelector('[data-table-filter]');
        const sort = root.querySelector('[data-sort-index="2"]');
        const elapsed = async (update) => {
          await new Promise(requestAnimationFrame);
          const start = performance.now();
          update();
          const synchronous = performance.now() - start;
          await new Promise(requestAnimationFrame);
          return { synchronous, frame: performance.now() - start };
        };
        const filtered = await elapsed(() => {
          filter.value = 'edge';
          filter.dispatchEvent(new Event('input', { bubbles: true }));
        });
        const visible = root.querySelectorAll('[data-table-row]:not([hidden])').length;
        filter.value = '';
        filter.dispatchEvent(new Event('input', { bubbles: true }));
        const sorted = await elapsed(() => sort.click());
        const first = root.querySelector('[data-edit-key="replicas"] [data-cell-value]').textContent;
        return { filtered, sorted, visible, first, rows: root.querySelectorAll('[data-table-row]').length };
      });
      assert.equal(values.rows, count);
      assert.equal(values.visible, Math.ceil(count / 20));
      assert.equal(values.first, '0');
      samples.push(values);
    }
    const median = (event, key) =>
      Number(
        samples
          .map((value) => value[event][key])
          .sort((a, b) => a - b)[2]
          .toFixed(1),
      );
    data.push({
      rows: count,
      htmlKiB: Math.round(readFileSync(join(dist, String(count), 'index.html')).length / 1024),
      filterMs: median('filtered', 'synchronous'),
      filterNextFrameMs: median('filtered', 'frame'),
      sortMs: median('sorted', 'synchronous'),
      sortNextFrameMs: median('sorted', 'frame'),
    });
  }
  console.log(JSON.stringify({ browser: browser.version(), viewport: [1280, 900], samples: 5, rows: data }, null, 2));
} finally {
  if (browser) await browser.close();
  if (server) await new Promise((done) => server.close(done));
  rmSync(app, { recursive: true, force: true });
}
