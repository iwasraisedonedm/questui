export const tuiRsPin = 'a05fd4595956676404e9edb94f8532bfea1669ea';
const root = 'https://github.com/fdehau/tui-rs/';
export const tuiRsSource = root + 'tree/' + tuiRsPin + '/examples';
const example = (file) => root + 'blob/' + tuiRsPin + '/examples/' + file;
export const tuiRsRecipes = [
  [
    'classic-dashboard',
    'Classic Dashboard',
    'Workspace',
    'Graphs and logs, server inventory and a schematic world map, and semantic palette swatches.',
    tuiRsSource + '/demo',
  ],
  [
    'responsive-layout',
    'Responsive Layout',
    'Layout',
    'Fixed header and status rows with a responsive, optionally split middle region.',
    example('layout.rs'),
  ],
  [
    'custom-widget',
    'Custom Widget',
    'Layout',
    'A reusable character-cell label with full text preserved in the DOM.',
    example('custom_widget.rs'),
  ],
  [
    'popup',
    'Centered Popup',
    'Interactions',
    'Native modal behavior with Escape and return focus.',
    example('popup.rs'),
  ],
  [
    'user-input',
    'User Input',
    'Interactions',
    'Keyboard composer with a bounded local history and scoped Escape.',
    example('user_input.rs'),
  ],
  [
    'panic-recovery',
    'Panic Recovery',
    'Interactions',
    'A failed fixture and a real retry that leave nearby controls usable.',
    example('panic.rs'),
  ],
].map(([slug, title, section, description, source]) => ({
  slug,
  title,
  section,
  description,
  source,
  resource: 'tui-rs-' + slug,
}));
export const tuiRsMappings = [
  ['barchart', 'Bar Chart', 'bar-chart'],
  ['block', 'Block', 'block'],
  ['canvas', 'Canvas', 'canvas'],
  ['chart', 'Chart', 'chart'],
  ['gauge', 'Gauge', 'gauge'],
  ['list', 'List', 'list'],
  ['paragraph', 'Paragraph', 'paragraph'],
  ['sparkline', 'Sparkline', 'sparkline'],
  ['table', 'Table', 'table'],
  ['tabs', 'Tabs', 'tabs'],
].map(([id, title, slug]) => ({ id, title, slug, source: example(id + '.rs') }));
