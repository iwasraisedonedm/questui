const catalog = 'https://www.sacred.computer/llm/components/AGENTS.md';
export const srclRecipes = [
  [
    'terminal-workspace',
    'Signal Desk',
    'Workspace',
    'A terminal workspace with relay selection, keyboard-operated nested menus, local JSON export, and an animated ASCII signal monitor.',
    'https://www.sacred.computer/',
  ],
  [
    'ascii-canvas',
    'ASCII Canvas',
    'Patterns',
    'A bounded character-cell signal player with three original modes.',
    'https://www.sacred.computer/llm/components/AGENTS.md#asciicanvas',
  ],
  [
    'nested-actions',
    'Nested Actions',
    'Patterns',
    'Keyboard-operable nested actions with visible selected state.',
    catalog + '#actionbar',
  ],
  [
    'resizable-layout',
    'Resizable Layout',
    'Patterns',
    'Two connected panes with a drag handle and a keyboard width slider.',
    catalog + '#sidebarlayout',
  ],
].map(([slug, title, section, description, source]) => ({
  slug,
  title,
  section,
  description,
  source,
  resource: 'srcl-' + slug,
}));
