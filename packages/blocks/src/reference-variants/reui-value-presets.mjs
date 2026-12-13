/** @type {Record<string,Array<[string,string]>>} */
const families = {
  slider: [
    ['Basic', 'basic'],
    ['Disabled', 'disabled'],
    ['Multiple Thumbs', 'multi'],
    ['Vertical', 'vertical'],
    ['Controlled Value', 'controlled'],
    ['Range', 'range'],
    ['Number Input', 'number'],
    ['Color Temperature', 'temperature'],
    ['Reference Labels', 'labels'],
    ['Tick Marks', 'ticks'],
    ['Value Tooltip', 'tip'],
    ['Emoji Rating', 'emoji'],
  ],
  rating: [
    ['Basic', 'basic'],
    ['Decimal Value', 'decimal'],
    ['Show Value', 'value'],
    ['Editable', 'edit'],
    ['Sizes', 'sizes'],
    ['Review Summary', 'summary'],
    ['Half-Star Input', 'half'],
    ['Emoji Reactions', 'emoji'],
    ['Review Text', 'text'],
  ],
  'number-field': [
    ['Default size', 'basic'],
    ['Small size', 'small'],
    ['Large size', 'large'],
    ['Buttons at inline end', 'end'],
    ['Stacked spinner buttons', 'stacked'],
    ['Form validation', 'validate'],
  ],
  'input-otp': [
    ['Basic', 'basic'],
    ['Digits Only', 'digits'],
    ['Multiple Separators', 'split'],
    ['Letters & Numbers', 'mixed'],
    ['PIN Code', 'pin'],
    ['Verification Card', 'verify'],
  ],
};
export const reuiValueRecipes = Object.entries(families).flatMap(([family, entries]) =>
  entries.map(([title, mode], i) => ({ id: 'reui-' + family + '-' + (i + 1), title, spec: { mode, family } })),
);
