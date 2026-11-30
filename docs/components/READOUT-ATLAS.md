# Readout atlas

The [block collection](/blocks/readout-atlas/) adds **150 installable arrangements**: 60 analytics, 60 operations, and 30 publishing. There are 30 subject families with five layouts each. This is not a port of 150 upstream source files. A few native Astro compositions share the actual implementation; registry variants provide reusable arrangements with decorative chrome, not demo data.

## References and what changed

[Tremor Blocks](https://blocks.tremor.so/blocks) suggests which data, forms, and operational jobs belong together. [Tremor Templates](https://blocks.tremor.so/templates) suggests how to combine those patterns into usable full-page workflows. We used the public layouts for reference, not their React, Next.js, charting code, data, images, or theme. The canonical TUI contract still controls frame weight, continuous seams, type scale, focus, and surfaces.

| Reference | What the atlas adapts |
| --- | --- |
| Planner | Exact-value ledgers, same-scale comparisons, filters and pagination contracts |
| Overview | KPI strips, retention cohorts, period pulses and denominator-safe breakdowns |
| Insights | Readiness feeds, onboarding paths, host-owned uploads and forms |
| Dashboard | Operational health, account review, billing and workspace navigation |
| Database | A reading-first brief, feature mosaic and linked chapters |
| [WebTUI](https://webtui.ironclad.sh/) and [TermCN](https://www.termcn.dev/llms.txt) | Compact labels, restrained status marks and visible interactive states |
| [Textual](https://textual.textualize.io/guide/layout/), [Lip Gloss](https://github.com/charmbracelet/lipgloss), [Chánh Đại](https://chanhdai.com/blocks) | Predictable pane order, connected borders and quiet editorial grids |

The [family catalog](../../packages/blocks/src/readout-catalog.mjs) is the source of names and the Tremor category crosswalk. It does not promise behavior parity with Tremor, such as drag-and-drop, animated tooltips, or connected accounts. The chart data is readable without hover. A comparison places both series on one scale, and a share plot only renders a positive finite total.

## Install and supply data

Build the provider, then preview the installer plan:

```sh
pnpm tui add block/readout-latency-compare --target <project> --registry apps/docs/dist/r --diff
```

Use `--apply` after reviewing the plan. Import the installed Astro file and pass your own data. Missing data renders a visible empty state.

```astro
---
import Latency from '../components/tui/blocks/readout-latency-compare.astro';
---
<Latency
  title="Latency by region"
  seriesLabel="West"
  comparisonLabel="East"
  unit="ms"
  series={[{ label: '09:00', value: 93 }, { label: '10:00', value: 144 }]}
  comparison={[{ label: '09:00', value: 117 }, { label: '10:00', value: 159 }]}
/>
```

- Analytics accepts finite series, KPI values, and optional comparison or share data. Use one comparable unit across both comparison series. Exact values remain in data tables or legends.
- Operations accepts records, timeline events, topology, and caller-owned destinations. A ledger can accept an optional root-relative GET filter endpoint and page links. Ingestion can accept an optional same-origin multipart POST endpoint. The host owns actual filtering, pagination, authorization, upload policy, and storage.
- Publishing accepts sections, ordered steps, facts, anchored chapters and caller-owned fields. POST is available only with a root-relative action. The host owns authentication, response handling, CSRF, validation and consent. No block provisions access, uploads a file, or sends a message by default.
- Interaction follows the [project's W3C APG guidance](../../design/ACCESSIBILITY.md): native disclosures, tables, links, fieldsets and focus; no invented grid, menu, or tooltip behaviors. Reduced motion is intact without a new client runtime.

The same release adds two composition variants for each publication page family, with the originals retained. See the [page starter](../../templates/publication/README.md).
