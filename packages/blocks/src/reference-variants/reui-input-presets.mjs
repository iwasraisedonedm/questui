/** @typedef {{label:string, type?:'text'|'email'|'password'|'tel'|'url'|'number'|'date'|'file'|'time'|'color'|'range'|'search', placeholder?:string, mode?:string, hint?:string, badge?:string, errors?:string[], example?:string}} InputPreset */
/** @type {Array<[string, InputPreset]>} */
const examples = [
  ['Basic', { label: 'Project name', placeholder: 'Name this project', mode: 'bare' }],
  ['With Label', { label: 'Email', type: 'email', placeholder: 'name@example.com' }],
  [
    'With Description',
    { label: 'Username', placeholder: 'Enter your username', hint: 'Use the handle displayed on your profile.' },
  ],
  ['Disabled', { label: 'Email (unavailable)', type: 'email', placeholder: 'Email', mode: 'disabled' }],
  ['Error Message', { label: 'Email', type: 'email', example: 'name@', errors: ['Enter a complete email address.'] }],
  ['Character Counter', { label: 'Description', placeholder: 'Describe your project', mode: 'counter' }],
  ['Password', { label: 'Password', type: 'password', placeholder: 'Password' }],
  ['Phone', { label: 'Phone', type: 'tel', placeholder: '+1 (555) 123-4567' }],
  ['URL', { label: 'Website', type: 'url', placeholder: 'https://example.com' }],
  ['Number', { label: 'Quantity', type: 'number', placeholder: '123' }],
  ['Date', { label: 'Date', type: 'date' }],
  ['File', { label: 'Attachment', type: 'file' }],
  ['Required Indicator', { label: 'Company', placeholder: 'Example Co.', mode: 'required' }],
  ['Time', { label: 'Time', type: 'time' }],
  ['Contact Form', { label: 'Contact details', mode: 'contact' }],
  [
    'Label Tooltip',
    { label: 'Username', placeholder: 'operator', hint: 'This handle identifies your account.', mode: 'tooltip' },
  ],
  ['Label Badge', { label: 'API key', placeholder: 'Paste your API key', badge: 'SENSITIVE' }],
  ['Optional Badge', { label: 'Middle name', placeholder: 'Alexander', badge: 'OPTIONAL' }],
  ['Link and Toggle', { label: 'Password', type: 'password', placeholder: 'Enter password', mode: 'reveal' }],
  ['Horizontal', { label: 'Full name', placeholder: 'Alex Rivera', mode: 'horizontal' }],
  [
    'Multiple Errors',
    {
      label: 'Security code',
      placeholder: 'Enter your security code',
      errors: [
        'Use at least 12 characters.',
        'Add an uppercase letter.',
        'Avoid common words and predictable patterns.',
      ],
    },
  ],
  ['Strength Hint', { label: 'Password', type: 'password', placeholder: 'Enter password', mode: 'hint' }],
  ['Strength Meter', { label: 'New password', type: 'password', placeholder: 'Create a password', mode: 'meter' }],
  ['Pulsed Background', { label: 'Project name', placeholder: 'Focus to stop the pulse', mode: 'pulse' }],
  ['Custom Focus Ring', { label: 'Custom focus', placeholder: 'Focus this field', mode: 'focus' }],
  ['Subtle Background', { label: 'Workspace', placeholder: 'Enter a workspace', mode: 'subtle' }],
  ['Bottom Border', { label: 'Alias', placeholder: 'Enter an alias', mode: 'underline' }],
  ['Color', { label: 'Theme color', type: 'color', example: '#3b82f6' }],
  ['Range', { label: 'Volume', type: 'range', example: '50', mode: 'range' }],
  ['Pill Shape', { label: 'Search', type: 'search', placeholder: 'Search everything…', mode: 'search' }],
  ['Borderless', { label: 'Inline note', placeholder: 'Type here…', mode: 'inline' }],
];
export const reuiInputPresets = examples.map(([title, spec], index) => ({
  id: 'reui-input-' + (index + 1),
  title,
  spec,
}));
