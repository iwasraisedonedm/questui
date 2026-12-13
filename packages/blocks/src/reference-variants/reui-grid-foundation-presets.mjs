/** @typedef {{key:string;label:string;number?:boolean;icon?:string}} Column */
/** @typedef {{label:string;mode:string;columns:Column[];pageSize?:number}} Spec */
/** @param {string} key @param {string} label @param {Partial<Column>} [meta] @returns {Column} */
const col = (key, label, meta) => ({ key, label, ...meta });
const name = col('name', 'Name'),
  user = col('name', 'User'),
  email = col('email', 'Email'),
  city = col('city', 'Location');
const balance = col('balance', 'Balance', { number: true }),
  company = col('company', 'Company'),
  role = col('role', 'Role'),
  status = col('status', 'Status');
const directory = [name, email, city, balance];
/** @type {Array<[number,string,Spec]>} */
const layouts = [
  [1, 'Pagination', { label: 'Account directory', mode: 'pagination', columns: directory }],
  [
    2,
    'Cell Borders',
    {
      label: 'Employee roster',
      mode: 'borders',
      columns: [name, company, col('role', 'Occupation'), col('salary', 'Salary', { number: true })],
    },
  ],
  [3, 'Dense Layout', { label: 'Compact directory', mode: 'dense', columns: directory }],
  [4, 'Borderless', { label: 'Regional contacts', mode: 'borderless', columns: [name, city, status] }],
  [5, 'Striped Rows', { label: 'Accounts by location', mode: 'striped', columns: directory }],
  [
    6,
    'Auto Width',
    { label: 'Directory with join dates', mode: 'auto', columns: [name, email, city, col('joined', 'Joined')] },
  ],
  [
    10,
    'Column Icons',
    {
      label: 'Contact fields',
      mode: 'icons',
      columns: [
        col('name', 'User', { icon: '[]' }),
        col('email', 'Email', { icon: '@' }),
        col('city', 'Location', { icon: '+' }),
      ],
    },
  ],
  [17, 'Sticky Header', { label: 'Team status', mode: 'sticky', columns: [name, role, status], pageSize: 10 }],
  [18, 'Column Controls', { label: 'Configurable directory', mode: 'controls', columns: [user, email, city, status] }],
  [19, 'Card Container', { label: 'Users', mode: 'card', columns: [user, city, status] }],
  [21, 'Loading Skeleton', { label: 'Employees', mode: 'loading', columns: [user, email, status] }],
  [24, 'Totals Footer', { label: 'Account balances', mode: 'total', columns: [user, role, status, balance] }],
  [25, 'Summary Stats Footer', { label: 'Balance statistics', mode: 'stats', columns: [user, city, status, balance] }],
  [
    26,
    'Aggregate Footer',
    {
      label: 'Member activity',
      mode: 'aggregate',
      columns: [user, status, balance, col('transactions', 'Transactions', { number: true })],
    },
  ],
];
export const reuiGridFoundations = layouts.map(([n, title, spec]) => ({ id: 'reui-data-grid-' + n, title, spec }));
