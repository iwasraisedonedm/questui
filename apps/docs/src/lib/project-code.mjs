import { applicationStarters } from '../../../../templates/application-catalog.mjs';
import { pageVariants } from '../../../../templates/publication/catalog.mjs';
import { scaffoldProject } from '../../../../scripts/lib/scaffold-project.mjs';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const starters = new Map(applicationStarters.map((starter) => ['starter-' + starter.name, starter]));
const pages = new Map(pageVariants.map((page) => ['page-' + page.kind + '-' + page.variant, page]));
const workbenchNames = ['comparison-workbench', 'interaction-workbench'];
export const projectCodeNames = [...starters.keys(), ...pages.keys(), ...workbenchNames.map((x) => 'workbench-' + x)];

/** @param {string} root @param {string} name @param {(selector: string) => Promise<{name:string, files:{target:string,content:string}[],registryDependencies?:string[]}>} registry */
export async function emitProjectCode(root, name, registry) {
  const page = pages.get(name);
  if (page) {
    const publication = starters.get('starter-publication');
    if (!publication) throw Error('Publication starter missing');
    const generated = scaffoldProject(publication, root);
    const configPath = 'src/components/publication/config.ts';
    const original = generated.get(configPath);
    const empty = 'const selectedLayouts: Record<string, string> = {};';
    if (!original || !original.includes(empty)) throw Error('Cannot find the native page configuration');
    return {
      name,
      extends: '/code/starter-publication.json',
      title: page.title,
      layout: page.variant,
      files: [{
        target: configPath,
        content: original.replace(empty, 'const selectedLayouts: Record<string, string> = ' + JSON.stringify({ [page.kind]: page.variant }) + ';'),
      }],
      route: page.route === '/home' ? '/' : page.route + '/',
    };
  }
  const starter = starters.get(name);
  const bench = workbenchNames.find((x) => 'workbench-' + x === name);
  const target = bench ? await workbenchCode(root, bench) : starter && {...starter,files:scaffoldProject(starter,root)};
  if (!target) throw Error('Unknown project resource');
  const {files,selectors,title} = target;
  const visited = new Set();
  function put(path, content) {
    if (!/^[A-Za-z0-9_\[\]-]+(?:\/[A-Za-z0-9_\[\]-]+)*\.[a-z]+$/i.test(path)) throw Error('Unsupported project path ' + path);
    if (files.has(path) && files.get(path) !== content) throw Error('Conflicting project source: ' + path);
    files.set(path, content);
  }
  async function include(selector) {
    if (visited.has(selector)) return;
    visited.add(selector);
    const data = await registry(selector);
    if (data.name !== selector) throw Error('Unavailable project dependency: ' + selector);
    for (const dependency of data.registryDependencies ?? []) {
      if (!/^@questui\/[a-z0-9-]+$/.test(dependency)) throw Error('Project dependency is not native quesTUI');
      await include(dependency.slice('@questui/'.length));
    }
    for (const file of data.files) put(file.target, file.content);
  }
  await include('theme');
  for (const selector of selectors) await include(selector.startsWith('block/') ? 'block-' + selector.slice(6) : selector);
  put('src/components/tui/TuiTheme.astro', [
    '---',
    "import '../../styles/tui-theme.css';",
    '---',
    '<div data-tui-contract data-tui-theme="tokyo-night-night"><slot /></div>',
    '',
  ].join('\n'));
  return {
    name,
    title,
    route: '/',
    files: [...files].map(([target, content]) => ({ target, content })),
  };
}

/** @param {string} root @param {string} bench */
async function workbenchCode(root, bench) {
  const read = (path) => readFile(resolve(root,path),'utf8');
  const comparison = bench === 'comparison-workbench';
  const names = comparison ? {
    Button:'button',FormField:'form-field',ImageCompare:'image-compare',Input:'input',Select:'select',Slider:'slider',TreeTable:'tree-table',
  } : { ColorChannels:'color-channels' };
  const selectors = Object.values(names);
  const template = JSON.parse(await read('templates/infrastructure-console/package.json'));
  const files = new Map([
    ['package.json', JSON.stringify({...template,name:'tui-'+bench},null,2)+'\n'],
    ['astro.config.mjs',await read('templates/infrastructure-console/astro.config.mjs')],
    ['src/layouts/WorkbenchDocument.astro', [
      '---', "import TuiTheme from '../components/tui/TuiTheme.astro';",
      'interface Props {title:string;description:string;}',
      'const {title,description}=Astro.props;',
      '---',
      '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="description" content={description}><title>{title}</title></head><body class="bg-terminal-bg text-terminal-fg"><TuiTheme><a href="#main-content" class="sr-only focus:not-sr-only">Skip to content</a><slot /></TuiTheme></body></html>',
    ].join('\n')],
  ]);
  let source = await read('apps/docs/src/pages/'+bench+'.astro');
  source = source.replace("import SiteLayout from '../layouts/SiteLayout.astro';","import WorkbenchDocument from '../layouts/WorkbenchDocument.astro';")
    .replaceAll('SiteLayout','WorkbenchDocument')
    .replace(' paletteControl={true}','')
    .replace(/import \{([^}]+)\} from 'questui';/,(_all,picked) => picked.split(',').map((part) => {
      const key=part.trim(), path=names[key];
      if(!path) throw Error('Unmapped native workbench source: '+key);
      return "import "+key+" from '../components/tui/"+path+".astro';";
    }).join('\n'))
    .replace('href="/components/browse/" class="underline">Components','href="#main-content" class="underline">Workbench')
    .replace('href="/blocks/" class="underline">Blocks','href="#workbench-controls" class="underline">Controls');
  if(comparison){
    source=source.replace('<form class="compare-workbench-controls"','<form id="workbench-controls" class="compare-workbench-controls"');
    for(const tag of ['before','after']) files.set('public/images/compare-'+tag+'.svg',await read('apps/docs/public/images/compare-'+tag+'.svg'));
  }else{
    source=source
      .replace('../../../../packages/blocks/src/AriaWorkspace.astro','../components/tui/blocks/AriaWorkspace.astro')
      .replace('../../../../packages/blocks/src/aria-catalog.mjs','../lib/aria-catalog.mjs')
      .replace('<section class="tui-frame tui-frame--region aria-region','<section id="workbench-controls" class="tui-frame tui-frame--region aria-region')
      .replace("currentHref:'/interaction-workbench/'","currentHref:'/'");
    files.set('src/lib/aria-catalog.mjs',await read('packages/blocks/src/aria-catalog.mjs'));
    const data=await read('apps/docs/src/lib/aria-examples.ts');
    files.set('src/lib/aria-examples.ts',data.replaceAll("'/blocks/aria-collection-desk/'","'#workbench-controls'").replaceAll("'/interaction-workbench/'","'/'").replaceAll("'/blocks/aria-scheduling-window/'","'#workbench-controls'").replaceAll("'/design-system/'","'#main-content'").replaceAll("'/blocks/'","'#workbench-controls'"));
    selectors.push('block/aria-palette-controls');
  }
  if(source.includes('packages/blocks')||source.includes("from 'questui'")||source.includes('SiteLayout'))throw Error('Unmapped workbench code');
  files.set('src/pages/index.astro',source);
  return {title:comparison?'Comparison Workbench':'Interaction Workbench', files,selectors};
}
