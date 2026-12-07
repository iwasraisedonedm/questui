# Native implementation status

References remain as attribution and inventory input, not as a substitute for a quesTUI implementation. For a distinct pattern or variant, verify its named behavior, installable/copyable source, preview, and individual captured screenshot before recording completion.

This is a baseline from the 2026-12-07 catalog and its published crosswalks, not a claim of universal functional parity.

| Collection | Verified change in this pass | Known remaining work |
| --- | --- | --- |
| [WebTUI](/catalog/webtui/) | 7 previous exclusions now have working native equivalents. | All seven audited plugin IDs and all 20 core mappings have previews, source and screenshots; no upstream font or stylesheet is distributed. |
| [TermCN](/catalog/termcn/) | 13 previous guidance-only IDs now have independent source and previews. | 42 registry mappings still lacked an individual screenshot at baseline after excluding these 13; many are upstream themes currently mapped to a shared theme. 42 of 172 example IDs still lack both exact install source and an individual screenshot. The 13 named gradient studies now have both. These counts concern different layers and may overlap. |
| [Elements](/catalog/elements/) | 10 more upstream IDs have independent native recipes. | 269 of 360 registry IDs have no mapped recipe. The 91 mapped IDs point to 50 recipes, so shared mappings also need exact behavior review before calling the registry complete. |
| [Chart Gallery](/catalog/chart-gallery/) | 116 independently runnable variants across Bump, Slope, Lollipop, Waffle, Network, Marimekko, Stream, Diverging Bars, Ridgeline, ECDF, Histogram, Density, Hexbin, Area, Bar, and Line, including loading states. | 215 of 331 example IDs still lack independent implementations. Chart type coverage is tracked separately. |
| [9ui and UIAble studies](/reference-patterns/) | 6 of 608 studies publish an exact-copy resource. | 602 studies need entry-specific packaging and a behavior check. A working native preview or primitive mapping is not by itself an exact install. Start with the bar-chart and H1 typography compositions. |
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
