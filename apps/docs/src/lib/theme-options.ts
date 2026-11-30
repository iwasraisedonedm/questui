import tokens from '../../../../packages/ui/src/design-tokens.json';

export const defaultTheme = tokens.defaultTheme as keyof typeof tokens.palettes;
export const themeBackgrounds = Object.fromEntries(
  Object.entries(tokens.palettes).map(([id, palette]) => [id, palette.bg]),
);
const familyLabels: Record<string, string> = {
  'tokyo-night-dark': 'Night (default)',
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
  'phosphor-dark': 'Phosphor Dark',
  'phosphor-light': 'Phosphor Light',
};
const familyGroups: [string, string[]][] = [
  ['Tokyo Night', ['tokyo-night-dark', 'tokyo-night-storm', 'tokyo-night-moon', 'tokyo-night-light']],
  ['Catppuccin', ['catppuccin-mocha', 'catppuccin-macchiato', 'catppuccin-frappe', 'catppuccin-latte']],
  ['Rosé Pine', ['rose-pine', 'rose-pine-moon', 'rose-pine-dawn']],
  ['Phosphor', ['phosphor-dark', 'phosphor-light']],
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
