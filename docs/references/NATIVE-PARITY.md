# Native implementation status

References remain as attribution and inventory input, not as a substitute for a quesTUI implementation. For a distinct pattern or variant, verify its named behavior, installable/copyable source, preview, and individual captured screenshot before recording completion.

This is a baseline from the 2026-12-07 catalog and its published crosswalks, not a claim of universal functional parity.

| Collection | Verified change in this pass | Known remaining work |
| --- | --- | --- |
| [WebTUI](/catalog/webtui/) | 7 previous exclusions now have working native equivalents. | All seven audited plugin IDs and all 20 core mappings have previews, source and screenshots; no upstream font or stylesheet is distributed. |
| [TermCN](/catalog/termcn/) | All 172 pinned examples have distinct native preview, install and screenshot resources. One interactive terminal example is a local browser fixture, not a PTY. | All 179 registry mappings include source and screenshot. |
| [Elements](/catalog/elements/) | 349 of 360 upstream registry IDs map to 367 native recipes across the full collection. Identity imagery is original semantic artwork, not official logos. | Eleven symbol recipes remain outside this release; provider integration and general PDF support are not asserted. |
| [Chart Gallery](/catalog/chart-gallery/) | 331 independently runnable variants across Bump, Slope, Lollipop, Waffle, Network, Marimekko, Stream, Diverging Bars, Ridgeline, ECDF, Histogram, Density, Hexbin, Area, Bar, Line, Route Map, Bubble Map, Vector Field, Globe, Beeswarm, Gantt, Dumbbell, Waterfall, Scatter, Uncertainty, Candlestick, Ring, Treemap, Radar, Sunburst, Violin, Box Plot, Heatmap, Sparkline, Pie, Gauge, Funnel, Composed, Live Line, Radial, Tree, Sankey, Tooltip, and Choropleth, including loading states. | All 331 pinned example IDs have an independent implementation, install, preview, and screenshot. This does not imply parity across other collections. |
| [9ui and UIAble studies](/reference-patterns/) | 596 of 608 studies publish exact-copy resources. | Eleven screenshot holds remain; the rounded button is unsupported by the square geometry contract. |
| [ReUI and Hamur](/reference-variants/) | Restored individual copy/install records for 24 existing native previews. | No missing install records in the published inventory after this repair. A populated record is not a proof of behavior parity; verify through the running preview. |

## ReUI and Hamur variants restored to the install registry

| Source | Family | quesTUI preview ID |
| --- | --- | --- |
| reui | gantt | reui-gantt-1 |
| reui | gantt | reui-gantt-2 |
| reui | gantt | reui-gantt-3 |
| reui | icon-tile | reui-icon-tile-1 |
| reui | icon-tile | reui-icon-tile-2 |
| reui | icon-tile | reui-icon-tile-3 |
| reui | number-field | reui-number-field-7 |
| reui | number-field | reui-number-field-8 |
| hamur | grid-list | hamur-grid-list-1 |
| hamur | grid-list | hamur-grid-list-2 |
| hamur | grid-list | hamur-grid-list-3 |
| hamur | color-swatch-picker | hamur-color-swatch-picker-2 |
| hamur | color-swatch-picker | hamur-color-swatch-picker-3 |
| hamur | date-time-field | hamur-date-time-field-1 |
| hamur | date-time-field | hamur-date-time-field-2 |
| hamur | date-time-field | hamur-date-time-field-3 |
| hamur | meter-group | hamur-meter-group-1 |
| hamur | meter-group | hamur-meter-group-2 |
| hamur | meter-group | hamur-meter-group-3 |
| hamur | rating-display | hamur-rating-display-2 |
| hamur | rating-display | hamur-rating-display-3 |
| hamur | time-field | hamur-time-field-1 |
| hamur | time-field | hamur-time-field-2 |
| hamur | time-field | hamur-time-field-3 |

## Inventory sources

- [WebTUI coverage](/webtui-coverage.json), [TermCN registry and examples](/termcn/coverage.json), [Elements coverage](/elements-coverage.json), [Chart Gallery coverage](/chart-gallery-coverage.json), and [ReUI/Hamur variant inventory](/reference-variants.json).
- The [main catalog index](/ui-catalog.json) lists existing assets, not the universe of upstream IDs. Do not read a complete index row as proof that an external reference has been implemented.

[Textual visual coverage](TEXTUAL-VISUAL-PARITY.md) lists the source app and widget-document render inventories separately.
