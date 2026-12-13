/** @typedef {{label:string; mode:string; placeholder?:string; value?:string}} AddonSpec */
/** @type {Array<[string,AddonSpec]>} */
const examples = [
  ['AI Chat Toolbar', { label: 'AI prompt', mode: 'composer', placeholder: 'Draft a message…' }],
  [
    'AI Chat Attachments',
    { label: 'Prompt with attachments', mode: 'attachments', placeholder: 'Plan, search or build…' },
  ],
  ['Label Usage', { label: 'Search components', mode: 'label', placeholder: 'Search components' }],
  ['Multiple End Actions', { label: 'Component name', mode: 'multi', placeholder: 'Component name' }],
  ['Popover Trigger', { label: 'Connection URL', mode: 'connection', value: 'https://example.com' }],
  ['Sparkles Shortcut', { label: 'Generation prompt', mode: 'shortcut', placeholder: 'Describe what to generate' }],
  ['Success Indicator', { label: 'Workspace handle', mode: 'success', value: 'reui_dev' }],
  ['Results Count', { label: 'Search logs', mode: 'logs', placeholder: 'Search messages or levels' }],
  ['Textarea Actions', { label: 'Comment', mode: 'comment', placeholder: 'Write a comment…' }],
  ['Button Group', { label: 'Domain name', mode: 'domain', placeholder: 'example' }],
  ['Three Dot Menu', { label: 'File name', mode: 'file', value: 'notes.md' }],
  ['Pill Category', { label: 'Search products', mode: 'category', placeholder: 'Search products' }],
  ['Inline Addons', { label: 'Amount', mode: 'currency', placeholder: '0.00' }],
  ['Inline Block-End', { label: 'Budget', mode: 'currency-foot', placeholder: '0.00' }],
  ['Member Row', { label: 'Member', mode: 'member', value: '@operator' }],
  ['Project Save', { label: 'Project name', mode: 'project', placeholder: 'Enter project name' }],
  ['Pill AI Prompt', { label: 'Quick prompt', mode: 'quick', placeholder: 'Ask anything…' }],
  ['Password Toggle', { label: 'Password', mode: 'password', placeholder: 'Enter password' }],
  ['API Request', { label: 'Endpoint path', mode: 'request', value: '/v1/tasks' }],
  ['Order Search', { label: 'Search orders', mode: 'orders', placeholder: 'Order or status' }],
  ['Company Search', { label: 'Search companies', mode: 'companies', placeholder: 'Company or region' }],
  ['Contact Search', { label: 'Search contacts', mode: 'contacts', placeholder: 'Name or status' }],
  ['Share Link', { label: 'Share link', mode: 'share', value: 'https://example.com/share/review' }],
];
export const reuiInputAddonPresets = examples.map(([title, spec], index) => ({
  id: 'reui-input-group-' + (18 + index),
  title,
  spec,
}));
