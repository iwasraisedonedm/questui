/** @typedef {{value:string;label:string;glyph?:string;note?:string}} Option */
/** @typedef {{label:string;mode:string;items:Option[];initial?:string[];multiple?:boolean;vertical?:boolean;outline?:boolean;size?:'sm'|'md'|'lg'}} Spec */
/** @param {string} value @param {string} label @param {Partial<Option>} [meta] @returns {Option} */
const opt = (value, label, meta) => ({ value, label, ...meta });
const format = [
  opt('bold', 'Bold', { glyph: 'B' }),
  opt('italic', 'Italic', { glyph: 'I' }),
  opt('underline', 'Underline', { glyph: 'U' }),
];
const align = [
  opt('left', 'Align left', { glyph: '[←' }),
  opt('center', 'Align center', { glyph: '[·]' }),
  opt('right', 'Align right', { glyph: '→]' }),
  opt('justify', 'Justify', { glyph: '[=]' }),
];
/** @type {Array<[string,Spec]>} */
const cases = [
  ['Basic', { label: 'Text styles', mode: 'format', items: format, multiple: true }],
  [
    'Outline',
    {
      label: 'Call filter',
      mode: 'outline',
      items: [opt('all', 'All'), opt('missed', 'Missed')],
      initial: ['all'],
      outline: true,
    },
  ],
  [
    'Sizes',
    {
      label: 'Placement',
      mode: 'sizes',
      items: [opt('top', 'Top'), opt('bottom', 'Bottom')],
      initial: ['top'],
      outline: true,
    },
  ],
  [
    'Custom Spacing',
    {
      label: 'Period',
      mode: 'spacing',
      items: [opt('day', 'Day'), opt('week', 'Week'), opt('month', 'Month')],
      initial: ['week'],
      outline: true,
    },
  ],
  [
    'Filter Control',
    {
      label: 'Task status',
      mode: 'filter',
      items: [opt('all', 'All'), opt('active', 'Active'), opt('completed', 'Completed'), opt('archived', 'Archived')],
      initial: ['active'],
      outline: true,
      size: 'sm',
    },
  ],
  ['Vertical', { label: 'Vertical text styles', mode: 'format', items: format, multiple: true, vertical: true }],
  ['Text Alignment', { label: 'Text alignment', mode: 'align', items: align, initial: ['left'] }],
  [
    'View Mode',
    {
      label: 'Workspace view',
      mode: 'view',
      items: [
        opt('list', 'List view', { glyph: '≡' }),
        opt('grid', 'Grid view', { glyph: '::' }),
        opt('kanban', 'Kanban view', { glyph: '||' }),
      ],
      initial: ['list'],
      outline: true,
    },
  ],
  [
    'Vertical Settings',
    {
      label: 'Example connection settings',
      mode: 'settings',
      items: [
        opt('wifi', 'Wi-Fi', { glyph: '~' }),
        opt('bluetooth', 'Bluetooth', { glyph: 'B' }),
        opt('airplane', 'Airplane mode', { glyph: '^' }),
        opt('location', 'Location', { glyph: '+' }),
      ],
      initial: ['wifi', 'bluetooth'],
      multiple: true,
      vertical: true,
    },
  ],
  [
    'Color Theme',
    {
      label: 'Preview theme',
      mode: 'theme',
      items: [
        opt('light', 'Light theme', { glyph: '○' }),
        opt('dark', 'Dark theme', { glyph: '◐' }),
        opt('system', 'System theme', { glyph: '▣' }),
      ],
      initial: ['light'],
      outline: true,
    },
  ],
  [
    'Font Size',
    {
      label: 'Preview font size',
      mode: 'font',
      items: [opt('s', 'S'), opt('m', 'M'), opt('l', 'L'), opt('xl', 'XL')],
      initial: ['m'],
      outline: true,
      size: 'sm',
    },
  ],
  [
    'Time Range',
    {
      label: 'Sample time range',
      mode: 'range',
      items: [
        opt('1h', '1H'),
        opt('6h', '6H'),
        opt('24h', '24H'),
        opt('7d', '7D'),
        opt('30d', '30D'),
        opt('all', 'All'),
      ],
      initial: ['24h'],
      outline: true,
      size: 'sm',
    },
  ],
  [
    'Notification Channels',
    {
      label: 'Example notification channels',
      mode: 'channels',
      items: [
        opt('email', 'Email notifications', { glyph: '@' }),
        opt('sms', 'SMS notifications', { glyph: '…' }),
        opt('push', 'Push notifications', { glyph: '!' }),
        opt('slack', 'Slack notifications', { glyph: '#' }),
      ],
      initial: ['email', 'push'],
      multiple: true,
    },
  ],
  [
    'Layout Columns',
    {
      label: 'Layout columns',
      mode: 'columns',
      items: [
        opt('1', '1 column', { glyph: '|' }),
        opt('2', '2 columns', { glyph: '||' }),
        opt('3', '3 columns', { glyph: '|||' }),
        opt('4', '4 columns', { glyph: '||||' }),
      ],
      initial: ['2'],
      outline: true,
    },
  ],
  [
    'Sort Direction',
    {
      label: 'Sort examples',
      mode: 'sort',
      items: [opt('asc', 'Sort ascending', { glyph: '↑' }), opt('desc', 'Sort descending', { glyph: '↓' })],
      initial: ['asc'],
      outline: true,
      size: 'sm',
    },
  ],
  [
    'Pricing Tier',
    {
      label: 'Example billing cycle',
      mode: 'pricing',
      items: [opt('monthly', 'Monthly'), opt('yearly', 'Yearly', { note: 'Save 20%' })],
      initial: ['monthly'],
      outline: true,
      size: 'lg',
    },
  ],
];
export const reuiToggleGroupRecipes = cases.map(([title, spec], i) => ({
  id: 'reui-toggle-group-' + (i + 1),
  title,
  spec,
}));
