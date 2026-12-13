/** @typedef {string|{text:string,kind:'badge'|'code'|'avatar'|'amount'|'qty'|'action'|'link',tone?:'neutral'|'accent'|'success'|'warning'|'danger',value?:number}} Cell */
/** @typedef {{caption:string,headers:string[],rows:Cell[][],footer?:Cell[],dataset?:'attributes'|'order'}} Spec */
/** @param {string} text @param {'neutral'|'accent'|'success'|'warning'|'danger'} [tone] @returns {Cell} */
const badge = (text, tone = 'neutral') => ({ text, kind: 'badge', tone });
/** @param {string} text @returns {Cell} */
const code = (text) => ({ text, kind: 'code' });
/** @param {string} text @returns {Cell} */
const avatar = (text) => ({ text, kind: 'avatar' });
/** @param {number} value @returns {Cell} */
const amount = (value) => ({ text: '$' + (value / 100).toFixed(2), kind: 'amount', value });
/** @param {string} text @returns {Cell} */
const action = (text) => ({ text, kind: 'action' });
/** @param {string} text @returns {Cell} */
const link = (text) => ({ text, kind: 'link' });
/** @param {number} value @returns {Cell} */
const qty = (value) => ({ text: String(value), kind: 'qty', value });
/** @type {Array<[string,Spec]>} */
const tables = [
  [
    'Basic',
    {
      caption: 'Recent invoices',
      headers: ['Invoice', 'Status', 'Method', 'Amount'],
      rows: [
        [code('Q-1041'), 'Paid', 'Card', amount(12400)],
        [code('Q-1042'), 'Pending', 'Transfer', amount(8900)],
        [code('Q-1043'), 'Unpaid', 'Card', amount(25100)],
      ],
    },
  ],
  [
    'With Footer',
    {
      caption: 'Invoice summary',
      headers: ['Invoice', 'Status', 'Amount'],
      rows: [
        [code('Q-2101'), 'Paid', amount(34000)],
        [code('Q-2102'), 'Pending', amount(18000)],
        [code('Q-2103'), 'Paid', amount(6200)],
      ],
      footer: ['Total', '', amount(58200)],
    },
  ],
  [
    'Status Badges',
    {
      caption: 'Delivery tasks',
      headers: ['Task', 'Status'],
      rows: [
        ['Inspect token export', badge('Complete', 'success')],
        ['Snapshot the preview', badge('In review', 'accent')],
        ['Prepare demo notes', badge('Blocked', 'warning')],
      ],
    },
  ],
  [
    'Actions Column',
    {
      caption: 'Supply catalog',
      headers: ['Product', 'Price', 'Actions'],
      rows: [
        ['Signal notebook', amount(1200), action('Inspect record')],
        ['Studio card', amount(2500), action('Inspect record')],
        ['Terminal badge set', amount(900), action('Inspect record')],
      ],
    },
  ],
  [
    'Interactive Rows',
    {
      caption: 'Editable sample order',
      headers: ['Item', 'Quantity', 'Price'],
      dataset: 'order',
      rows: [
        ['Signal notebook', qty(2), amount(1200)],
        ['Studio card', qty(1), amount(2500)],
        ['Terminal badge set', qty(3), amount(900)],
      ],
      footer: ['Order total', '', amount(7600)],
    },
  ],
  [
    'Team Members',
    {
      caption: 'Workspace team',
      headers: ['Member', 'Role', 'Status'],
      rows: [
        [avatar('Lee Tang'), 'Owner', badge('Active', 'success')],
        [avatar('Morgan Kim'), 'Editor', badge('Active', 'success')],
        [avatar('River Shaw'), 'Reviewer', badge('Invited', 'accent')],
      ],
    },
  ],
  [
    'Orders',
    {
      caption: 'Order queue',
      headers: ['Order', 'Customer', 'Status', 'Amount'],
      rows: [
        [code('ORD-184'), avatar('Kai Reed'), badge('Shipped', 'success'), amount(12900)],
        [code('ORD-185'), avatar('Mina Chen'), badge('Packing', 'accent'), amount(6500)],
        [code('ORD-186'), avatar('Sam Vega'), badge('On hold', 'warning'), amount(18900)],
      ],
    },
  ],
  [
    'Projects',
    {
      caption: 'Delivery projects',
      headers: ['Project', 'Status', 'Team', 'Due'],
      rows: [
        [link('Display refresh'), badge('In review', 'accent'), 'Design · Engineering', 'Mar 12'],
        [link('Token cleanup'), badge('Active', 'success'), 'Design systems', 'Mar 18'],
        [link('Navigation pilot'), badge('Waiting', 'warning'), 'Frontend', 'Mar 24'],
      ],
    },
  ],
  [
    'Activity Log',
    {
      caption: 'Workspace activity',
      headers: ['User', 'Action', 'Target', 'Time'],
      rows: [
        [avatar('Lee Tang'), badge('Created', 'success'), code('design-audit'), '09:40 UTC'],
        [avatar('Morgan Kim'), badge('Updated', 'accent'), code('reference-index'), '09:18 UTC'],
        [avatar('River Shaw'), badge('Reviewed'), code('release-notes'), '08:51 UTC'],
      ],
    },
  ],
  [
    'Subscriptions',
    {
      caption: 'Sample subscriptions',
      headers: ['Service', 'Plan', 'Billing', 'Status', 'Actions'],
      rows: [
        ['Studio notes', 'Team', amount(2400), badge('Active', 'success'), action('View sample plan')],
        ['Asset vault', 'Pro', amount(1600), badge('Renewal due', 'warning'), action('View sample plan')],
        ['Preview hosting', 'Starter', amount(0), badge('Active', 'success'), action('View sample plan')],
      ],
    },
  ],
  [
    'Inventory',
    {
      caption: 'Stock inventory',
      headers: ['Product', 'Category', 'Stock', 'Price'],
      rows: [
        ['Signal notebook', 'Stationery', badge('48 in stock', 'success'), amount(1200)],
        ['Studio card', 'Print', badge('4 left', 'warning'), amount(2500)],
        ['Terminal badge set', 'Accessories', badge('Out of stock', 'danger'), amount(900)],
      ],
    },
  ],
  [
    'API Keys',
    {
      caption: 'API key specimens (not valid credentials)',
      headers: ['Name', 'Key', 'Permissions', 'Status', 'Actions'],
      rows: [
        [
          'Docs sandbox',
          code('EXAMPLE ·•• 1041'),
          badge('Read only'),
          badge('Active', 'success'),
          action('Show sample scope'),
        ],
        [
          'Catalog sandbox',
          code('EXAMPLE ·•• 1042'),
          badge('Read/write', 'accent'),
          badge('Paused', 'warning'),
          action('Show sample scope'),
        ],
        ['Old preview', code('EXAMPLE ·•• 1043'), badge('Read only'), badge('Inactive'), action('Show sample scope')],
      ],
    },
  ],
  [
    'File Manager',
    {
      caption: 'Workspace files',
      headers: ['Name', 'Owner', 'Sharing', 'Size', 'Modified'],
      rows: [
        [link('Release-notes.pdf'), avatar('Lee Tang'), badge('Team', 'accent'), '2.4 MB', 'Mar 08'],
        [link('Tokens.csv'), avatar('Morgan Kim'), badge('Private'), '28 KB', 'Mar 11'],
        [link('Audit.txt'), avatar('River Shaw'), badge('Team', 'accent'), '13 KB', 'Mar 13'],
      ],
    },
  ],
  [
    'Issues',
    {
      caption: 'Issue queue',
      headers: ['ID', 'Issue', 'Assignee', 'Status'],
      rows: [
        [code('UI-318'), link('Improve narrow layout'), avatar('Lee Tang'), badge('Open', 'accent')],
        [code('UI-319'), link('Check keyboard labels'), avatar('Morgan Kim'), badge('In review', 'warning')],
        [code('UI-320'), link('Publish preview'), avatar('River Shaw'), badge('Closed', 'success')],
      ],
    },
  ],
  [
    'Leaderboard',
    {
      caption: 'Sample sprint standings',
      headers: ['#', 'Player', 'Level', 'Score', 'Change'],
      rows: [
        ['01', avatar('Kai Reed'), '12', '8,420', badge('Up 2', 'success')],
        ['02', avatar('Mina Chen'), '11', '8,180', badge('No change')],
        ['03', avatar('Sam Vega'), '10', '7,920', badge('Down 1', 'warning')],
      ],
    },
  ],
  [
    'Employee Profile',
    {
      caption: 'Employee profile',
      headers: [],
      dataset: 'attributes',
      rows: [
        ['Employee', avatar('Morgan Kim')],
        ['Role', 'Interface designer'],
        ['Email', code('morgan@example.com')],
        ['Location', 'Remote'],
        ['Status', badge('Active', 'success')],
        ['Start date', 'March 15, 2022'],
        ['Department', 'Design systems'],
      ],
    },
  ],
  [
    'Server Config',
    {
      caption: 'Server configuration (sample)',
      headers: [],
      dataset: 'attributes',
      rows: [
        ['Server', code('preview-01.example.com')],
        ['Operating system', 'Linux'],
        ['Instance', '2 vCPU / 4 GB'],
        ['Network', code('192.0.2.20')],
        ['Environment', badge('Preview', 'accent')],
        ['Region', 'US West'],
        ['State', badge('Running', 'success')],
      ],
    },
  ],
];
export const reuiTableRecipes = tables.map(([title, spec], i) => ({ id: 'reui-table-' + (i + 1), title, spec }));
