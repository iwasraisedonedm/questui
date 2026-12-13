/** @type {Record<string,Array<[string,string]>>} */
const families = {
  'time-picker': [
    ['Inline Panel', 'inline'],
    ['Popover', 'popover'],
    ['Typable Input', 'type'],
    ['12-Hour Seconds', 'seconds'],
    ['Hour Only', 'hour'],
    ['Opening Hours', 'hours'],
    ['Unavailable Slots', 'slots'],
    ['Start & End', 'range'],
    ['Time Zone', 'zone'],
    ['Confirm Before Apply', 'confirm'],
    ['Localized', 'localized'],
    ['Form Validation', 'validate'],
    ['Date & Time', 'datetime'],
  ],
  'date-selector': [
    ['Basic Inline', 'inline'],
    ['Popover', 'popover'],
    ['Dialog', 'dialog'],
    ['Language Menu', 'locale'],
  ],
};
export const reuiTemporalRecipes = Object.entries(families).flatMap(([family, entries]) =>
  entries.map(([title, mode], i) => ({ id: 'reui-' + family + '-' + (i + 1), title, spec: { mode, family } })),
);
