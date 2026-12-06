// Capture the built, local quesTUI specimens, never the reference site.
import { spawnSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, rmSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { resolve } from 'node:path';
import { chromium } from '@playwright/test';

const origin = new URL(process.argv[2] ?? 'http://127.0.0.1:4358');
if (origin.hostname !== '127.0.0.1' && origin.hostname !== 'localhost') throw new Error('Use a local Astro preview.');
const category = 'typeui-terminal';
const output = 'apps/docs/public/catalog-visuals/' + category;
const manifestFile = 'apps/docs/src/lib/catalog/screenshots.json';
const json = await fetch(new URL('/ui-catalog.json', origin)).then(r => r.json());
const directory = json.directories.find(dir => dir.id === category);
const records = directory.sections.flatMap(section => section.families.flatMap(family => family.items));
if (records.length !== 101) throw new Error('Expected 101 wired terminal specimens');
const missing = process.argv.includes('--missing');
const requested = process.argv.slice(3).filter(arg => arg !== '--missing');
if (requested.some(slug => !records.some(entry => entry.id === slug))) throw new Error('Unknown terminal entry.');
const imagePath = slug => output + '/' + slug + '.webp';
const targets = records.filter(entry =>
  (!requested.length || requested.includes(entry.id)) && (!missing || !existsSync(imagePath(entry.id))),
);
const browser = await chromium.launch();
const context = await browser.newContext({
  viewport: {width: 1240, height: 900}, colorScheme: 'dark', reducedMotion:'reduce',
  deviceScaleFactor: 1, locale:'en-US', timezoneId:'UTC',
});
const temp = mkdtempSync(resolve(tmpdir(),'quest-typeui-'));
const screenshots = {};
try {
  await context.route('**/*', route => new URL(route.request().url()).origin === origin.origin ? route.continue() : route.abort());
  mkdirSync(output,{recursive:true});
  async function worker(index) {
    const page = await context.newPage();
    try {
      for (const entry of targets.filter((_entry,i) => i % 4 === index)) {
        const url = new URL(entry.preview,origin);
        const response = await page.goto(url.href,{waitUntil:'load'});
        if (response && !response.ok()) throw new Error('Missing preview (' + response.status() + '): ' + entry.preview);
        await page.evaluate(async () => {
          document.documentElement.dataset.tuiTheme = 'dark';
          await document.fonts.ready;
        });
        let target;
        if (url.pathname.startsWith('/typeui-terminal/')) {
          target = page.locator('[data-typeui-preview]');
          if (entry.id === 'confirm-dialog') {
            await target.getByRole('button',{name:'Discard draft'}).click();
            target = target.getByRole('dialog');
          }
        } else if (url.pathname.startsWith('/components/')) {
          target = page.locator('[data-preview-frame="' + url.hash.replace('#usage-','') + '"]');
        } else if (url.pathname.startsWith('/widgets/')) {
          target = page.locator('[data-widget-recipe]' + url.hash + ' > :nth-child(3)');
        } else {
          const tuile = page.locator('[data-tuile-preview]');
          target = await tuile.count() ? tuile : page.locator('main > :nth-child(4)');
        }
        await target.waitFor({state:'visible'});
        const box = await target.boundingBox();
        if (!box || box.width < 100 || box.height < 35) throw new Error('Empty specimen: ' + entry.id);
        const png = resolve(temp,entry.id + '.png');
        await target.screenshot({path:png, animations:'disabled', caret:'hide', timeout:12000});
        const filename = resolve(temp,entry.id + '.webp');
        const encode = spawnSync('cwebp',['-quiet','-q','90',png,'-o',filename],{encoding:'utf8'});
        if (encode.status !== 0) throw new Error('Could not encode ' + filename + ': ' + (encode.stderr ?? encode.error));
        screenshots[entry.id] = '/catalog-visuals/' + category + '/' + entry.id + '.webp';
      }
    } finally { await page.close(); }
  }
  await Promise.all(Array.from({length:4},(_,index)=>worker(index)));
  for (const {id} of targets) copyFileSync(resolve(temp,id + '.webp'),imagePath(id));
  if (records.every(entry => existsSync(imagePath(entry.id)))) {
    for (const {id} of records) screenshots[id] = '/' + imagePath(id).replace('apps/docs/public/', '');
  }
  const current = JSON.parse(readFileSync(manifestFile,'utf8'));
  current[category] = Object.fromEntries(Object.entries({...current[category],...screenshots}).sort(([a],[b])=>a.localeCompare(b)));
  writeFileSync(manifestFile,JSON.stringify(current,null,2) + '\n');
  console.log('Captured ' + targets.length + ' local specimens; ' + Object.keys(current[category]).length + ' catalog screenshots.');
} finally {
  await browser.close();
  rmSync(temp,{recursive:true,force:true});
}
