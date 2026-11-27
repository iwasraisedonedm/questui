import assert from 'node:assert/strict';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, realpathSync, symlinkSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const root=fileURLToPath(new URL('../',import.meta.url));
const registry=join(root,'apps/docs/dist/r');
const installer=join(root,'scripts/tui-workflow.mjs');
const cases=[
  {
    name:'ai-operations',
    selectors:['workspace-navigation','multi-agent-workspace','token-budget-meter','agent-review-queue','agent-approval-checklist'].map(name=>'block/'+name),
    second:'review', firstProof:/0 \/ 128000 tokens/, secondProof:/Review evidence locally/,
  },
  {
    name:'developer-workbench',
    selectors:['block/workspace-navigation','block/repository-change-summary','terminal-output','block/api-response-inspector','block/request-draft'],
    second:'requests', firstProof:/Documentation build complete/, secondProof:/Review draft/,
  },
];
const built={};
for(const {name,selectors,second,firstProof,secondProof} of cases){
  const app=mkdtempSync(join(tmpdir(),'tui-'+name+'-'));
  cpSync(join(root,'templates',name),app,{recursive:true});
  const read=path=>readFileSync(join(app,path),'utf8');
  const before=['src/pages/index.astro','src/pages/'+second+'.astro'].map(read);
  const run=(script,args)=>{
    const result=spawnSync(process.execPath,[script,...args],{cwd:app,encoding:'utf8',env:{...process.env,ASTRO_TELEMETRY_DISABLED:'1'}});
    assert.equal(result.status,0,result.stdout+'\n'+result.stderr);
    return result.stdout;
  };
  assert.match(run(installer,['add',selectors[0],'--target',app,'--registry',registry,'--diff']),/tui-theme\.css/);
  assert(!existsSync(join(app,'src/components/tui')),'dry run wrote managed sources');
  for(const selector of selectors)run(installer,['add',selector,'--target',app,'--registry',registry,'--apply']);
  assert.deepEqual(['src/pages/index.astro','src/pages/'+second+'.astro'].map(read),before,'user pages changed');
  mkdirSync(join(app,'node_modules/@tailwindcss'),{recursive:true});
  for(const dep of ['astro','tailwindcss','@tailwindcss/vite'])symlinkSync(realpathSync(join(root,'apps/docs/node_modules',dep)),join(app,'node_modules',dep),'dir');
  run(join(app,'node_modules/astro',JSON.parse(read('node_modules/astro/package.json')).bin.astro),['build']);
  const first=read('dist/index.html'),detail=read('dist/'+second+'/index.html');
  assert.match(first,firstProof);assert.match(detail,secondProof);
  assert.ok(first.includes('href="/" aria-current="page"'));
  assert.ok(detail.includes('href="/'+second+'/\" aria-current="page"'));
  built[name]=join(app,'dist');
}
console.log(JSON.stringify(built));
