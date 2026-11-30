# ssych reference coverage

The [Instrument library](/instruments/) adapts the public ssych catalog as Astro, native HTML, Tailwind v4, and inline SVG. The canonical Tokyo Night palettes and 6 / 1.5 / 1 frame hierarchy remain authoritative. Controls work on caller-owned inputs or offline fixtures only.

## Evidence and license boundary

- The public [GitHub registry](https://github.com/savvasicevs/ssych-ui/blob/1e7347f5c28521f70e0b1710948c40aa9867c5a7/r/registry.json) and [website registry](https://ssych.com/r/registry.json) agree on all 116 open component IDs at this audit. The website index additionally lists 19 compositions (18 paid and one separately labeled free), including four distinct landings.
- Reviewed the [documentation index](https://ssych.com/llms.txt), [full plain-text catalog](https://ssych.com/llms-full.txt), per-item docs, [installation guide](https://ssych.com/library/installation), public composition screenshots and [rulebook outline](https://ssych.com/library/rulebook). The email-gated full PDF was not requested. The [Framer listing](https://ssych.com/library/tradeboard-framer) is an alternate format for the product landing reference, not a separate registry item.
- [Published license](https://ssych.com/library/license): paid source cannot be redistributed as a registry or library. This adaptation uses our own Astro code, copy, sample data and visual composition; it does not import vendor source, screenshots, assets, brands, paid material or a React/chart runtime. It covers the observable job of each item rather than promising pixel, runtime, API or financial feature parity.

## Design choices

- Use a common grid and one workspace hierarchy; label units and sample time once where possible. Numeric columns are tabular; direction has a sign, number or textual label as well as semantic color.
- Use square semantic borders, dismissible native dialogs, keyboard-operated controls and an exact table for plotted data. Chart inspection is an opt-in enhancement with no-script values. Static, clearly named alternatives replace pointer-only trails, vendor hardware and material effects.
- No market feeds, custody, payment submission, automation engine, signatures, account writes or actual trades. Reference rates, fiscal data and outcomes are synthetic; calculations are illustrative.

## Component coverage

| Reference | Astro specimen | Adaptation or limit |
|---|---|---|
| [Accordion](https://ssych.com/library/accordion) | [Live example](/instruments/visuals/#accordion) | Dedicated native specimen composed from canonical primitives. |
| [Account Dropdown](https://ssych.com/library/account-dropdown) | [Live example](/components/#component-account-menu) | Canonical account navigation; no connected wallet. |
| [Agent Run Timeline](https://ssych.com/library/agent-run-timeline) | [Live example](/instruments/registers/#agent-run-timeline) | Dedicated native specimen composed from canonical primitives. |
| [Alert Stack](https://ssych.com/library/alert-stack) | [Live example](/instruments/registers/#alert-stack) | Dedicated native specimen composed from canonical primitives. |
| [Allocation Treemap](https://ssych.com/library/allocation-treemap) | [Live example](/instruments/charts/#allocation-treemap) | Dedicated native specimen composed from canonical primitives. |
| [Currency Amount](https://ssych.com/library/amount) | [Live example](/instruments/controls/#amount) | Dedicated native specimen composed from canonical primitives. |
| [Amount Slider](https://ssych.com/library/amount-slider) | [Live example](/instruments/controls/#amount-slider) | Native range and wired percent presets; no balance connection. |
| [Analyst Radar](https://ssych.com/library/analyst-radar) | [Live example](/instruments/charts/#analyst-radar) | Two charts share a single scale rather than overlaying data. |
| [Approval Quorum](https://ssych.com/library/approval-quorum) | [Live example](/instruments/controls/#approval-quorum) | Checks are local readiness simulation, not signatures. |
| [ASCII Badge](https://ssych.com/effects/ascii-badge) | [Live example](/instruments/visuals/#ascii-badge) | Semantic square badge and restrained token texture; material/glow effects intentionally not copied. |
| [ASCII Turntable](https://ssych.com/library/ascii-turntable) | [Live example](/instruments/visuals/#ascii-turntable) | Keyboard-selectable perspectives in place of pointer-only motion. |
| [Assets Balance Card](https://ssych.com/library/assets-balance-card) | [Live example](/instruments/registers/#assets-balance-card) | Dedicated native specimen composed from canonical primitives. |
| [Automation Builder](https://ssych.com/library/automation-builder) | [Live example](/instruments/controls/#automation-builder) | Single editable fixture predicate; no execution engine. |
| [Avatar Stack](https://ssych.com/library/avatar-stack) | [Live example](/instruments/visuals/#avatar-stack) | Separate labeled reviewer marks instead of overlap. |
| [Balance Chart](https://ssych.com/library/balance-chart) | [Live example](/instruments/charts/#balance-chart) | Dedicated native specimen composed from canonical primitives. |
| [Balance Header](https://ssych.com/library/balance-header) | [Live example](/instruments/registers/#balance-header) | Dedicated native specimen composed from canonical primitives. |
| [Bento Gallery](https://ssych.com/library/bento-gallery) | [Live example](/instruments/visuals/#bento-gallery) | Asymmetric terminal grid; no drag or vendor imagery. |
| [Browser Window](https://ssych.com/library/browser-window) | [Live example](/instruments/visuals/#browser-window) | Use TUI window/subject without vendor browser chrome. |
| [Candlestick Chart](https://ssych.com/library/candlestick) | [Live example](/instruments/charts/#candlestick) | Dedicated native specimen composed from canonical primitives. |
| [Card Grid](https://ssych.com/library/card-grid) | [Live example](/instruments/visuals/#card-grid) | Dedicated native specimen composed from canonical primitives. |
| [Card List](https://ssych.com/library/card-list) | [Live example](/instruments/visuals/#card-list) | Dedicated native specimen composed from canonical primitives. |
| [Card Stack](https://ssych.com/library/card-stack) | [Live example](/instruments/visuals/#card-stack) | Three keyboard-selectable panes, not gestures or stacked occlusion. |
| [Comb Rows](https://ssych.com/library/comb-rows) | [Live example](/instruments/charts/#comb-rows) | Dedicated native specimen composed from canonical primitives. |
| [Cross Chain Swap](https://ssych.com/library/cross-chain-swap) | [Live example](/instruments/controls/#cross-chain-swap) | Local route and conversion study only; no real bridge or custody. |
| [Crypto/Fiat](https://ssych.com/library/crypto-fiat) | [Live example](/instruments/controls/#crypto-fiat) | Reverse the supplied pair locally; no feed or symbol picker. |
| [Cutout Card](https://ssych.com/library/cutout-card) | [Live example](/instruments/visuals/#cutout-card) | Dedicated native specimen composed from canonical primitives. |
| [Date Range Picker](https://ssych.com/library/date-range-picker) | [Live example](/instruments/controls/#date-range-picker) | Dedicated native specimen composed from canonical primitives. |
| [Depth Chart](https://ssych.com/library/depth-chart) | [Live example](/instruments/charts/#depth-chart) | Dedicated native specimen composed from canonical primitives. |
| [Dialog Stack](https://ssych.com/library/dialog-stack) | [Live example](/components/#component-staged-form) | Sequential native steps replace layered modal stacks. |
| [Donut Chart](https://ssych.com/library/donut-chart) | [Live example](/instruments/charts/#donut-chart) | Dedicated native specimen composed from canonical primitives. |
| [Dotted Area Chart](https://ssych.com/library/dotted-area-chart) | [Live example](/instruments/charts/#dotted-area-chart) | Dedicated native specimen composed from canonical primitives. |
| [Empty State](https://ssych.com/library/empty-state) | [Live example](/instruments/registers/#empty-state) | Dedicated native specimen composed from canonical primitives. |
| [Equity & Drawdown](https://ssych.com/library/equity-drawdown) | [Live example](/instruments/charts/#equity-drawdown) | Dedicated native specimen composed from canonical primitives. |
| [Market Event Feed](https://ssych.com/library/event-feed) | [Live example](/instruments/registers/#event-feed) | Dedicated native specimen composed from canonical primitives. |
| [Execution Controls](https://ssych.com/library/execution-controls) | [Live example](/instruments/controls/#execution-controls) | Use an explicit, cancellable review instead of a timed hold. |
| [File Tree](https://ssych.com/library/file-tree) | [Live example](/components/#component-file-explorer) | Canonical explorer supports file structure and inspection. |
| [Fills Blotter](https://ssych.com/library/fills-blotter) | [Live example](/instruments/registers/#fills-blotter) | Dedicated native specimen composed from canonical primitives. |
| [Net Flow Bars](https://ssych.com/library/flow-bars) | [Live example](/instruments/charts/#flow-bars) | Dedicated native specimen composed from canonical primitives. |
| [Gantt Chart](https://ssych.com/library/gantt-mini) | [Live example](/instruments/charts/#gantt-mini) | Dedicated native specimen composed from canonical primitives. |
| [Glass Badge](https://ssych.com/effects/glass-badge) | [Live example](/instruments/visuals/#glass-badge) | Semantic square badge and restrained token texture; material/glow effects intentionally not copied. |
| [Gold Badge](https://ssych.com/effects/gold-badge) | [Live example](/instruments/visuals/#gold-badge) | Semantic square badge and restrained token texture; material/glow effects intentionally not copied. |
| [Graph Comparison](https://ssych.com/library/graph-comparison) | [Live example](/instruments/charts/#graph-comparison) | Dedicated native specimen composed from canonical primitives. |
| [Health Gauge](https://ssych.com/library/health-gauge) | [Live example](/instruments/charts/#health-gauge) | Shared semicircular gauge; values and bounds remain visible. |
| [Heat Calendar](https://ssych.com/library/heat-calendar) | [Live example](/instruments/charts/#heat-calendar) | Daily grid grouped into weeks; exact data remains readable. |
| [Historical EPS](https://ssych.com/library/historical-eps) | [Live example](/instruments/charts/#historical-eps) | Dedicated native specimen composed from canonical primitives. |
| [Holdings Table](https://ssych.com/library/holdings-table) | [Live example](/instruments/registers/#holdings-table) | Dedicated native specimen composed from canonical primitives. |
| [Holographic Badge](https://ssych.com/effects/holo-badge) | [Live example](/instruments/visuals/#holo-badge) | Semantic square badge and restrained token texture; material/glow effects intentionally not copied. |
| [Notification Inbox](https://ssych.com/library/inbox) | [Live example](/instruments/registers/#inbox) | Dedicated native specimen composed from canonical primitives. |
| [Index Card](https://ssych.com/library/index-card) | [Live example](/instruments/charts/#index-card) | Three selectable fixture indices, not live market index data. |
| [Info Card](https://ssych.com/library/info-card) | [Live example](/instruments/visuals/#info-card) | Dedicated native specimen composed from canonical primitives. |
| [Inline Slider](https://ssych.com/library/inline-slider) | [Live example](/instruments/controls/#inline-slider) | Dedicated native specimen composed from canonical primitives. |
| [Kanban Board](https://ssych.com/library/kanban-board) | [Live example](/components/#component-kanban-board) | Canonical board. Local move controls belong to the host; available links remain native. |
| [KPI Card Row](https://ssych.com/library/kpi-card-row) | [Live example](/instruments/charts/#kpi-card-row) | Dedicated native specimen composed from canonical primitives. |
| [Leverage Ticket](https://ssych.com/library/leverage-ticket) | [Live example](/instruments/controls/#leverage-ticket) | Notional and initial margin only; no liquidation estimate. |
| [Lightning Badge](https://ssych.com/effects/lightning-badge) | [Live example](/instruments/visuals/#lightning-badge) | Semantic square badge and restrained token texture; material/glow effects intentionally not copied. |
| [MacBook Frame](https://ssych.com/library/macbook-frame) | [Live example](/instruments/visuals/#macbook-frame) | Use the same square preview without vendor hardware artwork. |
| [macOS Dock](https://ssych.com/library/macos-dock) | [Live example](/instruments/visuals/#macos-dock) | Compact linked navigation, no platform assets or magnification. |
| [Market Heatmap](https://ssych.com/library/market-heatmap) | [Live example](/instruments/charts/#market-heatmap) | Area shows weight and signed changes are printed in the legend. |
| [Market Shelf](https://ssych.com/library/market-shelf) | [Live example](/instruments/registers/#market-shelf) | Dedicated native specimen composed from canonical primitives. |
| [Market Snapshot](https://ssych.com/library/market-snapshot) | [Live example](/instruments/registers/#market-snapshot) | Dedicated native specimen composed from canonical primitives. |
| [Market Watchlist](https://ssych.com/library/market-watchlist) | [Live example](/instruments/registers/#market-watchlist) | Dedicated native specimen composed from canonical primitives. |
| [Matrix Ticker Board](https://ssych.com/library/matrix-ticker-board) | [Live example](/instruments/registers/#matrix-ticker-board) | Static tabular digits and explicit signed movement; no canvas animation. |
| [Metal Badge](https://ssych.com/effects/metal-badge) | [Live example](/instruments/visuals/#metal-badge) | Semantic square badge and restrained token texture; material/glow effects intentionally not copied. |
| [Modal](https://ssych.com/library/modal) | [Live example](/components/#component-dialog) | Native dialog including cancellable alert mode. |
| [Model Comparison](https://ssych.com/library/model-comparison) | [Live example](/instruments/registers/#model-comparison) | Dedicated native specimen composed from canonical primitives. |
| [Morph Disclosure](https://ssych.com/library/morph-disclosure) | [Live example](/instruments/controls/#morph-disclosure) | Dedicated native specimen composed from canonical primitives. |
| [Mouse-Trail CTA](https://ssych.com/library/mouse-trail-cta) | [Live example](/instruments/visuals/#mouse-trail-cta) | Semantic focus/hover replaces pointer-following particles. |
| [Neon Badge](https://ssych.com/effects/neon-badge) | [Live example](/instruments/visuals/#neon-badge) | Semantic square badge and restrained token texture; material/glow effects intentionally not copied. |
| [New Items Pill](https://ssych.com/library/new-items-pill) | [Live example](/instruments/registers/#new-items-pill) | A disclosure preserves the old rows and reveals recorded arrivals; no live updates. |
| [News Card](https://ssych.com/library/news-card) | [Live example](/instruments/registers/#news-card) | Dedicated native specimen composed from canonical primitives. |
| [Onboarding Checklist](https://ssych.com/library/onboarding-checklist) | [Live example](/instruments/controls/#onboarding-checklist) | Dedicated native specimen composed from canonical primitives. |
| [Order Book](https://ssych.com/library/order-book) | [Live example](/instruments/charts/#order-book) | Dedicated native specimen composed from canonical primitives. |
| [Order Ticket](https://ssych.com/library/order-ticket) | [Live example](/instruments/controls/#order-ticket) | Dedicated native specimen composed from canonical primitives. |
| [Payment Card](https://ssych.com/library/payment-card) | [Live example](/instruments/controls/#payment-card) | Masked fixture record, without an editable payment method. |
| [Performance Chart](https://ssych.com/library/performance-chart) | [Live example](/instruments/charts/#performance-chart) | Shared-scale traces with an explicit latest gap; no color-only fill. |
| [Positions Table](https://ssych.com/library/positions-table) | [Live example](/instruments/registers/#positions-table) | Dedicated native specimen composed from canonical primitives. |
| [Preferences Card](https://ssych.com/library/preferences-card) | [Live example](/instruments/controls/#preferences-card) | Dedicated native specimen composed from canonical primitives. |
| [Price Scrubber](https://ssych.com/library/price-scrubber) | [Live example](/instruments/charts/#price-scrubber) | Dedicated native specimen composed from canonical primitives. |
| [Price Target Fan](https://ssych.com/library/price-target-fan) | [Live example](/instruments/charts/#price-target-fan) | Caller-supplied scenarios, not projections or advice. |
| [Project Card](https://ssych.com/library/project-card) | [Live example](/instruments/visuals/#project-card) | Dedicated native specimen composed from canonical primitives. |
| [Project Index](https://ssych.com/library/project-index) | [Live example](/instruments/visuals/#project-index) | Dedicated native specimen composed from canonical primitives. |
| [Quick Ticket](https://ssych.com/library/quick-ticket) | [Live example](/instruments/charts/#quick-ticket) | Dedicated native specimen composed from canonical primitives. |
| [Radial Gauge](https://ssych.com/library/radial-gauge) | [Live example](/instruments/charts/#radial-gauge) | Semicircular dial plus an explicit threshold meter. |
| [Range Navigator](https://ssych.com/library/range-navigator) | [Live example](/instruments/charts/#range-navigator) | Keyboard-selectable discrete sample windows replace dragging a minimap. |
| [Ratings Radar](https://ssych.com/library/ratings-radar) | [Live example](/instruments/charts/#ratings-radar) | Dedicated native specimen composed from canonical primitives. |
| [Release Feed](https://ssych.com/library/release-feed) | [Live example](/instruments/registers/#release-feed) | Dedicated native specimen composed from canonical primitives. |
| [API Request Log](https://ssych.com/library/request-log) | [Live example](/instruments/registers/#request-log) | Dedicated native specimen composed from canonical primitives. |
| [Returns Calendar](https://ssych.com/library/returns-calendar) | [Live example](/instruments/charts/#returns-calendar) | Dedicated native specimen composed from canonical primitives. |
| [Sankey Diagram](https://ssych.com/library/sankey-flow) | [Live example](/instruments/charts/#sankey-flow) | Dedicated native specimen composed from canonical primitives. |
| [Scatter Plot](https://ssych.com/library/scatter-plot) | [Live example](/instruments/charts/#scatter-plot) | Dedicated native specimen composed from canonical primitives. |
| [Screen Shuffle](https://ssych.com/library/screen-shuffle) | [Live example](/instruments/visuals/#screen-shuffle) | Discrete native panes; no simulated 3D transitions. |
| [Sectors Donut](https://ssych.com/library/sectors-donut) | [Live example](/instruments/charts/#sectors-donut) | Dedicated native specimen composed from canonical primitives. |
| [Segmented Control](https://ssych.com/library/segmented-control) | [Live example](/instruments/controls/#segmented-control) | Dedicated native specimen composed from canonical primitives. |
| [Series Spotlight](https://ssych.com/library/series-spotlight) | [Live example](/instruments/charts/#series-spotlight) | Patterned common-scale lines plus keyboard-selectable detail panels instead of hover-only isolation. |
| [Setup Stepper](https://ssych.com/library/setup-stepper) | [Live example](/instruments/controls/#setup-stepper) | Dedicated native specimen composed from canonical primitives. |
| [Sidebar](https://ssych.com/library/sidebar) | [Live example](/components/#component-sidebar) | Canonical routed sidebar with sections. |
| [Mini Price Chart](https://ssych.com/library/simple-chart) | [Live example](/instruments/charts/#simple-chart) | Dedicated native specimen composed from canonical primitives. |
| [SMA Chart](https://ssych.com/library/sma-chart) | [Live example](/instruments/charts/#sma-chart) | Dedicated native specimen composed from canonical primitives. |
| [Stacked Bar Chart](https://ssych.com/library/stacked-bars) | [Live example](/instruments/charts/#stacked-bars) | Dedicated native specimen composed from canonical primitives. |
| [Stat Tile](https://ssych.com/library/stat-tile) | [Live example](/instruments/charts/#stat-tile) | Dedicated native specimen composed from canonical primitives. |
| [Stone Badge](https://ssych.com/effects/stone-badge) | [Live example](/instruments/visuals/#stone-badge) | Semantic square badge and restrained token texture; material/glow effects intentionally not copied. |
| [Swap Confirm](https://ssych.com/library/swap-confirm) | [Live example](/instruments/controls/#swap-confirm) | Dedicated native specimen composed from canonical primitives. |
| [Swap Ticket](https://ssych.com/library/swap-ticket) | [Live example](/instruments/controls/#swap-ticket) | Dedicated native specimen composed from canonical primitives. |
| [Order Flow](https://ssych.com/library/tape-flow) | [Live example](/instruments/charts/#tape-flow) | Dedicated native specimen composed from canonical primitives. |
| [Ticker Tape](https://ssych.com/library/ticker-tape) | [Live example](/instruments/registers/#ticker-tape) | Manual native scrolling, never an auto-moving marquee. |
| [Tool Call Card](https://ssych.com/library/tool-call-card) | [Live example](/instruments/registers/#tool-call-card) | Dedicated native specimen composed from canonical primitives. |
| [Top Coins](https://ssych.com/library/top-coins) | [Live example](/instruments/registers/#top-coins) | Dedicated native specimen composed from canonical primitives. |
| [Total Balance](https://ssych.com/library/total-balance) | [Live example](/instruments/charts/#total-balance) | Dedicated native specimen composed from canonical primitives. |
| [Trade Journal Table](https://ssych.com/library/trade-journal-table) | [Live example](/instruments/registers/#trade-journal-table) | Dedicated native specimen composed from canonical primitives. |
| [Trade Tape](https://ssych.com/library/trade-tape) | [Live example](/instruments/registers/#trade-tape) | Dedicated native specimen composed from canonical primitives. |
| [Uptime Bars](https://ssych.com/library/uptime-bars) | [Live example](/instruments/charts/#uptime-bars) | Dedicated native specimen composed from canonical primitives. |
| [View Switch](https://ssych.com/library/view-switch) | [Live example](/instruments/controls/#view-switch) | Shows native selection; not a global mode controller. |
| [Key Stats Strip](https://ssych.com/library/vitals-strip) | [Live example](/instruments/registers/#vitals-strip) | Dedicated native specimen composed from canonical primitives. |
| [Volume Profile](https://ssych.com/library/volume-profile) | [Live example](/instruments/charts/#volume-profile) | Largest observed price bucket indicated; no modeled value area. |
| [Wallet Drawer](https://ssych.com/library/wallet-drawer) | [Live example](/instruments/registers/#wallet-drawer) | Recorded holdings and balances, no keys or wallet actions. |
| [Watchlist Stack](https://ssych.com/library/watchlist-stack) | [Live example](/instruments/registers/#watchlist-stack) | Dedicated native specimen composed from canonical primitives. |

## Dashboard and landing coverage

These are original TUI templates based on the public task descriptions. None use licensed template files or reproduce private product logic.

| Reference | Our installable composition |
|---|---|
| [portfolio-book](https://ssych.com/library/portfolio-book) | [Portfolio balance desk](/blocks/instrument-portfolio-book/) |
| [portfolio-allocation](https://ssych.com/library/portfolio-allocation) | [Concentration desk](/blocks/instrument-portfolio-allocation/) |
| [portfolio-tiers](https://ssych.com/library/portfolio-tiers) | [Multi-account exposure desk](/blocks/instrument-portfolio-tiers/) |
| [discover-board](https://ssych.com/library/discover-board) | [Market discovery desk](/blocks/instrument-discover-board/) |
| [discover-screener](https://ssych.com/library/discover-screener) | [Instrument screener](/blocks/instrument-discover-screener/) |
| [terminal-cex](https://ssych.com/library/terminal-cex) | [Market execution study](/blocks/instrument-terminal-cex/) |
| [gpu-pods](https://ssych.com/library/gpu-pods) | [Compute capacity desk](/blocks/instrument-gpu-pods/) |
| [wallet-home](https://ssych.com/library/wallet-home) | [Wallet position desk](/blocks/instrument-wallet-home/) |
| [business-balances](https://ssych.com/library/business-balances) | [Business cash desk](/blocks/instrument-business-balances/) |
| [payout-balance](https://ssych.com/library/payout-balance) | [Settlement ledger desk](/blocks/instrument-payout-balance/) |
| [money-account](https://ssych.com/library/money-account) | [Currency account desk](/blocks/instrument-money-account/) |
| [wealth-invest](https://ssych.com/library/wealth-invest) | [Portfolio benchmark desk](/blocks/instrument-wealth-invest/) |
| [market-watchlist](https://ssych.com/library/market-watchlist) | [Market watch desk](/blocks/instrument-watch-desk/) |
| [asset-alerts](https://ssych.com/library/asset-alerts) | [Price alert desk](/blocks/instrument-asset-alerts/) |
| [tradeboard](https://ssych.com/library/tradeboard) | [Market research terminal](/blocks/instrument-tradeboard/) |
| [ascii-scroll-morph](https://ssych.com/library/ascii-scroll-morph) | [ASCII signal landing](/blocks/instrument-ascii-scroll-morph/) |
| [tradeboard-landing](https://ssych.com/library/tradeboard-landing) | [Instrument product landing](/blocks/instrument-tradeboard-landing/) |
| [stablecoin-landing](https://ssych.com/library/stablecoin-landing) | [Settlement product landing](/blocks/instrument-stablecoin-landing/) |
| [simple-landing](https://ssych.com/library/simple-landing) | [Data library landing](/blocks/instrument-simple-landing/) |
