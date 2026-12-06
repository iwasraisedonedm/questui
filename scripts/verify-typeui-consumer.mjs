import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, realpathSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { typeuiTerminal } from '../packages/blocks/src/typeui-terminal/catalog.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const registry = join(root,'apps/docs/dist/r');
const recipes = typeuiTerminal.filter(({recipe})=>recipe);
const project = mkdtempSync(join(tmpdir(),'tui-terminal-consumer-'));
const run = (...args) => execFileSync(process.execPath,args,{cwd:project,encoding:'utf8',env:{...process.env,ASTRO_TELEMETRY_DISABLED:'1'}});
try {
  assert.ok(existsSync(join(registry,'registry.json')), 'Build the registry first.');
  for (const file of ['package.json','astro.config.mjs']) {
    writeFileSync(join(project,file),readFileSync(join(root,'templates/infrastructure-console',file)));
  }
  mkdirSync(join(project,'src/pages'),{recursive:true});
  mkdirSync(join(project,'node_modules/@tailwindcss'),{recursive:true});
  for (const dep of ['astro','tailwindcss','@tailwindcss/vite']) {
    symlinkSync(realpathSync(join(root,'apps/docs/node_modules',dep)),join(project,'node_modules',dep),'dir');
  }
  const workflow = join(root,'scripts/tui-workflow.mjs');
  for (const {resource} of recipes) run(workflow,'add',resource,'--target',project,'--registry',registry,'--apply');
  const audit = JSON.parse(run(workflow,'audit','--target',project));
  assert.deepEqual(audit.drift,[]);
  for (const {resource} of recipes) assert.ok(audit.items.includes(resource),resource);
  writeFileSync(join(project,'src/pages/index.astro'),[
    '---',
    "import TuiTheme from '../components/tui/TuiTheme.astro';",
    ...recipes.map(({slug},index)=>"import Scene" + index + " from '../components/tui/typeui/" + slug + ".astro';"),
    '---',
    '<TuiTheme><main>',
    ...recipes.map(({slug},index)=>'<div data-consumer="' + slug + '"><Scene' + index + ' /></div>'),
    '</main></TuiTheme>',
  ].join('\n'));
  const bin = JSON.parse(readFileSync(join(project,'node_modules/astro/package.json'),'utf8')).bin.astro;
  run(join(project,'node_modules/astro',bin),'build');
  const html = readFileSync(join(project,'dist/index.html'),'utf8');
  for (const {slug} of recipes) assert.ok(html.includes('data-consumer="' + slug + '"'),slug);
  console.log('Installed and rendered ' + recipes.length + ' TypeUI terminal recipes in a clean Astro/Tailwind consumer.');
} finally {
  rmSync(project,{recursive:true,force:true});
}
