/** @typedef {{label:string; mode?:string; type?:'text'|'number'|'email'|'tel'|'search'; placeholder?:string; example?:string; before?:string; after?:string; help?:string}} GroupPreset */
/** @type {Array<[string, GroupPreset]>} */
const examples = [
  ['Basic', { label: 'Search', type: 'search', placeholder: 'Search the workspace' }],
  ['Disabled', { label: 'Unavailable field', mode: 'disabled', placeholder: 'Field unavailable' }],
  [
    'Invalid',
    { label: 'Project code', mode: 'invalid', example: 'ABC?', help: 'Use letters, numbers and hyphens only.' },
  ],
  ['Prefix Icon', { label: 'Search', type: 'search', before: '⌕', placeholder: 'Search the workspace' }],
  ['Suffix Icon', { label: 'Email', type: 'email', after: '@', placeholder: 'name@example.com' }],
  [
    'Prefix and Suffix Icons',
    {
      label: 'Audio transcript',
      before: '♫',
      after: '◉',
      placeholder: 'Type a transcript',
      help: 'Preview only. No microphone is active.',
    },
  ],
  ['Prefix Text', { label: 'Website domain', mode: 'text', before: 'https://', placeholder: 'example.com' }],
  ['Suffix Text', { label: 'Email username', mode: 'text', after: '@example.com', placeholder: 'operator' }],
  [
    'Prefix and Suffix Text',
    { label: 'Amount', mode: 'money', type: 'number', before: '$', after: 'USD', placeholder: '0.00' },
  ],
  ['Action Button', { label: 'Search documentation', mode: 'action', type: 'search', placeholder: 'Try “fields”' }],
  ['Icon Button', { label: 'Share link', mode: 'copy', example: 'https://example.com/share' }],
  ['Dropdown Select', { label: 'Phone number', mode: 'dial', type: 'tel', placeholder: '555 0100' }],
  [
    'Keyboard Shortcut',
    { label: 'Search documentation', mode: 'shortcut', type: 'search', placeholder: 'Search documentation' },
  ],
  [
    'Tooltip Action',
    {
      label: 'Monthly limit',
      mode: 'tooltip',
      type: 'number',
      example: '5000',
      help: 'Maximum monthly request allowance.',
    },
  ],
  ['Loading Spinner', { label: 'Workspace', mode: 'busy', example: 'Example workspace' }],
  ['Block-Start Addon', { label: 'First name', mode: 'header', placeholder: 'Alex' }],
  ['Character Limit', { label: 'Description', mode: 'count', placeholder: 'Describe this project' }],
];
export const reuiInputGroupPresets = examples.map(([title, spec], index) => ({
  id: 'reui-input-group-' + (index + 1),
  title,
  spec,
}));
