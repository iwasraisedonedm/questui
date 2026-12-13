/** @typedef {{label:string;glyph:string;look?:string;tone?:string;size?:string}} Tile */
/** @typedef {{label:string;mode?:string;items:Tile[]}} Spec */
/** @param {string} label @param {string} glyph @param {Partial<Tile>} [meta] @returns {Tile} */
const tile = (label, glyph, meta) => ({ label, glyph, ...meta });
const tones = ['accent', 'info', 'success', 'warning', 'danger'];
/** @type {Array<[string,Spec]>} */
const cases = [
  ['Default', { label: 'Folder tile', items: [tile('Folder', '[ F ]')] }],
  ['Elevated', { label: 'Package tile', items: [tile('Package', '[ P ]', { look: 'raised' })] }],
  ['Framed', { label: 'Dashboard tile', items: [tile('Dashboard', '[::]', { look: 'frame' })] }],
  [
    'All Variants',
    {
      label: 'Icon tile treatments',
      items: ['outline', 'raised', 'soft', 'solid', 'frame'].map((look) => tile(look + ' package', '[P]', { look })),
    },
  ],
  [
    'Sizes',
    {
      label: 'Icon tile sizes',
      items: ['xs', 'sm', 'md', 'lg', 'xl'].map((size) => tile(size + ' package', '[P]', { size, look: 'raised' })),
    },
  ],
  [
    'Circular',
    {
      label: 'Square status icon matrix',
      items: [
        tile('Globe', '⊕', { look: 'outline', size: 'lg' }),
        tile('Star', '☆', { look: 'raised', size: 'lg' }),
        tile('Confirmed', '✓', { look: 'frame', size: 'lg' }),
      ],
    },
  ],
  [
    'Custom Sizing',
    {
      label: 'Custom tile sizes',
      items: [
        tile('Image', '[▧]', { look: 'raised', size: 'custom-a' }),
        tile('Settings', '[+]', { look: 'raised', size: 'custom-b' }),
      ],
    },
  ],
  [
    'Color Tones',
    {
      label: 'Semantic icon tones',
      items: [
        tile('Favorite', '☆', { tone: 'accent', look: 'outline' }),
        tile('Success', '✓', { tone: 'success', look: 'outline' }),
        tile('Waiting', '~', { tone: 'warning', look: 'outline' }),
        tile('Alert', '!', { tone: 'danger', look: 'outline' }),
      ],
    },
  ],
  [
    'Text Content',
    {
      label: 'Text icon tiles',
      items: [tile('Initials AK', 'AK', { look: 'raised' }), tile('Count 12', '12', { look: 'outline' })],
    },
  ],
  [
    'List Row',
    { label: 'Quarterly report', mode: 'row', items: [tile('Document', '[D]', { look: 'raised', size: 'sm' })] },
  ],
  [
    'Feature Card',
    { label: 'Unified dashboard', mode: 'card', items: [tile('Dashboard', '[::]', { look: 'raised', size: 'lg' })] },
  ],
  [
    'Empty State',
    { label: 'No files yet', mode: 'empty', items: [tile('Folder', '[F]', { look: 'frame', size: 'xl' })] },
  ],
  ['Interactive', { label: 'Open settings', mode: 'link', items: [tile('Settings', '[+]', { look: 'raised' })] }],
  ['Status Overlay', { label: 'Globe connection', mode: 'status', items: [tile('Globe', '⊕', { look: 'raised' })] }],
  [
    'Soft Tones',
    { label: 'Soft semantic tones', items: tones.map((tone) => tile(tone + ' star', '☆', { tone, look: 'soft' })) },
  ],
  [
    'Solid Tones',
    { label: 'Solid semantic tones', items: tones.map((tone) => tile(tone + ' check', '✓', { tone, look: 'solid' })) },
  ],
  [
    'Brand Colors',
    {
      label: 'Workspace accent tiles',
      items: [
        tile('Highlights', '☆', { tone: 'accent', look: 'raised' }),
        tile('Conversation', '…', { tone: 'info', look: 'raised' }),
        tile('Operations', '[+]', { tone: 'success', look: 'raised' }),
        tile('Alerts', '!', { tone: 'warning', look: 'raised' }),
      ],
    },
  ],
];
export const reuiIconTileRecipes = cases.map(([title, spec], i) => ({ id: 'reui-icon-tile-' + (i + 4), title, spec }));
