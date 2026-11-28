# Widget recipes

Open `/widgets/` for rendered, themable recipes. Unlike individual components and general-purpose blocks, a recipe is a finished little panel for one job. There are 105 recipes, including a [52-type diagram atlas](DIAGRAM-ATLAS.md) built around original terminal-native examples. Each preview lists its local registry name, and its registry JSON includes the copyable Astro source and existing primitives needed to build it.

| Batch | Gallery | Examples |
| --- | --- | --- |
| 01 | `/widgets/01/` Operations & observability | Service Health, Regional Uptime, SLO Error Budget |
| 02 | `/widgets/02/` AI & agents | Context Ledger, Review Gate, Token Spend |
| 03 | `/widgets/03/` Analytics & data | Conversion Funnel, Retention Cohorts, Forecast Range |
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

## Design direction

Use the [canonical reference benchmark](../references/TUI-DESIGN-BENCHMARK.md) for WebTUI's mono rhythm, Tuimorphic's square controls, TermCN's task-and-source organization, and Textfox's border-led chrome. [Sacred Computer's SRCL gallery](https://www.sacred.computer/) is a reference for severe geometry and selective typographic contrast. Preserve the provider's semantic palette and 6/1.5/1 frame roles (6px total double workspace, 1.5px single region, 1px single widget) and the start/end frame-title rhythm; widget names stay inside uninterrupted 1px frames, and keep ASCII decorative where the same information is already in HTML. No third-party assets, styles, renderers, or libraries are included.
