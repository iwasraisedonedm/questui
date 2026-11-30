export const levels = {
  bids: [
    { price: 41.24, size: 120 },
    { price: 41.22, size: 260 },
    { price: 41.18, size: 180 },
    { price: 41.1, size: 410 },
    { price: 41.04, size: 510 },
  ],
  asks: [
    { price: 41.28, size: 160 },
    { price: 41.31, size: 190 },
    { price: 41.36, size: 310 },
    { price: 41.42, size: 360 },
    { price: 41.5, size: 220 },
  ],
};
const prices = [40, 40.3, 40.22, 40.66, 40.58, 40.85, 41.04, 40.96, 41.1, 41.33, 41.25, 41.28] as const;
export const candles = prices.flatMap((open, i) => {
  const close = prices[i + 1];
  return close === undefined
    ? []
    : [
        {
          label: `09:${String(20 + i * 3).padStart(2, '0')}`,
          open,
          close,
          high: Number((Math.max(open, close) + (0.08 + 0.045 * (i % 4))).toFixed(2)),
          low: Number((Math.min(open, close) - (0.06 + 0.02 * (i % 3))).toFixed(2)),
          volume: [81, 62, 117, 79, 95, 139, 102, 89, 162, 108, 93][i],
        },
      ];
});
export const points = prices.map((value, i) => ({ label: 'S' + (i + 1), value }));
export const allocation = [
  { label: 'AXIS', value: 44, change: 1.52 },
  { label: 'MERIDIAN', value: 24, change: -0.83 },
  { label: 'VECTOR', value: 16, change: 2.11 },
  { label: 'ORBIT', value: 10, change: -1.09 },
  { label: 'CASH', value: 6, change: 0 },
];
export const flow = [
  { source: 'Settlements', target: 'Available', value: 66 },
  { source: 'Settlements', target: 'Reserved', value: 14 },
  { source: 'Receivables', target: 'Available', value: 16 },
  { source: 'Receivables', target: 'Treasury', value: 36 },
  { source: 'Interest', target: 'Treasury', value: 8 },
  { source: 'Interest', target: 'Reserved', value: 4 },
];
export const scenarios = [
  { label: 'Dec', low: 38.3, base: 41.8, high: 44.6 },
  { label: 'Jan', low: 36.1, base: 43.2, high: 48.4 },
  { label: 'Feb', low: 35.8, base: 44.1, high: 55.2 },
];
export const indexedSeries = [
  { key: 'axis', label: 'AXIS' },
  { key: 'market', label: 'Broad market' },
  { key: 'reserve', label: 'Reserve blend' },
];
export const indexed = prices.map((value, i) => ({
  label: 'S' + (i + 1),
  values: {
    axis: Number(((value / prices[0]) * 100).toFixed(2)),
    market: [100, 100.4, 100.2, 100.5, 100.3, 100.7, 100.8, 101.1, 100.9, 101.3, 101.2, 101.5][i],
    reserve: Number((100 + i * 0.04).toFixed(2)),
  },
}));

export const movingAverages = prices.map((price, i) => ({
  label: 'S' + (i + 1),
  values: {
    price,
    short: i < 2 ? null : Number((prices.slice(i - 2, i + 1).reduce((a, b) => a + b, 0) / 3).toFixed(3)),
    long: i < 5 ? null : Number((prices.slice(i - 5, i + 1).reduce((a, b) => a + b, 0) / 6).toFixed(3)),
  },
}));
export const averageSeries = [
  { key: 'price', label: 'Price' },
  { key: 'short', label: '3-sample SMA' },
  { key: 'long', label: '6-sample SMA' },
];
export const quotes = [
  { label: 'AXIS', price: 41.28, change: '+1.52%', values: prices.slice(-7) },
  { label: 'MERIDIAN', price: 17.31, change: '−0.83%', values: [17.9, 17.81, 17.72, 17.76, 17.64, 17.43, 17.31] },
  { label: 'VECTOR', price: 8.54, change: '+2.11%', values: [8.13, 8.3, 8.2, 8.4, 8.31, 8.52, 8.54] },
  { label: 'ORBIT', price: 25.9, change: '−1.09%', values: [26.6, 26.3, 26.42, 26.21, 26.26, 26.01, 25.9] },
];
export const quoteRows = quotes.map((row, i) => [
  row.label,
  row.price,
  [1.52, -0.83, 2.11, -1.09][i] ?? null,
  [25122, 14926, 8428, 4174][i] ?? null,
]);
export const holdingRows = quotes.map((row, i) => [
  row.label,
  [440, 240, 160, 100][i] ?? null,
  row.price,
  [44, 24, 16, 10][i] ?? null,
]);
export const printRows = [
  ['09:50:11', 'Bid', 41.24, 120],
  ['09:49:52', 'Ask', 41.28, 170],
  ['09:49:18', 'Ask', 41.31, 90],
  ['09:48:44', 'Bid', 41.22, 130],
  ['09:48:20', 'Ask', 41.31, 80],
];
export const cashRows = [
  ['USD', 127400, 19000, 108400],
  ['EUR', 41300, 4200, 37100],
  ['GBP', 26100, 3200, 22900],
  ['JPY', 3590000, 600000, 2990000],
];
type Cell = string | number | boolean | null;
export function table(label: string, cols: [string, 'number'?][], input: Cell[][]) {
  return {
    label,
    columns: cols.map(([label, type], i) => ({ key: 'c' + i, label, type: type ?? ('text' as const) })),
    rows: input.map((cells, i) => ({
      id: 'r' + i,
      cells: Object.fromEntries(cells.map((cell, j) => ['c' + j, cell])),
    })),
  };
}
export const quoteTable = table(
  'Instrument quotes',
  [['Symbol'], ['Last · USD', 'number'], ['Move · %', 'number'], ['Volume', 'number']],
  quoteRows,
);
export const holdingTable = table(
  'Holding register',
  [['Symbol'], ['Quantity', 'number'], ['Mark · USD', 'number'], ['Weight · %', 'number']],
  holdingRows,
);
export const tapeTable = table(
  'Sample time and sales',
  [['Time · UTC'], ['Side'], ['Price · USD', 'number'], ['Units', 'number']],
  printRows,
);
const ledger = table(
  'Settlement ledger',
  [['Reference'], ['Event'], ['Amount · USD', 'number'], ['State']],
  [
    ['tx-04', 'Payment', 2800, 'Cleared'],
    ['tx-03', 'Payout', -750, 'In transit'],
    ['tx-02', 'Refund', -120, 'Cleared'],
    ['tx-01', 'Payment', 480, 'Reserved'],
  ],
);
const accounts = table(
  'Account exposure',
  [['Account'], ['Balance · USD', 'number'], ['Holdings', 'number'], ['Exposure']],
  [
    ['Core', 8410, 6, 'Base'],
    ['Income', 2840, 4, 'Base'],
    ['Growth', 5190, 7, 'Higher'],
    ['Reserve', 1620, 2, 'Lower'],
  ],
);
const currencies = table(
  'Currency balances in native units',
  [['Currency'], ['Booked', 'number'], ['Reserved', 'number'], ['Available', 'number']],
  cashRows,
);
const accountRows = table(
  'Account register · native units',
  [['Currency'], ['Available', 'number'], ['Latest entry'], ['State']],
  [
    ['USD', 4240, 'Deposit', 'Cleared'],
    ['EUR', 3180, 'Transfer', 'Pending'],
    ['GBP', 925, 'Payment', 'Cleared'],
  ],
);
const positions = table(
  'Illustrative open positions',
  [['Symbol'], ['Side'], ['Units', 'number'], ['Mark · USD', 'number'], ['Δ USD', 'number']],
  [
    ['AXIS', 'Long', 440, 41.28, 248.9],
    ['MERIDIAN', 'Short', 240, 17.31, -31.2],
    ['VECTOR', 'Long', 160, 8.54, 12.4],
  ],
);
const overviewStats = [
  { label: 'Book value', value: '18,060.00', unit: 'USD' },
  { label: 'Latest change', value: '+1.52', unit: '%', detail: 'Supplied snapshot' },
  { label: 'Reserve weight', value: 6, unit: '%' },
];
const rate = { label: 'AXIS order estimate', base: 'AXIS', quote: 'USD', price: 41.28 };
const swap = { label: 'Illustrative conversion', base: 'AXIS', quote: 'USD', price: 41.28, kind: 'swap' as const };
const book = { label: 'Price ladder', ...levels, priceUnit: 'USD', sizeUnit: 'units', view: 'book' as const };
const candleFixture = { label: 'AXIS · 3-minute observations', data: candles, volume: true, inspect: true, wide: true };
const indexFixture = {
  label: 'Common start · 100',
  series: indexedSeries,
  data: indexed,
  baseline: 100,
  inspect: true,
};
const clock = { timestamp: '2026-11-30T09:50:00Z', asOf: '09:50 UTC' };
export const deskExamples = {
  overview: {
    ...clock,
    label: 'ACCOUNT / PORTFOLIO',
    stats: overviewStats,
    holdings: allocation,
    records: holdingTable,
    series: indexFixture,
  },
  allocation: {
    ...clock,
    label: 'ANALYSIS / CONCENTRATION',
    stats: [
      { label: 'Largest bucket', value: 44, unit: '%' },
      { label: 'Groups', value: 5 },
    ],
    holdings: allocation,
    records: holdingTable,
  },
  accounts: {
    ...clock,
    label: 'PORTFOLIO / ACCOUNTS',
    stats: [
      { label: 'Accounts', value: 4 },
      { label: 'Reserve', value: 1620, unit: 'USD' },
    ],
    records: accounts,
    holdings: allocation,
  },
  discovery: { ...clock, label: 'MARKET / BROWSE', watch: quotes, holdings: allocation, records: quoteTable },
  screener: {
    ...clock,
    label: 'MARKET / SCREENER',
    records: quoteTable,
    activity: allocation.filter((row) => row.label !== 'CASH').map((row) => ({ label: row.label, value: row.change })),
    sourceNote: 'Select a column to sort or enter a symbol. Signed changes are percentages.',
  },
  terminal: {
    ...clock,
    label: 'AXIS / USD',
    stats: [
      { label: 'Latest close', value: 41.28, unit: 'USD' },
      { label: 'Bid / ask', value: '41.24 / 41.28' },
      { label: 'Tick size', value: 0.01, unit: 'USD' },
    ],
    candles: candleFixture,
    book,
    ticket: rate,
    records: positions,
  },
  compute: {
    ...clock,
    label: 'INFRA / COMPUTE',
    stats: [
      { label: 'Regions', value: 3 },
      { label: 'Node classes', value: 3 },
    ],
    records: table(
      'Compute directory',
      [['Node'], ['Zone'], ['Memory · GiB', 'number'], ['Rate · USD/hr', 'number'], ['Availability']],
      [
        ['pod-a17', 'AMS', 80, 2.1, 'Available'],
        ['pod-b43', 'SJC', 48, 1.2, 'Waitlist'],
        ['pod-c82', 'AMS', 24, 0.48, 'Available'],
        ['pod-d03', 'FRA', 80, 1.89, 'Available'],
      ],
    ),
    activity: [
      { label: 'AMS', value: 2 },
      { label: 'FRA', value: 1 },
      { label: 'SJC', value: 0 },
    ],
  },
  wallet: {
    ...clock,
    label: 'WALLET / ASSETS',
    holdings: allocation,
    stats: [
      { label: 'Tracked positions', value: 4 },
      { label: 'Settlement', value: 'USD' },
    ],
    series: indexFixture,
    ticket: swap,
    records: holdingTable,
  },
  balances: {
    ...clock,
    label: 'BUSINESS / CASH',
    stats: [
      { label: 'Currencies', value: 4 },
      { label: 'USD available', value: 108400, unit: 'USD' },
    ],
    records: currencies,
    flows: flow,
    activity: [
      { label: 'Invoices due', value: 36 },
      { label: 'Fees due', value: -8 },
      { label: 'Payroll due', value: -18 },
    ],
  },
  payouts: {
    ...clock,
    label: 'MERCHANT / LEDGER',
    stats: [
      { label: 'Available', value: 108400, unit: 'USD' },
      { label: 'Reserved', value: 19000, unit: 'USD' },
      { label: 'Booked', value: 127400, unit: 'USD' },
    ],
    records: ledger,
    flows: flow,
  },
  money: {
    ...clock,
    label: 'PERSONAL / CURRENCIES',
    stats: [
      { label: 'Accounts', value: 3 },
      { label: 'USD available', value: 4240, unit: 'USD' },
    ],
    records: accountRows,
    ticket: { ...swap, base: 'USD', quote: 'EUR', price: 0.91 },
  },
  benchmarks: {
    ...clock,
    label: 'RESEARCH / BENCHMARK',
    stats: [
      { label: 'Series', value: 3 },
      { label: 'Common start', value: 100, detail: 'Each observation aligned by sample' },
    ],
    records: holdingTable,
    series: indexFixture,
    sourceNote:
      'All input is a reproducible fixture. The broad market and reserve curves are independent illustrative series, not measurements of a model portfolio.',
  },
  watch: { ...clock, label: 'MARKET / WATCH', watch: quotes, records: quoteTable, series: indexFixture },
  alerts: {
    ...clock,
    label: 'AXIS / ALERTS',
    candles: candleFixture,
    ticket: swap,
    records: table(
      'Price alert register',
      [['Threshold · USD', 'number'], ['Condition'], ['State']],
      [
        [41.5, 'Above', 'Watching'],
        [40, 'Below', 'Paused'],
        [41, 'Above', 'Triggered'],
      ],
    ),
    notices: [
      {
        label: 'Inspect fired condition',
        detail: 'Fixture sample S07 exceeded the 41 USD threshold. No notification was sent.',
      },
    ],
  },
  research: {
    ...clock,
    label: 'MARKET / RESEARCH',
    candles: candleFixture,
    series: {
      label: 'AXIS observations and moving averages',
      series: averageSeries,
      data: movingAverages,
      unitLabel: 'USD',
      inspect: true,
    },
    book: { ...book, view: 'chart' as const },
    records: tapeTable,
    ticket: rate,
    sourceNote:
      'Local demonstration, twelve fixed prices. Averages use three and six observations. No signal or connected account.',
  },
};
const steps = [
  { label: 'Read', state: 'complete' as const },
  { label: 'Inspect', state: 'current' as const },
  { label: 'Review', state: 'pending' as const },
];
const feature = (label: string, detail: string) => ({ label, detail });
export const landingExamples = {
  ascii: {
    overline: 'FIELD SYSTEM / 01',
    headline: 'Measured in cells.',
    action: { label: 'Browse the terminals', href: '/instruments/' },
    features: [
      feature('Cell geometry', 'Columns follow the mono cell, not the viewport.'),
      feature('One surface', 'Data stays readable with or without motion.'),
      feature('Explicit states', 'Every figure can be checked as text.'),
    ],
  },
  product: {
    overline: 'INSTRUMENT WORKSPACE',
    headline: 'The full market view, on one ruled grid.',
    action: { label: 'Open the execution study', href: '/blocks/instrument-terminal-cex/' },
    secondary: { label: 'Inspect chart recipes', href: '/instruments/charts/' },
    candles,
    metrics: [
      { label: 'Candle samples', value: candles.length },
      { label: 'Price sides', value: 2 },
      { label: 'Runtime chart libraries', value: 0 },
    ],
    features: [
      feature('Read the range', 'Scan actual observed prices and volume.'),
      feature('Check the book', 'Inspect bid and ask liquidity at the same price scale.'),
      feature('Review locally', 'Estimate a draft without a network or account.'),
    ],
    steps,
  },
  settlement: {
    overline: 'SETTLEMENT WORKBENCH',
    headline: 'See where flows balance.',
    action: { label: 'Open the settlement ledger', href: '/blocks/instrument-payout-balance/' },
    flow,
    features: [
      feature('Receive', 'Group cash routes by source.'),
      feature('Hold', 'Compare available, reserved and treasury allocations.'),
      feature('Reconcile', 'Use exact ledger rows, not the illustration alone.'),
    ],
    steps,
  },
  library: {
    overline: 'ASTRO / CSS / SVG',
    headline: 'Native primitives for dense data.',
    action: { label: 'Browse chart recipes', href: '/instruments/charts/' },
    secondary: { label: 'Component directory', href: '/components/browse/' },
    metrics: [
      { label: 'Chart and ticket primitives in this study', value: 5 },
      { label: 'Dashboard compositions', value: 15 },
      { label: 'Landing compositions', value: 4 },
    ],
    features: [
      feature('Chart', 'Scale, style and verify each sample.'),
      feature('Register', 'Filter and read real semantic tables.'),
      feature('Compose', 'Combine existing primitives into a complete screen.'),
    ],
  },
};
