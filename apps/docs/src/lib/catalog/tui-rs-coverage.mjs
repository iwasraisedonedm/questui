import { tuiRsMappings, tuiRsPin, tuiRsRecipes, tuiRsSource } from '../../../../../packages/blocks/src/tui-rs/catalog.mjs';
import { ratatuiRecipes } from '../registry-ratatui.mjs';
import images from './screenshots.json';

export {tuiRsPin,tuiRsSource};
export const tuiRsPatterns=tuiRsRecipes.map(({slug,title,description,source,resource})=>({
  id:slug,title,note:description,source,preview:'/tui-rs/'+slug+'/',registry:'/r/'+resource+'.json',screenshot:'/catalog-visuals/tui-rs/'+slug+'.webp',
}));
export const tuiRsCounterparts=tuiRsMappings.map(({id,title,slug,source})=>{
  const recipe=ratatuiRecipes.find(row=>row.slug===slug);
  const screenshot=/** @type {Record<string,string>} */ (images.ratatui)[slug];
  if(!recipe||!screenshot)throw Error('Missing tui-rs counterpart: '+id);
  return {id,title,source,note:'Existing native Ratatui counterpart.',preview:'/ratatui/'+slug+'/',registry:'/r/'+recipe.resource+'.json',screenshot};
});
