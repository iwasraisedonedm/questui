/** @typedef {{label:string; value:string; checked?:boolean; disabled?:boolean; description?:string; tone?:'accent'|'success'|'danger'|'warning'|'info'; size?:'sm'|'md'|'lg'; symbol?:string; badge?:string}} Choice */
/** @typedef {{label:string; mode:string; control:'checkbox'|'switch'; choices:Choice[]}} BinarySpec */
/** @param {string} label @param {string} value @param {Partial<Choice>} [options] @returns {Choice} */
const row = (label, value, options) => ({ label, value, ...options });
const channels = [
  row('Push notifications', 'push', { checked: true }),
  row('Email notifications', 'email', { checked: true }),
  row('SMS notifications', 'sms'),
];
const tones = [
  row('Informational', 'info', { checked: true, tone: 'info' }),
  row('Success', 'success', { checked: true, tone: 'success' }),
  row('Warning', 'warning', { checked: true, tone: 'warning' }),
];
const channelIcons = channels.map((choice, index) => ({ ...choice, symbol: ['↗', '@', '»'][index] }));
const modules = [
  row('Payments', 'payments', { symbol: '$', checked: true, description: 'Payment activity' }),
  row('Invoices', 'invoices', { symbol: '≡', description: 'Issued invoices' }),
  row('Billing', 'billing', { symbol: '#', checked: true, description: 'Billing details' }),
  row('Reports', 'reports', { symbol: '▥', description: 'Summary reports' }),
];
/** @type {Array<[string,string,Choice[]]>} */
const checks = [
  ['Basic checkbox', 'plain', [row('Basic checkbox', 'enabled')]],
  ['Disabled checkbox', 'plain', [row('Disabled checkbox', 'disabled', { checked: true, disabled: true })]],
  [
    'Invalid checkbox',
    'invalid',
    [row('Accept the terms', 'accepted', { description: 'Select this option to continue.' })],
  ],
  [
    'Indeterminate state',
    'mixed',
    [row('Indeterminate state', 'mixed', { description: 'Partial selection. Activate to select it.' })],
  ],
  [
    'Terms and conditions',
    'described',
    [
      row('Accept terms and conditions', 'accepted', {
        checked: true,
        description: 'Acknowledge the workspace usage terms.',
      }),
    ],
  ],
  ['Checkbox colors', 'tonal', tones],
  ['Task checklist', 'task', [row('Review release checklist', 'review', { checked: true })]],
  ['Notification settings', 'group', channels],
  [
    'Notification setting',
    'card',
    [row('Enable notifications', 'notifications', { checked: true, description: 'Show updates in your workspace.' })],
  ],
  ['Notification frame', 'frame', channels],
  ['Notification rows', 'rows', channels],
  ['Notification rows with icons', 'icon-rows', channelIcons],
  ['Finance modules', 'corners', modules.slice(0, 3).map(({ description, ...choice }) => choice)],
  ['Module tiles', 'tiles', modules],
  [
    'Profile selection',
    'avatar',
    [row('Alex Rivera', 'alex', { checked: true, symbol: 'AR', description: 'Workspace operator' })],
  ],
  ['Nested permissions', 'permissions', []],
  [
    'Payment method preference',
    'payment',
    [
      row('Card ending in 4820', 'card', {
        checked: true,
        symbol: 'CARD',
        description: 'Preference only; no payment is made.',
      }),
    ],
  ],
  [
    'Checkbox with help',
    'help-start',
    [row('Enable email alerts', 'alerts', { description: 'Receive updates about watched items.' })],
  ],
  [
    'Checkbox badges',
    'badges',
    [
      row('Email summaries', 'email', { badge: 'STANDARD' }),
      row('Push alerts', 'push', { checked: true, badge: 'PRIORITY' }),
    ],
  ],
  [
    'Checkbox with right help',
    'help-end',
    [row('Include archived records', 'archived', { description: 'Adds archived items to the current list.' })],
  ],
  [
    'Visible columns',
    'inline',
    [row('Name', 'name', { checked: true }), row('Owner', 'owner'), row('Status', 'status', { checked: true })],
  ],
  [
    'Feature toggles',
    'upper',
    [
      row('AI-powered suggestions', 'suggestions', { checked: true, badge: 'AI' }),
      row('Beta feature access', 'beta', { badge: 'BETA' }),
    ],
  ],
];
/** @type {Array<[string,string,Choice[]]>} */
const switches = [
  ['Airplane mode', 'plain', [row('Airplane mode', 'airplane')]],
  [
    'Sharing preference',
    'described',
    [row('Share across devices', 'share', { description: 'Example preference for syncing across devices.' })],
  ],
  [
    'Disabled switches',
    'plain',
    [row('Disabled (off)', 'off', { disabled: true }), row('Disabled (on)', 'on', { checked: true, disabled: true })],
  ],
  [
    'Switch sizes',
    'sizes',
    [row('Small switch', 'small', { size: 'sm' }), row('Default switch', 'default', { size: 'md' })],
  ],
  ['Notification settings', 'group', channels],
  ['Notification separators', 'rows', channels],
  ['Notification icons', 'icon-rows', channelIcons],
  [
    'Privacy settings',
    'frame',
    [
      row('Profile visibility', 'visibility', { checked: true }),
      row('Show online status', 'online', { checked: true }),
      row('Search indexing', 'index'),
    ],
  ],
  [
    'Switch with help',
    'help-end',
    [
      row('Background updates', 'background', {
        description: 'Allow the host to check for updates in the background.',
      }),
    ],
  ],
  [
    'Feature badges',
    'badges',
    [
      row('AI Copilot', 'copilot', { badge: 'AI', checked: true }),
      row('Smart suggestions', 'suggestions', { badge: 'BETA' }),
    ],
  ],
  ['Switch colors', 'tonal', tones],
  [
    'Sign-out cleanup',
    'confirm',
    [
      row('Clear local data on sign-out', 'clear', {
        tone: 'danger',
        description: 'Preview only. Enabling this sample does not delete anything.',
      }),
    ],
  ],
  [
    'Editor settings',
    'table',
    [
      row('Auto-save', 'save', { checked: true }),
      row('Spell check', 'spell', { checked: true }),
      row('Line numbers', 'line'),
    ],
  ],
  [
    'Service features',
    'tiles',
    [
      row('Analytics', 'analytics', { checked: true, symbol: '▥', description: 'Collect usage trends' }),
      row('Error logging', 'logging', { checked: true, symbol: '!', description: 'Record diagnostic events' }),
      row('CDN caching', 'cache', { symbol: '↔', description: 'Cache static resources' }),
      row('Auto backup', 'backup', { symbol: '↑', description: 'Save recovery copies' }),
    ],
  ],
];
/** @param {'checkbox'|'switch'} control @param {Array<[string,string,Choice[]]>} presets */
const family = (control, presets) =>
  presets.map(([label, mode, choices], index) => ({
    id: 'reui-' + control + '-' + (index + 1),
    title: label,
    spec: /** @type {BinarySpec} */ ({ label, mode, control, choices }),
  }));
export const reuiBinaryPresets = [...family('checkbox', checks), ...family('switch', switches)];
