import catalog from '../../../public/component-catalog.json';
import images from './screenshots.json';
import { webtuiRecipes } from '../registry-webtui.mjs';

const origin='https://webtui.ironclad.sh';
export const webtuiPin='63ea64c1b4268d58534d318889e3d1a613c03f034';
export const webtuiSource='https://github.com/webtui/webtui/tree/'+webtuiPin;

// Core sidebar pages at the pinned reference. Keep the names and source paths
// separate from quesTUI export slugs; refer back to existing recipes by identity.
const core = [
  ['accordion','Accordion','accordion','Native disclosure and nested content.'],
  ['badge','Badge','badge','Compact semantic status treatments; text carries meaning.'],
  ['button','Button','button','Native buttons, size and color variants, pending and disabled states.'],
  ['checkbox','Checkbox','checkbox','Named native choice with checked and disabled states.'],
  ['dialog','Dialog','dialog','Native modal behavior, Escape and return focus.'],
  ['input','Input','input','Native single-line input with theme-aware size and state.'],
  ['mark','Mark','mark','Semantic text highlights.'],
  ['popover','Popover','popover','Anchored local disclosure with outside dismissal.'],
  ['pre','Pre','pre','Preformatted output with scroll and density treatments.'],
  ['progress','Progress','progress','Native determinate and indeterminate progress.'],
  ['range','Range','range','Native range with keyboard controls and a value readout.'],
  ['radio','Radio','radio','Labeled native group with disabled choices.'],
  ['separator','Separator','separator','Horizontal or vertical CSS rules with optional labels.'],
  ['spinner','Spinner','spinner','Opt-in motion and readable reduced-motion fallback.'],
  ['switch','Switch','switch','Labeled checkbox-backed switch with on/off state.'],
  ['table','Table','table','Native table semantics and compact linework.'],
  ['textarea','Textarea','textarea','Native multiline input and optional resizing/counting.'],
  ['tooltip','Tooltip','tooltip','Supplemental text on focus and hover.'],
  ['view','View','view','Character-cell sizing with semantic content in the DOM.'],
  ['typography','Typography','typography-block','Themed native headings, prose, lists, quotes and inline code.'],
];
const exports=new Map(catalog.components.map(row=>[row.slug,row]));
const screenshots=/** @type {Record<string,Record<string,string>>} */ (images);
export const webtuiComponents=core.map(([id,title,slug,note])=>{
  const component=exports.get(slug);
  const screenshot=['components','primitives','animations'].map(category=>screenshots[category]?.[slug]).find(Boolean);
  if(!component?.registryUrl||!screenshot)throw Error('Missing canonical WebTUI mapping: '+id);
  return {id,title,slug,note,source:origin+'/components/'+id+'/',preview:component.usageUrl,registry:component.registryUrl,screenshot};
});
export const webtuiPatterns=webtuiRecipes.map(({slug,title,description,source,resource})=>({
  id:slug,title,note:description,source,preview:'/webtui/'+slug+'/',registry:'/r/'+resource+'.json',screenshot:'/catalog-visuals/webtui/'+slug+'.webp',
}));
export const webtuiBoundaries=[
  {id:'nerd-font',title:'Nerd Font',source:origin+'/plugins/plugin-nf/',note:'Optional upstream icon font, not installed. This collection uses visible labels and system monospace; icons are not required.'},
  ...['catppuccin','everforest','gruvbox','nord','osmium','vitesse'].map(id=>({
    id,title:id[0].toUpperCase()+id.slice(1),source:origin+'/plugins/theme-'+id+'/',
    note:id==='catppuccin'?'Use quesTUI’s existing Catppuccin presets. No WebTUI stylesheet.':'References only. Keep quesTUI’s current semantic theme presets.',
  })),
];
