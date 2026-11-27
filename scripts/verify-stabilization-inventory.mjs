import {readFileSync,readdirSync} from 'node:fs';
import {resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url));
const read=p=>readFileSync(resolve(root,p),'utf8');
const frozen=JSON.parse(read('design/stabilization/inventory.json'));
const idx=[...read('packages/ui/src/index.ts').matchAll(/export\s*\{\s*default\s+as\s+(\w+)\s*\}\s*from\s*'\.\/components\/([^']+)'/g)].map(m=>({name:m[1],path:'packages/ui/src/components/'+m[2]}));
const reg=[...read('apps/docs/src/lib/registry-components.ts').matchAll(/\{ name: '([^']+)', exportName: '(\w+)' \}/g)].map(m=>({slug:m[1],name:m[2]}));
const readme=[...read('packages/ui/README.md').split('## Components')[1].split('## Themes')[0].matchAll(/\x60(\w+)\x60/g)].map(m=>m[1]);
const sources=readdirSync(resolve(root,'packages/ui/src/components')).filter(p=>p.endsWith('.astro')).map(p=>'packages/ui/src/components/'+p);
const page=read('apps/docs/src/pages/components.astro');
const modules=[...page.matchAll(/import (\w+) from '\.\.\/components\/previews\/([^']+)'/g)].map(m=>({name:m[1],path:'apps/docs/src/components/previews/'+m[2]}));
const errors=[];
function equal(label,actual,expected){if(actual.length!==expected.length||new Set(actual).size!==actual.length||JSON.stringify([...actual].sort())!==JSON.stringify([...expected].sort()))errors.push(label+' parity mismatch');}
const names=frozen.components.map(c=>c.name),slugs=frozen.components.map(c=>c.slug);
if(frozen.count!==349||names.length!==349||new Set(names).size!==349||new Set(slugs).size!==349)errors.push('Invalid frozen inventory');
if(JSON.stringify(idx.map(c=>c.name))!==JSON.stringify(names))errors.push('Export order or membership changed');
equal('source',sources,frozen.components.map(c=>c.path));
equal('export path',idx.map(c=>c.name+':'+c.path),frozen.components.map(c=>c.name+':'+c.path));
equal('registry',reg.map(c=>c.name+':'+c.slug),frozen.components.map(c=>c.name+':'+c.slug));
equal('README',readme,names);
const previewPairs=[];
for(const mod of modules){if(!page.includes('<'+mod.name+' />'))errors.push('Unmounted preview module '+mod.name);for(const m of read(mod.path).matchAll(/<ComponentPreview\s+name="([^"]+)"\s+slug="([^"]+)"/g))previewPairs.push(m[1]+':'+m[2]);}
equal('source preview',previewPairs,frozen.components.map(c=>c.name+':'+c.slug));
if(errors.length){console.error(errors.join('\n'));process.exitCode=1;}else console.log('Frozen inventory: 349 exports, source files, README, registry and source previews match.');
