/** @typedef {{label:string;mode:string;code:string;filename:string;language?:string;other?:string;otherFile?:string;high?:number[]}} Spec */
const total = [
  'export function total(items: number[]) {',
  '  if (!items.length) return 0;',
  '  return items.reduce((sum, item) => sum + item, 0);',
  '}',
].join('\n');
const job = [
  'export function run(job: Job) {',
  '  const input = resolveInput(job);',
  '  const output = summarize(input);',
  '  return { id: job.id, output };',
  '}',
].join('\n');
const log = [
  '$ pnpm test',
  'PASS  src/format.test.ts',
  'PASS  src/parse.test.ts',
  'Tests  12 passed (12)',
  'Time   0.43 seconds',
].join('\n');
const diff = [
  ' export function slug(value: string) {',
  '-  return value.toLowerCase();',
  '+  return value.trim().toLowerCase();',
  ' }',
].join('\n');
const trace = [
  'export function parseAmount(value: string) {',
  '  const amount = Number(value);',
  '  return amount.toFixed(2);',
  '}',
].join('\n');
const repaired = [
  'export function parseAmount(value: string) {',
  '  const amount = Number(value);',
  '  if (!Number.isFinite(amount)) return "0.00";',
  '  return amount.toFixed(2);',
  '}',
].join('\n');
const long = Array.from({ length: 40 }, (_, i) => 'export const setting' + (i + 1) + ' = ' + (i + 1) + ';').join('\n');
const ansi =
  '\x1b[32mPASS\x1b[0m  src/view.test.ts\n\x1b[33mNOTE\x1b[0m  optional preview skipped\n\x1b[36mINFO\x1b[0m  sample run complete';
/** @type {Array<[string,Spec]>} */
const cases = [
  ['Basic', { label: 'Basic source', mode: 'basic', code: total, filename: 'use-totals.ts' }],
  ['Pinned Copy', { label: 'Pinned copy action', mode: 'pinned', code: job, filename: 'job.ts' }],
  ['Streaming Agent', { label: 'Agent code stream', mode: 'stream', code: job, filename: 'app/api/chat/route.ts' }],
  ['AI Chat', { label: 'Chat with a source snippet', mode: 'chat', code: total, filename: 'totals.ts' }],
  ['Diff Summary', { label: 'Diff and summary', mode: 'summary', code: diff, filename: 'lib/cache-key.ts' }],
  ['Transformer Diff', { label: 'Inline diff', mode: 'diff', code: diff, filename: 'slugify.ts' }],
  [
    'Highlights',
    { label: 'Highlighted source lines', mode: 'high', code: job, filename: 'db/client.ts', high: [2, 3] },
  ],
  ['Focus Walkthrough', { label: 'Source walkthrough', mode: 'focus', code: job, filename: 'checkout.ts' }],
  [
    'Terminal Output',
    { label: 'Terminal output', mode: 'terminal', code: log, filename: 'Terminal', language: 'text' },
  ],
  ['Long File', { label: 'Expandable file', mode: 'long', code: long, filename: 'rules.generated.ts' }],
  [
    'Diagnostics & Actions',
    { label: 'Code diagnostics', mode: 'diagnostic', code: trace, filename: 'parse-amount.ts', high: [3] },
  ],
  ['Line Selection', { label: 'Selected lines', mode: 'select', code: total, filename: 'discount.ts' }],
  ['Search In File', { label: 'Search a file', mode: 'search', code: job, filename: 'invites.ts' }],
  [
    'File Tabs',
    { label: 'Source file picker', mode: 'files', code: job, filename: 'job.ts', other: total, otherFile: 'totals.ts' },
  ],
  [
    'Pre-Highlighted Lines',
    {
      label: 'Python with prepared highlights',
      mode: 'syntax',
      code: [
        'def fib(n):',
        '    a, b = 0, 1',
        '    for _ in range(n):',
        '        a, b = b, a + b',
        '    return a',
      ].join('\n'),
      language: 'python',
      filename: 'fib.py',
      high: [1, 5],
    },
  ],
  [
    'Before & After',
    { label: 'Before and after', mode: 'before', code: trace, filename: 'Before', other: repaired, otherFile: 'After' },
  ],
  [
    'Soft Wrap',
    {
      label: 'Soft wrap long lines',
      mode: 'wrap',
      code: 'export const contentPolicy = "default-src self; img-src self data:; connect-src self; object-src none; frame-ancestors none; base-uri self";\nexport const cachePolicy = "max-age=600, stale-while-revalidate=90";',
      filename: 'security-headers.ts',
    },
  ],
  [
    'Unified Patch',
    {
      label: 'Downloadable unified patch',
      mode: 'patch',
      code: '--- a/src/slug.ts\n+++ b/src/slug.ts\n@@ -1,2 +1,2 @@\n' + diff,
      filename: 'src/slug.ts',
    },
  ],
  ['Design Token Theme', { label: 'Code theme preview', mode: 'theme', code: job, filename: 'use-theme.ts' }],
  ['Always Dark', { label: 'Dark source specimen', mode: 'dark', code: total, filename: 'hero.tsx', language: 'tsx' }],
  [
    'Dark Terminal',
    { label: 'Dark test output', mode: 'dark-terminal', code: log, filename: 'vitest', language: 'text' },
  ],
  [
    'Accept & Reject',
    { label: 'Local patch decision', mode: 'decision', code: diff, other: total, filename: 'billing/retry-payment.ts' },
  ],
  ['Code Folding', { label: 'Folding preview', mode: 'fold', code: long, filename: 'sync-workspace.ts' }],
  [
    'Fix With AI',
    { label: 'Sample fix preview', mode: 'fix', code: trace, other: repaired, filename: 'invoice.ts', high: [3] },
  ],
  ['Reference Lines', { label: 'Source line references', mode: 'references', code: job, filename: 'workspace.ts' }],
  [
    'External Scroll',
    {
      label: 'Scrollable code workspace',
      mode: 'external',
      code: long,
      filename: 'workspace.ts',
      other: job,
      otherFile: 'job.ts',
    },
  ],
  ['ANSI Terminal', { label: 'ANSI output preview', mode: 'ansi', code: ansi, filename: 'Terminal', language: 'text' }],
];
export const reuiCodeRecipes = cases.map(([title, spec], i) => ({ id: 'reui-code-block-' + (i + 1), title, spec }));
