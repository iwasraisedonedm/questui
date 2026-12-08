import { termcnRecipes } from '../registry-termcn.mjs';
import inventory from '../../../../../docs/references/TERMCN-CROSSWALK.md?raw';
import examples from '../../../../../docs/references/TERMCN-EXAMPLES.tsv?raw';
import catalog from '../../../public/component-catalog.json';
import screenshots from './screenshots.json';
import { blocks } from '../../../../../packages/blocks/src/catalog.mjs';

export const termcnPin = '5a02dae79542add57ba392d2b51785138d0c3b6e';
export const termcnUpstream = 'https://github.com/shadcn-labs/termcn/tree/' + termcnPin;
const slugs = new Map(catalog.components.map(row => [row.slug, row]));
const previews = new Map(catalog.components.map(row => [row.usageUrl, row]));
const byRoute = new Map(blocks.map(row => [row.route, row]));
const images = /** @type {Record<string,Record<string,string>>} */ (screenshots);
const forComponent = slug => ['components','primitives','animations'].map(key => images[key]?.[slug]).find(Boolean);

const recipesBySlug=new Map(termcnRecipes.map(recipe=>[recipe.slug,recipe]));
const standalone = new Map([
  ...termcnRecipes.filter(({ section })=>['Native browser patterns','Visual examples','Theme palettes','Feedback examples','Style examples','Dither chart examples','Control examples'].includes(section)).map(({slug})=>[slug,slug]),
  ['clock','wall-clock'], ['clock-demo','wall-clock'],
  ['error-retry','recoverable-read'], ['error-retry-demo','recoverable-read'],
]);
const upgrade = id => {
  const slug=standalone.get(id);
  const recipe=slug?recipesBySlug.get(slug):undefined;
  return recipe ? {
    adaptation:'native Astro recipe',
    notes:recipe.description,
    preview:'/termcn/'+slug+'/',
    registry:'/r/termcn-'+slug+'.json',
    screenshot:'/catalog-visuals/termcn/'+slug+'.webp',
  } : undefined;
};

function resourceFor(preview) {
  const slug=preview.match(/^\/termcn\/([a-z0-9-]+)\/$/)?.[1];
  if(slug) return upgrade(slug) ?? {};
  const component = previews.get(preview) ?? slugs.get(preview.split('#')[1]?.replace(/^(usage|component)-/,''));
  if (component && preview.startsWith('/components/')) return {
    registry: component.registryUrl,
    screenshot: forComponent(component.slug),
  };
  const block = byRoute.get(preview);
  if (block) return {registry:'/r/'+block.name+'.json', screenshot:images.blocks?.[block.name]};
  if (preview==='/terminal-study/#theming') return {registry:'/r/theme.json'};
  return {};
}

export const termcnRegistry = inventory.split('\n').flatMap(line => {
  const match = /^\| `([a-z0-9-]+)` \| (.*?) \| \[(.*?)\]\((\/[^ )]+)\) \| (.*?) \|$/.exec(line);
  if (!match) return [];
  const [,id,engines,adaptation,preview,notes] = match;
  return [{id, engines:engines.split(/,\s*/), adaptation, preview, notes, ...resourceFor(preview), ...upgrade(id)}];
});

export const termcnExamples = [...Map.groupBy(examples.trim().split('\n').slice(1).map(line => {
  const [engine,id,family,preview,evidence] = line.split('\t');
  return {engine,id,family,preview,evidence,source:termcnUpstream.replace('/tree/','/blob/')+'/apps/web/examples/'+engine+'/'+id+'.tsx'};
}), row => row.id)].map(([id,variants]) => {
  const {family,preview,evidence}=variants[0];
  if (variants.some(v=>v.preview!==preview||v.evidence!==evidence||v.family!==family))
    throw Error('Diverging TermCN example: '+id);
  const exact=upgrade(id);
  return {id,family,preview,evidence:id==='embedded-terminal-demo'&&exact?'interactive-browser-fixture-not-pty':exact?'dedicated-live-specimen':evidence,engines:variants.map(v=>({name:v.engine,source:v.source})),...resourceFor(preview),...exact};
});

export const termcnCounts = {
  registryNames: termcnRegistry.length,
  registryEntries: termcnRegistry.reduce((count,row)=>count+row.engines.length,0),
  exampleNames: termcnExamples.length,
  exampleEntries: termcnExamples.reduce((count,row)=>count+row.engines.length,0),
  installableMappings: termcnRegistry.filter(row=>row.registry).length,
};

if (termcnCounts.registryNames!==179 || termcnCounts.registryEntries!==344 ||
    termcnCounts.exampleNames!==172 || termcnCounts.exampleEntries!==342 ||
    new Set(termcnRegistry.map(row=>row.id)).size!==179) throw Error('TermCN pinned coverage changed');
