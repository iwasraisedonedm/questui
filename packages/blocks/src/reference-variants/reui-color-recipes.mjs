/** @type {Array<[string,string]>} */
const colors = [
  ['Inline Panel', 'inline'],
  ['Popover', 'popover'],
  ['Color Input', 'input'],
  ['Opacity', 'opacity'],
  ['Preset Swatches', 'presets'],
  ['OKLCH Token', 'oklch'],
  ['Format Converter', 'convert'],
  ['Hue Wheel', 'wheel'],
  ['Recent Colors', 'recent'],
  ['Text & Highlight', 'text'],
  ['Channel Sliders', 'channels'],
  ['Design Inspector', 'inspect'],
  ['Contrast Checker', 'contrast'],
  ['Brand Scale', 'scale'],
  ['Form Validation', 'validate'],
];
export const reuiColorRecipes = colors.map(([title, mode], i) => ({
  id: 'reui-color-picker-' + (i + 1),
  title,
  spec: { mode },
}));
