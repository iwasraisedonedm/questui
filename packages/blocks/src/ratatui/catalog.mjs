const source = 'https://ratatui.rs/showcase/widgets/#';

export const ratatuiRecipes = [
  ['block', 'Block', 'Text and Layout', 'block--'],
  ['bar-chart', 'BarChart', 'Data Visualization', 'barchart--'],
  ['calendar', 'Calendar', 'Controls', 'calendar--'],
  ['canvas', 'Canvas', 'Data Visualization', 'canvas--'],
  ['chart', 'Chart', 'Data Visualization', 'chart--'],
  ['gauge', 'Gauge', 'Data Visualization', 'gauge--'],
  ['line-gauge', 'LineGauge', 'Data Visualization', 'linegauge-'],
  ['list', 'List', 'Controls', 'list--'],
  ['paragraph', 'Paragraph', 'Text and Layout', 'paragraph--'],
  ['scrollbar', 'Scrollbar', 'Controls', 'scrollbar--'],
  ['sparkline', 'Sparkline', 'Data Visualization', 'sparkline--'],
  ['table', 'Table', 'Controls', 'table--'],
  ['tabs', 'Tabs', 'Controls', 'tabs--'],
].map(([slug, title, section, anchor]) => ({
  slug,
  title,
  section,
  source: source + anchor,
  resource: 'ratatui-' + slug,
}));
