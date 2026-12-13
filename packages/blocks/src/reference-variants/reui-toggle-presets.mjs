/** @typedef {{label:string;key:string;glyph?:string;onGlyph?:string;offText?:string;onText?:string;size?:'sm'|'md'|'lg';outline?:boolean;pressed?:boolean;disabled?:boolean;count?:number;hint?:string;plain?:boolean}} Toggle */
/** @typedef {{label:string;mode?:string;items:Toggle[]}} Spec */
/** @param {string} key @param {string} label @param {Partial<Toggle>} [meta] @returns {Toggle} */
const item = (key, label, meta) => ({ key, label, ...meta });
/** @type {Array<[string,Spec]>} */
const rows = [
  [
    'Basic',
    {
      label: 'Text formatting',
      items: [
        item('bold', 'Toggle bold', { glyph: 'B', pressed: true }),
        item('italic', 'Toggle italic', { glyph: 'I' }),
        item('underline', 'Toggle underline', { glyph: 'U' }),
      ],
    },
  ],
  [
    'Outline',
    {
      label: 'Outlined text formatting',
      items: [
        item('italic', 'Toggle italic', { glyph: 'I', offText: 'Italic', outline: true }),
        item('bold', 'Toggle bold', { glyph: 'B', offText: 'Bold', outline: true }),
      ],
    },
  ],
  [
    'Text Sizes',
    {
      label: 'Text toggle sizes',
      items: [
        item('small', 'Small toggle', { offText: 'Small', size: 'sm', outline: true }),
        item('medium', 'Default toggle', { offText: 'Default', size: 'md', outline: true }),
        item('large', 'Large toggle', { offText: 'Large', size: 'lg', outline: true }),
      ],
    },
  ],
  [
    'Button Comparison',
    {
      label: 'Buttons and toggles',
      mode: 'comparison',
      items: [
        item('push', 'Ordinary button', { offText: 'Button', plain: true, size: 'sm', outline: true }),
        item('small', 'Small toggle', { offText: 'Toggle', size: 'sm', outline: true }),
        item('push-icon', 'Ordinary icon button', { glyph: '+', plain: true, outline: true }),
        item('bold', 'Toggle bold icon', { glyph: 'B', outline: true }),
      ],
    },
  ],
  [
    'Disabled Text',
    {
      label: 'Disabled text toggles',
      items: [
        item('off', 'Disabled toggle', { offText: 'Disabled', disabled: true }),
        item('outline', 'Disabled outline toggle', { offText: 'Disabled', disabled: true, outline: true }),
      ],
    },
  ],
  [
    'Icon & Label',
    {
      label: 'Bookmark control',
      items: [item('bookmark', 'Toggle bookmark', { glyph: '[ ]', offText: 'Bookmark', outline: true })],
    },
  ],
  [
    'Count Badge',
    { label: 'Notification toggle', items: [item('alerts', 'Toggle notifications', { glyph: '!', count: 3 })] },
  ],
  [
    'Icon Sizes',
    {
      label: 'Star toggle sizes',
      items: [
        item('small', 'Toggle star small', { glyph: '☆', size: 'sm', outline: true }),
        item('medium', 'Toggle star default', { glyph: '☆', size: 'md', outline: true }),
        item('large', 'Toggle star large', { glyph: '☆', size: 'lg', outline: true }),
      ],
    },
  ],
  [
    'Icon Swap',
    { label: 'Favorite control', items: [item('favorite', 'Toggle favorite', { glyph: '☆', onGlyph: '★' })] },
  ],
  [
    'Label Swap',
    {
      label: 'Bookmark state',
      items: [
        item('bookmark', 'Toggle bookmark', {
          glyph: '[ ]',
          onGlyph: '[✓]',
          offText: 'Bookmark',
          onText: 'Bookmarked',
          outline: true,
        }),
      ],
    },
  ],
  [
    'Reactions',
    {
      label: 'Sample reactions',
      items: [
        item('like', 'Like', { glyph: '♡', onGlyph: '♥', outline: true }),
        item('repost', 'Retweet', { glyph: '↻', outline: true }),
        item('share', 'Share', { glyph: '↗', outline: true }),
        item('bookmark', 'Bookmark', { glyph: '[ ]', outline: true }),
      ],
    },
  ],
  [
    'Tooltip',
    {
      label: 'Pin control',
      items: [
        item('pin', 'Pin to sidebar', { glyph: '+', outline: true, hint: 'Pin this item in the example sidebar.' }),
      ],
    },
  ],
  [
    'Disabled Icons',
    {
      label: 'Enabled and disabled controls',
      items: [
        item('one', 'Enabled default', { glyph: 'B' }),
        item('two', 'Enabled outline', { glyph: 'I', outline: true }),
        item('three', 'Disabled default', { glyph: 'U', disabled: true }),
        item('four', 'Disabled outline', { glyph: '+', outline: true, disabled: true }),
      ],
    },
  ],
  [
    'Mute Button',
    {
      label: 'Local mute control',
      items: [item('mute', 'Toggle mute', { glyph: 'VOL', onGlyph: 'MUTE', size: 'lg', outline: true })],
    },
  ],
];
export const reuiToggleRecipes = rows.map(([title, spec], i) => ({ id: 'reui-toggle-' + (i + 1), title, spec }));
