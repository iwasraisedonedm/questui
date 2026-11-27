import {readFileSync,readdirSync} from 'node:fs';
import {resolve} from 'node:path';
import {spawnSync} from 'node:child_process';
import {checkFrameRecipe, proposeDesignRepair, scanDesignSource} from './design-audit.mjs';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url));
const read=p=>readFileSync(resolve(root,p),'utf8');
const tokens=JSON.parse(read('packages/ui/src/design-tokens.json'));
const css=read('packages/ui/src/tokens.css'),theme=css;
const errors=[],findings=[];const strict=process.argv.includes('--strict');
for(const prefix of ['geometry','space','type','rhythm','control','motion'])for(const [key,value] of Object.entries(tokens[prefix]))if(!css.includes('--tui-'+prefix+'-'+key+': '+value+';'))errors.push('Missing token '+prefix+'/'+key);
for(const [density,values] of Object.entries(tokens.density)){const selector='[data-tui-density="'+density+'"]';const start=css.indexOf(selector),end=css.indexOf('}',start);const block=css.slice(start,end);for(const [key,value] of Object.entries(values))if(start<0||!block.includes('--tui-density-'+key+': '+value+';'))errors.push('Missing density '+density+'/'+key);}
for(const name of tokens.themes){const selector='[data-tui-theme="'+name+'"]';const start=theme.indexOf(selector),end=theme.indexOf('}',start);const block=theme.slice(start,end);for(const role of tokens.roles)if(start<0||!block.includes('--tui-'+role+':'))errors.push('Missing theme role '+name+'/'+role);}
// Validate additive token layers and their CSS aliases.
const flatten=(obj,path=[],out=[])=>{for(const [key,value] of Object.entries(obj)){const next=[...path,key];if(value&&typeof value==='object'&&!Array.isArray(value))flatten(value,next,out);else out.push([next,value]);}return out;};
const cssName=path=>'--tui-'+path.map(key=>key.replace(/[A-Z]/g,c=>'-'+c.toLowerCase())).join('-');
const reference=value=>typeof value==='string'&&/^\{[^}]+\}$/.test(value)?value.slice(1,-1):null;
const resolveAlias=(value,seen=new Set())=>{const ref=reference(value);if(!ref)return value;if(seen.has(ref))throw Error('Token alias cycle: '+ref);const target=ref.split('.').reduce((node,key)=>node&&Object.hasOwn(node,key)?node[key]:undefined,tokens);if(target===undefined)throw Error('Missing alias: '+ref);return resolveAlias(target,new Set([...seen,ref]));};
for(const layer of ['primitive','semantic','component']){
 if(!tokens[layer]){errors.push('Missing token layer '+layer);continue;}
 for(const [path,value] of flatten(tokens[layer],[layer])){
  try{resolveAlias(value);}catch(error){errors.push(error.message);}
  const ref=reference(value);
  const expected=Array.isArray(value)?value.map(x=>x.includes(' ')?'"'+x+'"':x).join(', '):ref?'var('+cssName(ref.split('.'))+')':String(value);
  if(!css.includes(cssName(path)+': '+expected+';'))errors.push('Missing layered CSS token '+path.join('.'));
 }
}
// Static contrast for shared text/status, interactive edges and primary action pairs.
// This does not measure composited or caller-supplied colors in rendered widgets.
const luminance=hex=>{
  const digits=hex.slice(1);
  const rgb=(digits.length===3?[...digits].map(x=>x+x).join(''):digits).match(/../g);
  return rgb.map(x=>parseInt(x,16)/255)
    .map(x=>x<=0.04045?x/12.92:((x+0.055)/1.055)**2.4)
    .reduce((sum,x,i)=>sum+x*[0.2126,0.7152,0.0722][i],0);
};
let contrastPairs=0;
for(const name of tokens.themes){
  const palette=tokens.palettes[name];
  const contrast=(ink,surface,min)=>{
    if(!palette?.[ink]||!palette[surface]){errors.push('Missing contrast roles '+name+'/'+ink+'/'+surface);return;}
    const a=luminance(palette[ink]),b=luminance(palette[surface]);
    const ratio=(Math.max(a,b)+0.05)/(Math.min(a,b)+0.05);
    contrastPairs++;
    if(ratio<min)errors.push('Contrast '+name+'/'+ink+' on '+surface+': '+ratio.toFixed(2)+':1 < '+min+':1');
  };
  for(const surface of ['bg','panel','raised']){
    for(const role of ['fg','muted','accent','success','warning','danger'])contrast(role,surface,4.5);
    contrast('control-line',surface,3);
  }
}
const exports=[...read('packages/ui/src/index.ts').matchAll(/export \{ default as (\w+)/g)].map(m=>m[1]);
const sources=readdirSync(resolve(root,'packages/ui/src/components')).filter(p=>p.endsWith('.astro')).map(p=>p.slice(0,-6));
if(new Set(exports).size!==exports.length||JSON.stringify([...exports].sort())!==JSON.stringify([...sources].sort()))errors.push('Export/source inventory mismatch');
const sourceFiles = [
  ...sources.map(name => 'packages/ui/src/components/'+name+'.astro'),
  'packages/ui/src/contract.css',
  'packages/ui/src/components.css',
  'packages/ui/src/widget-region.css',
].sort();
const resolved = Object.fromEntries(flatten(tokens.semantic,['semantic']).map(([path,value]) => [cssName(path),resolveAlias(value)]));
findings.push(...checkFrameRecipe(read('packages/ui/src/contract.css'), 'packages/ui/src/contract.css', resolved));
const squareTokens = new Set(['geometry','semantic','component'].flatMap(layer =>
  flatten(tokens[layer],[layer]).filter(([path,value]) => path.some(key => key === 'radius') &&
    /^0(?:px|em|rem|%)?$/.test(resolveAlias(value))).map(([path]) => 'var('+cssName(path)+')')
));
for (const path of sourceFiles) findings.push(...scanDesignSource(path, read(path), squareTokens));

const inventory = spawnSync(process.execPath,[resolve(root,'scripts/verify-component-inventory.mjs')],{encoding:'utf8'});
if (inventory.status !== 0) errors.push(inventory.error?.message || inventory.stderr.trim() || 'Catalog inventory check failed.');
const flagged = findings.filter(f => f.severity === 'error' || (strict && f.severity === 'warning'));
for (const finding of flagged) errors.push(finding.path+':'+finding.line+' '+finding.rule+' '+finding.value);
const format = f => f.path+':'+f.line+' ['+f.severity+' / static / '+f.rule+'] '+f.value+' — '+(f.reason ?? f.remediation);
const repairPlan = [];
if (process.argv.includes('--repair-plan')) {
  for (const path of sourceFiles) {
    const scoped = findings.filter(f => f.path === path && f.fix);
    if (!scoped.length) continue;
    // Validate the exact replacements against the current source, but never write.
    proposeDesignRepair(read(path), scoped);
    repairPlan.push(...scoped.map(f => ({path,line:f.line,before:f.fix.before,after:f.fix.after})));
  }
}
const summary = {exports:exports.length,themes:tokens.themes.length,contrastPairs,catalogInventory:inventory.status === 0};
if (process.argv.includes('--json')) console.log(JSON.stringify({summary,findings,repairPlan,errors},null,2));
else {
  console.log('Design contract: '+summary.exports+' exports, '+summary.themes+' themes, '+contrastPairs+' static contrast pairs; catalog inventory '+(summary.catalogInventory?'matches.':'failed.'));
  if (findings.length) console.warn(findings.map(format).join('\n'));
  if (process.argv.includes('--repair-plan')) console.log(repairPlan.length ? repairPlan.map(f => f.path+':'+f.line+'\n- '+f.before+'\n+ '+f.after).join('\n') : 'No mechanical repairs proposed. Review remaining findings manually.');
  if (errors.length) console.error(errors.join('\n'));
}
if(errors.length)process.exitCode=1;
