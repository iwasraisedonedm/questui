/** @typedef {{label:string;detail?:string;status?:string;meta?:string;aux?:boolean}} Leaf */
/** @typedef {{label:string;meta?:string;children:Leaf[]}} Group */
/** @typedef {{label:string;meta?:string;groups:Group[]}} Branch */
/** @typedef {{label:string;mode:string;branches:Branch[];initial:number;finish?:boolean}} NestedSpec */

/** @type {Array<[string,string[]]>} */
const orders = [
  ['10021', ['1 issue', '2 issues', 'Pending']],
  ['10001', ['Passed', 'Passed', 'Passed']],
  ['10024', ['Passed', 'Pending', 'Pending']],
  ['10032', ['Passed', 'Passed', 'Pending']],
  ['10011', ['Pending', 'Pending', 'Pending']],
  ['10033', ['Passed', '3 issues', 'Pending']],
];
const matches = ['Document validation', '3-way line match', 'Approve payment'];
const matchDetails = [
  'Review the example invoice and its supporting documents.',
  'Compare the sample invoice, purchase order, and goods receipt.',
  'Read the approval status. No payment is authorized here.',
];
/** @type {Branch[]} */
const purchase = orders.map(([number, statuses]) => ({
  label: 'PO-2026-' + number,
  meta: statuses.some((status) => status.endsWith('issue') || status.endsWith('issues'))
    ? 'Review'
    : statuses.every((status) => status === 'Passed')
      ? 'Ready'
      : undefined,
  groups: [
    {
      label: '3WIM',
      meta: 'Three-way invoice match',
      children: matches.map((label, i) => ({ label, status: statuses[i], detail: matchDetails[i] })),
    },
    {
      label: 'More',
      children: [
        {
          label: 'Schedule payment',
          detail: 'Inspect a sample payment schedule. Nothing is scheduled here.',
          aux: true,
        },
        { label: 'Post to ledger', detail: 'Read the example ledger handoff. No records are written.', aux: true },
      ],
    },
  ],
}));

/** @type {Array<[string,Array<[string,string,string[]]>]>} */
const areas = [
  [
    'Endpoint Security',
    [
      ['Inventory', '248', ['Device Discovery', 'Agent Coverage', 'Installed Software']],
      ['Threat Detection', '12', ['Overview', 'Suspicious Activity', 'Malware Events', 'Network Anomalies']],
      ['Vulnerabilities', '37 · High', ['Critical CVEs', 'Missing Patches', 'Exposed Services']],
      ['Policies', '8', ['Disk Encryption', 'Firewall Rules', 'Screen Lock']],
      ['Quarantine', '5', ['Isolated Devices', 'Held Files']],
      ['Response', '7 · Mild', ['Open Incidents', 'Remediation']],
    ],
  ],
  [
    'Identity & Access',
    [
      ['Accounts', '64', ['Privileged Users', 'Stale Accounts']],
      ['Authentication', '9 · High', ['MFA Coverage', 'Password Policy']],
    ],
  ],
  [
    'Application Security',
    [
      ['Dependencies', '112', ['Known CVEs', 'License Risks']],
      ['Code Scanning', '23', ['Hardcoded Secrets', 'Injection Flaws']],
    ],
  ],
  [
    'Data Protection',
    [
      ['Encryption', '4', ['Data at Rest', 'Data in Transit']],
      ['Backups', '3', ['Retention', 'Restore Tests']],
    ],
  ],
];
/** @type {Branch[]} */
const security = areas.map(([label, groups]) => ({
  label,
  groups: groups.map(([name, meta, checks]) => ({
    label: name,
    meta,
    children: checks.map((check) => ({
      label: check,
      detail: 'Review the ' + check.toLowerCase() + ' checkpoint in this sample ' + name.toLowerCase() + ' inventory.',
    })),
  })),
}));

/** @type {Array<[string,string[]]>} */
const phases = [
  ['Resolution Planning', ['Review Ticket', 'Find Root Cause', 'Draft Plan']],
  ['Scope Alignment', ['Confirm Impact', 'Agree on Scope', 'Assign Owners']],
  ['Implementation', ['Configure Solution', 'Connect Systems', 'Apply Changes', 'Run Workflow', 'Prepare Output']],
  ['Outcome Verification', ['Run Tests', 'Validate Results', 'Confirm with Customer']],
  ['Final Summary', ['Write Summary', 'Share Report', 'Close Ticket']],
];
/** @type {Branch[]} */
const workflow = phases.map(([label, children]) => ({
  label,
  groups: [
    {
      label: 'Tasks',
      children: children.map((task) => ({
        label: task,
        detail: 'Review the “' + task + '” checkpoint in the sample ' + label.toLowerCase() + ' phase.',
      })),
    },
  ],
}));
/** @type {Array<[number,string,NestedSpec]>} */
const presets = [
  [20, 'Purchase Orders', { label: 'Purchase orders', mode: 'purchase', branches: purchase, initial: 1 }],
  [21, 'Security Checks', { label: 'Security review', mode: 'security', branches: security, initial: 5, finish: true }],
  [
    43,
    'Collapsible Sub-Steps',
    { label: 'Resolution workflow', mode: 'collapsible', branches: workflow, initial: 9, finish: true },
  ],
  [
    44,
    'Right-Aligned Sub-Steps',
    { label: 'Resolution task rail', mode: 'right', branches: workflow, initial: 9, finish: true },
  ],
];
export const reuiStepperGroups = presets.map(([id, title, spec]) => ({ id: 'reui-stepper-' + id, title, spec }));
