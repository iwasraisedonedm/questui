import catalog from '../../../public/component-catalog.json';
import screenshots from './screenshots.json';
import inventory from '../../../../../packages/blocks/src/chart-gallery/inventory.json';
import { chartGalleryRecipes } from '../registry-chart-gallery.mjs';

export const chartReference = 'https://www.shadcn.io/charts';
const images = /** @type {Record<string,Record<string,string>>} */ (screenshots);
const native = new Map(chartGalleryRecipes.map(recipe=>[recipe.slug,recipe]));
export const chartVariants = chartGalleryRecipes.filter(recipe=>recipe.section==='Chart variants').map(recipe=>({
  ...recipe, preview:'/chart-gallery/'+recipe.slug+'/', registry:'/r/'+recipe.resource+'.json',
  screenshot:'/catalog-visuals/chart-gallery/'+recipe.slug+'.webp',
}));
const existing = new Map(catalog.components.map(row=>[row.slug,row]));
export const chartGroups = inventory.map(group=>{
  if(group.kind==='native'){
    const recipe=native.get(group.id);
    if(!recipe)throw Error('Missing chart recipe: '+group.id);
    return {...group,description:recipe.description,preview:'/chart-gallery/'+group.id+'/',
      registry:'/r/'+recipe.resource+'.json',screenshot:'/catalog-visuals/chart-gallery/'+group.id+'.webp'};
  }
  const row=existing.get(group.resource);
  const screenshot=['components','primitives','animations'].map(category=>images[category]?.[group.resource]).find(Boolean);
  if(!row?.usageUrl||!row?.registryUrl||!screenshot)throw Error('Missing native chart counterpart: '+group.id);
  return {...group,description:'Existing quesTUI '+row.name+' primitive and example.',preview:row.usageUrl,registry:row.registryUrl,screenshot};
});
export const chartCount = chartGroups.reduce((count,group)=>count+group.examples.length,0);
const ids=new Set(chartGroups.flatMap(group=>group.examples));
if(new Set(chartVariants.map(({slug})=>slug)).size!==chartVariants.length||chartVariants.some(({slug})=>!ids.has(slug)))
  throw Error('Invalid native chart variant coverage');
if(chartGroups.length!==45||chartCount!==331||new Set(chartGroups.flatMap(group=>group.examples)).size!==331)
  throw Error('Chart source snapshot changed unexpectedly');
