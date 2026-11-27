import { createHash, randomUUID } from 'node:crypto';
import { existsSync, lstatSync, mkdirSync, readFileSync, realpathSync, renameSync, unlinkSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { spawnSync } from 'node:child_process';

const ledgerPath = '.tui-install.json';
const themePath = 'src/components/tui/tui-theme.json';
const wrapperPath = 'src/components/tui/TuiTheme.astro';
const dashboardPath = 'src/components/tui/OperationsDashboardExample.astro';
const sha = text => createHash('sha256').update(text).digest('hex');
const json = x => JSON.stringify(x,null,2) + '\n';
const validSlug = s => typeof s === 'string' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(s);
const targetPattern = /^(?:src\/components\/tui\/(?:[\w-]+\/)*[\w-]+\.(?:astro|ts|mjs|js|css|json)|src\/styles\/[\w-]+\.css)$/;
const themes = ['dark','light','amber','catppuccin','everforest','gruvbox','nord','osmium','vitesse'];
const presets = {
  frame: ['section-frame'],
  'command-palette': ['command-palette'],
  widgets: ['metric-card','resource-monitor','network-status','agent-status','status-bar'],
  'operations-dashboard': ['operations-panel','resource-monitor','network-status','status-bar'],
};
const wrapper = `---\nimport '../../styles/tui-theme.css';\nimport theme from './tui-theme.json';\n---\n<div data-tui-contract data-tui-theme={theme.name}><slot /></div>\n`;
const dashboard = `---\nimport OperationsPanel from './operations-panel.astro';\nimport ResourceMonitor from './resource-monitor.astro';\nimport NetworkStatus from './network-status.astro';\n---\n<section class="tui-flow" aria-label="Installed operations sample">\n<OperationsPanel label="Fixture jobs" queue={3} active={1} failed={0} />\n<ResourceMonitor label="Fixture resources" resources={[{label:'Memory',used:4,capacity:16,unit:'GiB'}]} />\n<NetworkStatus endpoints={[{name:'Fixture gateway',state:'online'}]} />\n</section>\n`;

function fail(error) {
  console.error('tui: ' + error.message);
  process.exitCode = 1;
}
function takeText(root, name) {
  const p = checked(root,name);
  return existsSync(p) ? readFileSync(p,'utf8') : null;
}
function checked(root,name) {
  if (name !== ledgerPath && !targetPattern.test(name)) throw Error('Blocked non-TUI path: ' + name);
  let p = root;
  for (const part of name.split('/')) {
    p = join(p,part);
    if (existsSync(p) && lstatSync(p).isSymbolicLink()) throw Error('Blocked symbolic link: ' + name);
    if (!existsSync(p)) {
      try { if (lstatSync(p).isSymbolicLink()) throw Error('Blocked symbolic link: ' + name); }
      catch (e) { if(e.code !== 'ENOENT') throw e; }
    }
  }
  if (!p.startsWith(root + sep)) throw Error('Blocked destination outside project: '+ name);
  return p;
}
function write(root,name,value) {
  const path = checked(root,name);
  if (value === null) { if (existsSync(path)) unlinkSync(path); return; }
  mkdirSync(dirname(path),{recursive:true});
  const tmp = path + '.tui-' + randomUUID();
  try { writeFileSync(tmp,value,{flag:'wx'}); renameSync(tmp,path); }
  finally { if (existsSync(tmp)) unlinkSync(tmp); }
}
function isManagedPath(name) {
  return name !== ledgerPath && targetPattern.test(name);
}
function readLedger(root) {
  const text = takeText(root,ledgerPath);
  const ledger = text ? JSON.parse(text) : {schema:1, items:[], files:{}, previous:null};
  if (ledger.schema!==1 || !Array.isArray(ledger.items) || !ledger.items.every(validSlug) || !ledger.files || !Object.entries(ledger.files).every(([path,digest])=>isManagedPath(path)&&typeof digest==='string'&&/^[0-9a-f]{64}$/.test(digest))) {
    throw Error('Invalid local TUI ledger. Inspect ' + ledgerPath + ' before proceeding.');
  }
  if (ledger.previous) {
    const p = ledger.previous;
    if (!Array.isArray(p.items) || !p.items.every(validSlug) || !p.files || !Object.entries(p.files).every(([path,digest])=>isManagedPath(path)&&typeof digest==='string'&&/^[0-9a-f]{64}$/.test(digest)) || !p.undo || !Object.entries(p.undo).every(([path,value])=>isManagedPath(path)&&Object.hasOwn(ledger.files,path)&&(value===null?!Object.hasOwn(p.files,path):typeof value==='string'&&p.files[path]===sha(value)))) throw Error('Invalid rollback metadata.');
  }
  return {ledger,text};
}
function inspectProject(root) {
  const manifest = JSON.parse(readFileSync(join(root,'package.json'),'utf8'));
  const deps = {...manifest.devDependencies,...manifest.dependencies};
  if (!/^[~^]?7\.\d+(?:\.\d+)?$/.test(deps.astro??'') || !/^[~^]?4\.\d+(?:\.\d+)?$/.test(deps.tailwindcss??'')) throw Error('Requires an Astro 7 / Tailwind CSS 4 project. No files changed.');
  return {astro:deps.astro,tailwind:deps.tailwindcss};
}
function readRegistry(path) {
  const root=realpathSync(path);
  const read=name=>{
    if(!validSlug(name))throw Error('Invalid registry item: '+name);
    const file=join(root,name+'.json');
    if(lstatSync(file).isSymbolicLink())throw Error('Registry file must not be a symbolic link');
    return JSON.parse(readFileSync(file,'utf8'));
  };
  const index=read('registry');
  if(index.name!=='astro-tui-components'||!Array.isArray(index.items))throw Error('Not the canonical TUI registry index.');
  return {index,read};
}
const classification=item=>item.name==='theme'?'theme':item.type==='registry:block'?'block':'component';
function discover(path,action,extra,kind){
  if(!path)throw Error('Supply the verified local registry folder via --registry.');
  if(kind&&!['block','component','theme'].includes(kind))throw Error('Choose --kind block, component or theme.');
  const {index,read}=readRegistry(path);
  if(action==='search'){
    const query=(extra??'').trim().toLocaleLowerCase();
    const items=index.items.filter(entry=>(!kind||classification(entry)===kind)&&
      [entry.name,entry.title,entry.description,...(entry.categories??[])].join(' ').toLocaleLowerCase().includes(query));
    console.log(json({action,query,kind:kind??'all',count:items.length,items:items.map(({name,title,description,categories,type})=>({name,title,description,categories,kind:classification({name,type})}))}));
    return;
  }
  if(!validSlug(extra))throw Error('Choose a valid local registry item.');
  const indexed=index.items.find(entry=>entry.name===extra);
  if(!indexed)throw Error('Unknown local registry item: '+extra);
  const item=read(extra);
  if(item.name!==extra||!Array.isArray(item.files))throw Error('Invalid registry manifest: '+extra);
  if(item.files.some(file=>!isManagedPath(file.target)))throw Error('Unsafe registry file target.');
  console.log(json({action,name:extra,kind:classification(indexed),title:item.title,description:item.description,categories:item.categories,dependencies:item.registryDependencies??[],files:item.files.map(file=>file.target)}));
}
function loadRegistry(path, selectors) {
  const {index,read}=readRegistry(path);
  const allowed = new Set(index.items.map(item=>item.name));
  const files = new Map(), seen = new Set(), targets = new Map();
  function include(name) {
    if(seen.has(name)) return;
    if(!allowed.has(name)) throw Error('Unknown local registry item: '+name);
    seen.add(name);
    const item=read(name);
    if(item.name!==name || !Array.isArray(item.files) || (item.registryDependencies!==undefined&&!Array.isArray(item.registryDependencies))) throw Error('Invalid registry manifest: '+name);
    for(const dep of item.registryDependencies??[]){
      if(typeof dep!=='string'||!dep.startsWith('@tui-components/')) throw Error('Only local TUI registry dependencies are allowed.');
      include(dep.slice('@tui-components/'.length));
    }
    for(const f of item.files){
      if(typeof f.target!=='string'||!isManagedPath(f.target)||typeof f.content!=='string'||f.content.length>1_000_000) throw Error('Unsafe registry file target.');
      const prior = targets.get(f.target.toLowerCase());
      if(prior && prior!==f.target) throw Error('Case-insensitive target collision.');
      targets.set(f.target.toLowerCase(),f.target);
      if(files.has(f.target)&&files.get(f.target)!==f.content) throw Error('Registry collision: '+f.target);
      files.set(f.target,f.content);
    }
  }
  include('theme');
  selectors.forEach(name=>include(name));
  return files;
}
function work() {
  const {values,positionals} = parseArgs({allowPositionals:true,options:{target:{type:'string'},registry:{type:'string'},apply:{type:'boolean'},kind:{type:'string'},help:{type:'boolean'},diff:{type:'boolean'},'dry-run':{type:'boolean'}}});
  const [action, raw, value] = positionals;
  const extra = typeof raw==='string' && /^block\/[a-z0-9]+(?:-[a-z0-9]+)*$/.test(raw) && ['add','migrate','init','inspect'].includes(action)
    ? 'block-'+raw.slice(6) : raw;
  if(values.help||!action||action==='help'){
    console.log('tui-workflow.mjs [init | add ITEM|block/SLUG | search [QUERY] | inspect ITEM | theme list | theme apply NAME | tokens generate | tokens validate | audit | migrate [ITEM] | doctor | update | rollback] --target PROJECT --registry LOCAL_R_DIRECTORY [--apply | --dry-run] [--diff] [--kind block|component|theme]');
    return;
  }
  if(values.apply&&values['dry-run']) throw Error('Choose --dry-run or --apply, not both.');
  if(action==='tokens'){
    if(!['generate','validate'].includes(extra))throw Error('Use tokens generate or tokens validate.');
    if(extra==='generate'&&!values.apply){console.log('Dry run: use --apply to regenerate the canonical provider’s artifacts.');return;}
    const generator=fileURLToPath(new URL('./generate-design-tokens.mjs',import.meta.url));
    const result=spawnSync(process.execPath,[generator,...(extra==='validate'?['--check']:[])],{stdio:'inherit'});
    if(result.status!==0)throw Error('Canonical token action failed.');
    return;
  }
  if(action==='theme'&&extra==='list'){console.log(themes.join('\n'));return;}
  if(action==='search'||action==='inspect'){
    if(values.apply)throw Error('Discovery is read-only; omit --apply.');
    discover(values.registry,action,extra,values.kind);return;
  }
  const root = realpathSync(values.target??'.');
  const compat = inspectProject(root);
  const {ledger,text:oldLedger} = readLedger(root);
  const inventory = Object.entries(ledger.files);
  const drift = inventory.filter(([path,hash])=>{const now=takeText(root,path);return now===null||sha(now)!==hash;}).map(([path])=>path);
  if(action==='doctor'||action==='audit'){
    console.log(json({compatible:compat,managedFiles:inventory.length,items:ledger.items,drift}));if(drift.length)process.exitCode=1;return;
  }
  if(drift.length)throw Error('Managed files changed; reconcile without overwriting: '+drift.join(', '));
  if(action==='rollback'){
    if(!ledger.previous) throw Error('There is no previous TUI transaction to roll back.');
    console.log(json({action,apply:!!values.apply,files:Object.keys(ledger.previous.undo)}));
    if(!values.apply)return;
    transact(root,new Map(Object.entries(ledger.previous.undo)),json({schema:1,items:ledger.previous.items,files:ledger.previous.files,previous:null}),oldLedger);
    return;
  }
  const planned = new Map();
  const items = new Set(ledger.items);
  if(action==='theme'&&extra==='apply'){
    if(!themes.includes(value))throw Error('Unknown theme. Use theme list.');
    if(!ledger.files[wrapperPath])throw Error('Run init with --apply before selecting a theme.');
    planned.set(themePath,json({name:value}));
  } else if (['init','add','migrate','update'].includes(action)) {
    if(action==='add'&&!extra)throw Error('Choose an item or preset.');
    if(action==='update'&&!ledger.files[wrapperPath])throw Error('Run init with --apply before update.');
    if(extra){
      if(!validSlug(extra))throw Error('Invalid preset or component name.');
      items.add(extra);
    }
    const selected = [...new Set([...items].flatMap(item=>Object.hasOwn(presets,item)?presets[item]:[item]))];
    if(!values.registry)throw Error('Supply the verified local registry folder via --registry.');
    for(const [name,body] of loadRegistry(values.registry,selected))planned.set(name,body);
    planned.set(wrapperPath,wrapper);
    planned.set(themePath,ledger.files[themePath]?takeText(root,themePath):json({name:'dark'}));
    if(items.has('operations-dashboard'))planned.set(dashboardPath,dashboard);
  } else throw Error('Unknown workflow. Run help.');
  const changed = new Map(), undo = {};
  const nextFiles = {...ledger.files};
  for(const [path,content] of planned){
    const existing=takeText(root,path);
    if(existing!==null && !ledger.files[path] && existing!==content)throw Error('Refusing to overwrite an unmanaged file: '+path);
    if(existing!==content){changed.set(path,content);undo[path]=existing;}
    nextFiles[path]=sha(content);
  }
  const nextItems=[...items].sort();
  const next={schema:1,items:nextItems,files:nextFiles,previous:{items:ledger.items,files:ledger.files,undo}};
  console.log(json({action,apply:!!values.apply,changes:[...changed].map(([path,content])=>({path,before:undo[path]===null?null:sha(undo[path]),after:sha(content)})),unchanged:planned.size-changed.size}));
  if(values.diff) for(const [path,content] of changed) {
    console.log('--- ' + (undo[path]===null?'(new)':path) + '\n+++ ' + path);
    for(const line of (undo[path]??'').trimEnd().split('\n')) if(undo[path]!==null)console.log('-'+line);
    for(const line of content.trimEnd().split('\n'))console.log('+'+line);
  }
  if(!values.apply)return;
  if(!changed.size&&json(nextItems)===json(ledger.items)&&json(nextFiles)===json(ledger.files))return;
  transact(root,changed,json(next),oldLedger);
}
function transact(root,changes,ledger,oldLedger) {
  const before = new Map([...changes.keys()].map(path=>[path,takeText(root,path)]));
  const written=[];
  try { for(const [path,value] of changes){write(root,path,value);written.push(path);} write(root,ledgerPath,ledger); }
  catch(error) {
    for(const path of written.reverse())write(root,path,before.get(path));
    if(takeText(root,ledgerPath)!==oldLedger)write(root,ledgerPath,oldLedger);
    throw error;
  }
}
try { work(); } catch (error) { fail(error); }
