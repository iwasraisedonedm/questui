/** @type {Record<string,Array<[string,string]>>} */
const families = {
  'phone-input': [
    ['Basic', 'basic'],
    ['Small', 'small'],
    ['Large', 'large'],
    ['Disabled', 'disabled'],
    ['Preset Value', 'preset'],
    ['Error State', 'error'],
    ['Default Country', 'country'],
    ['Read-Only', 'readonly'],
  ],
  'emoji-picker': [
    ['Inline', 'inline'],
    ['Chat Composer', 'compose'],
    ['Message Reactions', 'reactions'],
    ['Page Icon', 'icon'],
    ['Custom Team Emoji', 'custom'],
    ['Shortcode Suggestions', 'shortcode'],
    ['Workplace-Safe Set', 'safe'],
    ['Localized Labels', 'locale'],
  ],
};
export const reuiAccessoryRecipes = Object.entries(families).flatMap(([family, entries]) =>
  entries.map(([title, mode], i) => ({ id: 'reui-' + family + '-' + (i + 1), title, spec: { mode, family } })),
);
