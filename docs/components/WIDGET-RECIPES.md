# Widget recipes

Open `/widgets/` for rendered, themable recipes. Unlike individual components and general-purpose blocks, a recipe is a finished little panel for one job. There are 109 recipes, including a [52-type diagram atlas](DIAGRAM-ATLAS.md) built around original terminal-native examples. Each preview lists its local registry name, and its registry JSON includes the copyable Astro source and existing primitives needed to build it.

| Batch | Gallery | Examples |
| --- | --- | --- |
| 01 | `/widgets/01/` Operations & observability | Incident Replay, Service Health, SLO Error Budget |
| 02 | `/widgets/02/` AI & agents | Trace Waterfall, Context Ledger, Review Gate |
| 03 | `/widgets/03/` Analytics & data | Box-and-Whisker Comparison, Activity Calendar, Retention Cohorts |
| 04 | `/widgets/04/` Delivery & developer workflows | Test Suite Matrix, HTTP Exchange Inspector, Asset Size Budget |
| 05 | `/widgets/05/` Terminal web & product | ASCII Intro Plate, Product Spec Sheet, Code Quickstart |
| 06 | `/widgets/06/` Diagrams & terminal art | System Cross-Section, Decision Circuit, ASCII Horizon, Wireframe Emblem |
| 07 | `/widgets/07/` Square data views | Milestone Dependency Map, Delivery Lanes, Load Heatmap, Latency Distribution, Scope Change Waterfall |
| 08 | `/widgets/08/` Workflow diagrams | Sequence, state machines, journeys, and other handoffs. |
| 09 | `/widgets/09/` Systems & models | Read deployment, schema, architecture boundaries, and changes. |
| 10 | `/widgets/10/` Comparison charts | Locate, compare, and measure patterns in categorical and numerical data. |
| 11 | `/widgets/11/` Specialist maps | Trace flows, causes, evolution, requirements and project scheduling. |
| 12 | `/widgets/12/` Structure & schedules | Use trees, calendars, ownership and directed systems diagrams. |
| 13 | `/widgets/13/` Spatial & nested views | Show layers, feedback, floor zones, and release slices. |

From a provider checkout with the registry built, preview a local install:

```sh
pnpm tui add widget-service-health-panel --target /path/to/app --registry apps/docs/dist/r --diff
```

Review the plan and repeat with `--apply`. Use the installed `TuiTheme.astro` wrapper and import `src/components/tui/widgets/service-health-panel.astro`. Supply your own typed `data`; the gallery's fixtures are not installed. `title` and `class` are optional overrides. The default palette is Tokyo Night Night; inherited tokens adapt to the other project palettes and to your own CSS. The registry manages copied files with its usual conflict checks. Recipes do not poll, authenticate, or perform operational actions.

## Box-and-whisker comparison

Open `/widgets/03/#box-whisker-comparison` for a distribution comparison on one shared linear axis. Install `widget-box-whisker-comparison`. Pass labeled groups of numeric samples with the same optional unit. Zero is measured; `null` is missing. Non-finite readings are excluded and counted separately. This widget is descriptive: it does not infer statistical significance or collect measurements.

Quartiles use [Hyndman–Fan type 7](https://stat.ethz.ch/R-manual/R-devel/library/stats/html/quantile.html). The whiskers stop at the lowest and highest observations inside the inclusive 1.5 × IQR fences. Observations outside those fences get hollow marks, following the [NIST fenced box plot](https://www.itl.nist.gov/div898/handbook/eda/section3/boxplot.htm). At small sample sizes an interpolated quartile can extend beyond an observed whisker cap. Constant groups display a median tick; unmeasured groups are labeled instead of plotted. Open **Exact distribution statistics** for the computed values, sample counts and repeated outlier counts. The widget adds no client JavaScript or runtime dependencies.

## Activity calendar

Open `/widgets/03/#activity-calendar` for a full UTC calendar year arranged in Monday-first weeks. Install `widget-activity-calendar` through the local registry. Pass a year, an optional unit label (such as Deploys or Backups), and at most one nonnegative integer count per ISO date (`YYYY-MM-DD`). Aggregate events into UTC days before passing them. Use `null` or leave a day absent when nothing was measured; use `0` only when a measurement confirms zero. The legend has fixed bands at 1–2, 3–5, and 6+ so years shared across views remain comparable.

The graphic uses different shapes or fill heights, not color alone. On narrow screens only the calendar scrolls horizontally. Open **Exact daily counts** for a native table, including every day of a leap year. The recipe displays recorded data only and does not poll or make network requests.

## Incident replay

Open `/widgets/01/#incident-replay` to see deploys, alerts, P95 latency, and error rate on an aligned UTC axis. Install `widget-incident-replay` with the local registry. Supply a positive-length window, event timestamps and metric timestamps as Unix epoch milliseconds, latency in milliseconds, and error rate in percentage points (0–100). Keep one sample per timestamp. Use `null` for an unavailable metric; a measured zero remains visible at the baseline. The exact data tables open without JavaScript.

The supplied window is fixed; records outside it are omitted and counted. P95 latency and error rate use independent zero-based vertical scales. Samples are not interpolated. This is a static snapshot, not a live telemetry collector or a claim about what caused an incident.

## Trace waterfall

Open `/widgets/02/#trace-waterfall` to compare overlapping operations and see where recorded retries spent time. Install `widget-trace-waterfall` the same way as the example above. Pass one trace's spans with unique IDs, names, start offsets and durations in milliseconds, optional parent IDs, and optional `ok`, `error`, or `unset` status. Use `null` for an unrecorded time; a measured zero duration is drawn as a single tick. Normalize absolute timestamps and validate third-party payloads before passing props. This is a read-only display, not a collector or OTLP parser.

The axis begins at zero and ends at the latest complete interval; durations are not summed. The layout preserves partial records and names missing or cyclic parent references without inventing timing. A labeled, keyboard-scrollable table carries exact values without relying on color or JavaScript. Keep credentials and private attribute values out of operation names and other rendered fields.

The standalone TypeScript model is covered by `pnpm check:ts7` (strict TypeScript 7). `pnpm check` also runs Astro's template-aware checker with the compatible compiler. The widget adds no browser script or runtime dependency.

## Design direction

Use the [canonical reference benchmark](../references/TUI-DESIGN-BENCHMARK.md) for WebTUI's mono rhythm, Tuimorphic's square controls, TermCN's task-and-source organization, and Textfox's border-led chrome. [Sacred Computer's SRCL gallery](https://www.sacred.computer/) is a reference for severe geometry and selective typographic contrast. Preserve the provider's semantic palette and 6/1.5/1 frame roles (6px total double workspace, 1.5px single region, 1px single widget) and the start/end frame-title rhythm; widget names stay inside uninterrupted 1px frames, and keep ASCII decorative where the same information is already in HTML. No third-party assets, styles, renderers, or libraries are included.
