/** @typedef {{label:string;value:string;description?:string;badge?:string;mark?:string;tone?:'accent'|'success'|'warning';disabled?:boolean}} RadioOption */
/** @typedef {{label:string;mode:string;options?:RadioOption[];value?:string;description?:string;error?:string;placeholder?:string}} SingleSpec */
/** @param {string} label @param {string} value @param {Partial<RadioOption>} [detail] @returns {RadioOption} */
const option = (label, value, detail) => ({ label, value, ...detail });
const density = [option('Default', 'default'), option('Comfortable', 'comfortable'), option('Compact', 'compact')];
/** @type {SingleSpec[]} */
const radios = [
  { label: 'Display density', mode: 'plain', value: 'comfortable', options: density },
  {
    label: 'Density with unavailable option',
    mode: 'plain',
    value: 'comfortable',
    options: density.map((row) => ({ ...row, disabled: row.value === 'comfortable' })),
  },
  {
    label: 'Spacing preference',
    mode: 'plain',
    value: 'comfortable',
    options: [
      option('Default', 'default', { description: 'Use the workspace’s normal spacing.' }),
      option('Comfortable', 'comfortable', { description: 'More room between items.' }),
      option('Compact', 'compact', { description: 'Fit more items on screen.' }),
    ],
  },
  {
    label: 'Alert channel',
    mode: 'plain',
    value: 'email',
    error: 'Choose a verified channel in your account settings.',
    options: [option('Email only', 'email'), option('SMS only', 'sms')],
  },
  {
    label: 'Indicator color',
    mode: 'swatch',
    value: 'blue',
    options: [
      option('Blue', 'blue', { tone: 'accent' }),
      option('Green', 'green', { tone: 'success' }),
      option('Yellow', 'yellow', { tone: 'warning' }),
    ],
  },
  {
    label: 'Battery level',
    mode: 'plain',
    value: 'medium',
    description: 'Choose the preferred battery mode.',
    options: [option('High', 'high'), option('Medium', 'medium'), option('Low', 'low')],
  },
  {
    label: 'Plan features',
    mode: 'card',
    value: 'plus',
    options: [
      option('Plus', 'plus', { description: 'For a small workspace.' }),
      option('Pro', 'pro', { description: 'For a growing team.' }),
    ],
  },
  {
    label: 'Shipping speed',
    mode: 'list',
    value: 'standard',
    options: [
      option('Standard shipping', 'standard'),
      option('Express shipping', 'express'),
      option('Overnight shipping', 'overnight'),
    ],
  },
  {
    label: 'Contact method',
    mode: 'icon-list',
    value: 'email',
    options: [
      option('Email', 'email', { mark: '@' }),
      option('Phone', 'phone', { mark: '+' }),
      option('Chat', 'chat', { mark: '>' }),
    ],
  },
  {
    label: 'Display language',
    mode: 'frame',
    value: 'en',
    options: [option('English', 'en'), option('Spanish', 'es'), option('French', 'fr'), option('German', 'de')],
  },
  {
    label: 'Finance module',
    mode: 'grid',
    value: 'payments',
    options: [
      option('Payments', 'payments', { mark: '$' }),
      option('Invoices', 'invoices', { mark: '≡' }),
      option('Billing', 'billing', { mark: '#' }),
      option('Reports', 'reports', { mark: '▥' }),
    ],
  },
  {
    label: 'Assigned operator',
    mode: 'profile',
    value: 'emma',
    options: [
      option('Emma Wilson', 'emma', { description: '@emma', mark: 'EW' }),
      option('John Rivera', 'john', { description: '@john', mark: 'JR' }),
    ],
  },
  {
    label: 'Payment preference',
    mode: 'payment',
    value: 'card',
    description: 'Example choices only. Nothing is charged.',
    options: [
      option('Card ending in 4820', 'card', { description: 'Primary example card', mark: 'CARD' }),
      option('Card ending in 1976', 'backup', { description: 'Secondary example card', mark: 'CARD' }),
      option('Bank transfer', 'bank', { mark: 'BANK' }),
    ],
  },
  {
    label: 'Draft visibility',
    mode: 'tooltip',
    value: 'public',
    options: [
      option('Public', 'public', { description: 'In a connected app this could be visible to anyone.' }),
      option('Private', 'private', { description: 'In a connected app only invited viewers would have access.' }),
    ],
  },
  {
    label: 'Release channel',
    mode: 'badge',
    value: 'stable',
    options: [
      option('Stable', 'stable', { badge: 'DEFAULT' }),
      option('Beta', 'beta', { badge: 'PREVIEW' }),
      option('Canary', 'canary', { badge: 'EARLY' }),
    ],
  },
  {
    label: 'Access role',
    mode: 'inline',
    value: 'viewer',
    options: [option('Admin', 'admin'), option('Editor', 'editor'), option('Viewer', 'viewer')],
  },
  {
    label: 'Pricing tier',
    mode: 'pricing',
    value: 'pro',
    options: [
      option('Free', 'free', { description: 'For individual experiments.', badge: '$0/mo' }),
      option('Pro', 'pro', { description: 'For professionals and small teams.', badge: '$19/mo' }),
      option('Enterprise', 'enterprise', { description: 'For organizations with advanced needs.', badge: '$49/mo' }),
    ],
  },
];
/** @type {SingleSpec[]} */
const textareas = [
  { label: 'Message', mode: 'bare', placeholder: 'Type your message…' },
  { label: 'Message', mode: 'invalid', placeholder: 'Type your message…', error: 'Add a message before continuing.' },
  { label: 'Your message', mode: 'labeled', placeholder: 'Type your message…' },
  {
    label: 'Feedback',
    mode: 'described',
    placeholder: 'Type your message…',
    description: 'Tell us what worked and what could be clearer.',
  },
  { label: 'Message (disabled)', mode: 'disabled', placeholder: 'Message editing unavailable' },
  { label: 'Bio', mode: 'counter', placeholder: 'Tell us about yourself…' },
];
export const reuiSinglePresets = [
  ...radios.map((spec, index) => ({ id: 'reui-radio-group-' + (index + 1), title: spec.label, field: 'radio', spec })),
  ...textareas.map((spec, index) => ({
    id: 'reui-textarea-' + (index + 1),
    title: spec.label,
    field: 'textarea',
    spec,
  })),
];
