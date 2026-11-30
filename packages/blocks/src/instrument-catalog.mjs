const desks = [
  [
    'portfolio-book',
    'overview',
    'Portfolio balance desk',
    'Lead with the position summary; inspect period performance and the holding register on the same workspace.',
  ],
  [
    'portfolio-allocation',
    'allocation',
    'Concentration desk',
    'Lead with proportional allocation and exact holdings rather than the total.',
  ],
  [
    'portfolio-tiers',
    'accounts',
    'Multi-account exposure desk',
    'Sort exposure by account and cross-check the distribution of the whole book.',
  ],
  [
    'discover-board',
    'discovery',
    'Market discovery desk',
    'Scan a compact shelf, directional map and searchable market register.',
  ],
  [
    'discover-screener',
    'screener',
    'Instrument screener',
    'Filter and sort an instrument register without hiding its original rows or metrics.',
  ],
  [
    'terminal-cex',
    'terminal',
    'Market execution study',
    'Inspect candles, volume, cumulative depth, an order estimate and open positions in one terminal.',
  ],
  [
    'gpu-pods',
    'compute',
    'Compute capacity desk',
    'Compare zone, memory, cost and availability in a searchable compute table.',
  ],
  [
    'wallet-home',
    'wallet',
    'Wallet position desk',
    'See allocation and sample movement, then review a local conversion draft.',
  ],
  [
    'business-balances',
    'balances',
    'Business cash desk',
    'Follow scheduled inflows and outflows across a cash routing diagram and currency register.',
  ],
  [
    'payout-balance',
    'payouts',
    'Settlement ledger desk',
    'Find payment, refund and payout rows and reconcile available and reserved amounts.',
  ],
  [
    'money-account',
    'money',
    'Currency account desk',
    'Inspect balances and activity, then estimate a conversion with an explicit reference rate.',
  ],
  [
    'wealth-invest',
    'benchmarks',
    'Portfolio benchmark desk',
    'Read indexed comparisons alongside holdings and inspect the supplied source notes.',
  ],
  [
    'market-watchlist',
    'watch',
    'Market watch desk',
    'Inspect aligned performance paths and exact quote changes from the same observation window.',
  ],
  [
    'asset-alerts',
    'alerts',
    'Price alert desk',
    'Read the current sample, alert status and local conversion controls without connecting to a venue.',
  ],
  [
    'tradeboard',
    'research',
    'Market research terminal',
    'Combine observed candles, supply depth, moving averages and a research journal without a live feed.',
  ],
];

const landings = [
  [
    'ascii-scroll-morph',
    'ascii',
    'ASCII signal landing',
    'An editorial landing with an inline cell-rendered illustration, replacing cursor-dependent visuals with a static plate.',
  ],
  [
    'tradeboard-landing',
    'product',
    'Instrument product landing',
    'Lead with a real fixture chart, a restrained metric row, a feature grid and a compact three-stage rail.',
  ],
  [
    'stablecoin-landing',
    'settlement',
    'Settlement product landing',
    'Explain the custody and routing model using a proportional flow chart and concise disclosures.',
  ],
  [
    'simple-landing',
    'library',
    'Data library landing',
    'Show a compact reference index, capability totals and an explicit start path.',
  ],
];

export const instrumentBlocks = [
  ...desks.map((item) => ({ item, kind: 'InstrumentDesk' })),
  ...landings.map((item) => ({ item, kind: 'InstrumentLanding' })),
].map(({ item: [reference, layout, title, description], kind }) => ({
  reference,
  slug: 'instrument-' + (reference === 'market-watchlist' ? 'watch-desk' : reference),
  category: kind === 'InstrumentDesk' ? 'Instrument dashboards' : 'Instrument landings',
  kind,
  layout,
  title,
  description,
  input:
    kind === 'InstrumentDesk'
      ? 'Caller-owned quotes, snapshots, records and amounts; no venue or network integration'
      : 'Caller-owned copy, routes, figures, metrics and steps',
}));
