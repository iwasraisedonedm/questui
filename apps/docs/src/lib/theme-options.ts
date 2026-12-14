import tokens from '../../../../packages/ui/src/design-tokens.json';

export const defaultTheme = tokens.defaultTheme as keyof typeof tokens.palettes;
export const themeBackgrounds = Object.fromEntries(
  Object.entries(tokens.palettes).map(([id, palette]) => [id, palette.bg]),
);
const familyLabels: Record<string, string> = {
  nord: 'Dark (default)',
  'nord-light': 'Light',
  'arc-dark': 'Dark',
  'arc-light': 'Light',
  everforest: 'Dark',
  'everforest-light': 'Light',
  gruvbox: 'Dark',
  'gruvbox-light': 'Light',
  'tokyo-night-dark': 'Night',
  'tokyo-night-light': 'Day',
  'tokyo-night-moon': 'Moon',
  'tokyo-night-storm': 'Storm',
  'catppuccin-latte': 'Latte',
  'catppuccin-frappe': 'Frappé',
  'catppuccin-macchiato': 'Macchiato',
  'catppuccin-mocha': 'Mocha',
  'rose-pine': 'Main',
  'rose-pine-moon': 'Moon',
  'rose-pine-dawn': 'Dawn',
};
const familyGroups: [string, string[]][] = [
  ['Nord', ['nord', 'nord-light']],
  ['Catppuccin', ['catppuccin-mocha', 'catppuccin-macchiato', 'catppuccin-frappe', 'catppuccin-latte']],
  ['Rosé Pine', ['rose-pine', 'rose-pine-moon', 'rose-pine-dawn']],
  ['Tokyo Night', ['tokyo-night-dark', 'tokyo-night-storm', 'tokyo-night-moon', 'tokyo-night-light']],
  ['Arc', ['arc-dark', 'arc-light']],
  ['Everforest', ['everforest', 'everforest-light']],
  ['Gruvbox', ['gruvbox', 'gruvbox-light']],
];
export const themeGroups = [
  ...familyGroups,
  ['Other presets', tokens.themes.filter((id) => !Object.hasOwn(familyLabels, id))] as [string, string[]],
].map(([name, ids]) => ({
  name,
  options: ids.map((id) => ({
    id,
    label:
      familyLabels[id] ??
      (id === 'dark'
        ? 'Classic dark'
        : id === 'catppuccin'
          ? 'Catppuccin (legacy)'
          : id.charAt(0).toUpperCase() + id.slice(1)),
  })),
}));
