import {readFileSync,readdirSync} from 'node:fs';
import {resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url));
const read=p=>readFileSync(resolve(root,p),'utf8');
const tokens=JSON.parse(read('packages/ui/src/design-tokens.json'));
const css=read('packages/ui/src/contract.css'),theme=read('packages/ui/src/theme.css');
const errors=[],findings=[];const strict=process.argv.includes('--strict');
for(const prefix of ['geometry','space','type','rhythm','control','motion'])for(const [key,value] of Object.entries(tokens[prefix]))if(!css.includes('--tui-'+prefix+'-'+key+': '+value+';'))errors.push('Missing token '+prefix+'/'+key);
for(const [density,values] of Object.entries(tokens.density)){const selector='[data-tui-density="'+density+'"]';const start=css.indexOf(selector),end=css.indexOf('}',start);const block=css.slice(start,end);for(const [key,value] of Object.entries(values))if(start<0||!block.includes('--tui-density-'+key+': '+value+';'))errors.push('Missing density '+density+'/'+key);}
for(const name of tokens.themes){const selector='[data-tui-theme="'+name+'"]';const start=theme.indexOf(selector),end=theme.indexOf('}',start);const block=theme.slice(start,end);for(const role of tokens.roles)if(start<0||!block.includes('--tui-'+role+':'))errors.push('Missing theme role '+name+'/'+role);}
const exports=[...read('packages/ui/src/index.ts').matchAll(/export \{ default as (\w+)/g)].map(m=>m[1]);
const sources=readdirSync(resolve(root,'packages/ui/src/components')).filter(p=>p.endsWith('.astro')).map(p=>p.slice(0,-6));
if(new Set(exports).size!==exports.length||JSON.stringify([...exports].sort())!==JSON.stringify([...sources].sort()))errors.push('Export/source inventory mismatch');
for(const name of exports){const source=read('packages/ui/src/components/'+name+'.astro');for(const [rule,regex] of [['radius',/\brounded(?:-(?!none\b)[\w-]+)?(?=[\s"'`])/g],['literal color',/\b(?:bg|text|border|fill|stroke)-\[#(?:[0-9a-f]{3,8})\]/gi],['arbitrary spacing',/\b(?:p[trblxyse]?|m[trblxyse]?|gap(?:-[xy])?)-\[[^\]]+\]/g]]){const matches=[...source.matchAll(regex)];if(matches.length)findings.push(name+': '+rule+' ('+matches.length+')');}}
console.log('Design contract: '+exports.length+' exports, '+tokens.themes.length+' themes; '+findings.length+' heuristic finding groups.');
if(findings.length)console.warn(findings.join('\n'));
if(strict&&findings.length)errors.push('Strict design audit found unresolved styling patterns.');
if(errors.length){console.error(errors.join('\n'));process.exitCode=1;}
