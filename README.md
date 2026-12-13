# quesTUI

An Astro-native component framework for terminal-inspired interfaces. Components are authored in Astro, styled with Tailwind CSS v4, and use small browser-native enhancements where needed. A static Astro build needs no SSR adapter.

## Workspace

- `packages/ui` contains the installable Astro components and theme.
- `apps/docs` is the component showcase and documentation site. It also serves the shadcn-compatible registry at `/r`.
- `packages/blocks` owns composable sections and illustrations; `packages/widgets` owns task panels and diagram recipes.
- `templates` owns page layouts and complete application starters.

Browse the UI by type and name at `/catalog/` (machine-readable: `/ui-catalog.json`). The [TypeUI terminal collection](https://questui-git-main-questiclessss.vercel.app/catalog/typeui-terminal/) groups 101 terminal reference patterns with live previews, original source, and screenshots. The [Textual widget collection](https://questui-git-main-questiclessss.vercel.app/catalog/textual/) covers all 37 documented widgets. The [Rockaway collection](https://questui-git-main-questiclessss.vercel.app/catalog/rockaway/) covers 39 components and seven compositions, including three full terminal workbenches. The [Lip Gloss collection](https://questui-git-main-questiclessss.vercel.app/catalog/lip-gloss/) recreates all 32 visual examples in Astro. The [Bubble Tea collection](https://tui-components.vercel.app/catalog/bubble-tea/) adapts all 66 pinned examples and both official tutorial flows, with 102 native Astro previews including 35 focused interaction states. The [Pixel UI collection](https://tui-components.vercel.app/catalog/pixel-ui/) adapts all twelve documented families and pixel foundations through 123 native Astro examples with screenshots and installable source. The [OpenTUI collection](https://questui-git-main-questiclessss.vercel.app/catalog/opentui/) covers 24 documented surfaces, including a live ASCII font, diff, scannable QR code and embedded terminal fixture. The [Textfox workspace](https://questui-git-main-questiclessss.vercel.app/catalog/textfox/) pairs native browser-like controls with independent local tab history and find. The [Ratatui collection](https://questui-git-main-questiclessss.vercel.app/catalog/ratatui/) adapts all 13 official built-in widgets with native Astro previews and copyable recipes. The [Tuimorphic collection](https://questui-git-main-questiclessss.vercel.app/catalog/tuimorphic/) adapts all 39 documented components in native Astro. The [SRCL collection](https://questui-git-main-questiclessss.vercel.app/catalog/srcl/) includes a complete terminal workspace and three native Astro patterns. The [TermCN collection](https://questui-git-main-questiclessss.vercel.app/catalog/termcn/) covers the pinned Ink and OpenTUI registry and examples and includes a native AI Session Workbench. The [WebTUI collection](https://questui-git-main-questiclessss.vercel.app/catalog/webtui/) covers all 20 documented core components, seven native plugin equivalents, and two layout workbenches. The [Promptui collection](https://questui-git-main-questiclessss.vercel.app/catalog/promptui/) covers all eight pinned prompt and selector examples. The [tui-rs collection](https://questui-git-main-questiclessss.vercel.app/catalog/tui-rs/) covers all 16 pinned examples with six native recipes and ten reused Ratatui widgets. The [Chart Gallery](https://questui-git-main-questiclessss.vercel.app/catalog/chart-gallery/) offers all 44 chart types and a tooltip pattern, with 331 independently runnable shadcn.io-inspired variants. The [Elements collection](https://questui-git-main-questiclessss.vercel.app/catalog/elements/) offers 367 original native Astro recipes; [implementation status](docs/references/NATIVE-PARITY.md) tracks missing work without counting reference links as coverage. See the [UI architecture and naming rules](docs/components/UI-ARCHITECTURE.md).

## Get started

```sh
pnpm install --frozen-lockfile
pnpm dev
```

The development command builds the framework stylesheet and starts the showcase. To check the production output, run `pnpm build`.

The [reference install guide](docs/components/REFERENCE-PATTERNS.md) includes a share popover with a real caller URL and selectable fallback.

## Components

The package exports Astro components across typography, actions and status, forms, layout and navigation, overlays, and data display. Tokyo Night Night is the project default. The twenty scoped presets include all Tokyo Night, Catppuccin and Rosé Pine variants, with the former green palette still available as `dark`. Browse by family at `/components/browse/` or open every rendered example at `/components/`, review the props in [`docs/components/API.md`](docs/components/API.md), and see the source-backed reference inventory in [`docs/references/TUI-COMPONENT-REGISTRY.md`](docs/references/TUI-COMPONENT-REGISTRY.md).

Use **Site palette** on interactive docs pages to choose a theme. Your choice stays on this browser; the script-free component directory always shows Tokyo Night. In a copied-source project, use `pnpm tui theme list` to see the IDs.

Import the shared styles once in the site's global stylesheet:

```css
@import 'tailwindcss';
@import 'questui/styles.css';
```

Components render semantic HTML. Native browser controls provide form, disclosure, date, and dialog behavior; tabs and slider value readouts receive small progressive-enhancement scripts.

## Design contract

The [product definition](PRODUCT.md) describes the intended audience, workflows and scope. The [normative visual contract](CONCEPT.md) defines the identity. The [implementation guide](design/DESIGN.md) covers layout, framing, typography, states, accessibility and widget ownership. The [generated token reference](designtoken.md) and [conformance rules](design/CONFORMANCE.md) describe what ships and how to verify it. Run the docs and open `/design-system/` for live samples or `/operations/` for a working composition.

See [`CONTRIBUTING.md`](CONTRIBUTING.md) for repository setup and verification commands, and [`docs/design/SUPPORTED-ENVIRONMENTS.md`](docs/design/SUPPORTED-ENVIRONMENTS.md) for the tested runtime and framework contract.


## Registry source workflow

Using only Box, Button, Badge and DatePicker? The package also provides a [smaller Essentials stylesheet](packages/ui/README.md#essentials-smaller-css-for-four-components). Use the full stylesheet for other components.

Use the [Consumer Workflow](docs/components/CONSUMER-WORKFLOW.md) for a verified local installation, compatible Astro/Tailwind projects, theme selection, update, rollback and evidence. The source install is separate from using the packed package; neither implies publication to npm.

The [comprehensive design-system contract](design/DESIGN.md#20--design-system-coverage-and-authoring) governs new and migrated components, examples, blocks and templates. The /design-system/ workbench demonstrates its primitives, responsive panes and validated custom-theme authoring.

The [accessibility contract](design/ACCESSIBILITY.md) maps UI patterns to W3C ARIA Authoring Practices and defines the required keyboard, focus, semantics and state verification.

The [framework architecture](design/ARCHITECTURE.md) defines the token, component, block and template boundaries. Browse or install all 663 blocks across 41 categories at the docs site’s /blocks/ route. They reuse the existing theme, components and installer. See the [lined block guide](docs/components/LINED-BLOCKS.md) for the studio workbench and reference crosswalk, and the [product platform guide](docs/components/PLATFORM-BLOCKS.md) for 84 installable product workflows. The [terminal workbenches guide](docs/components/TERMINAL-WORKBENCHES.md) covers seven complete, installable screens. The [Studio layout collection](docs/components/STUDIO-LAYOUTS.md) adds 100 original Astro blocks organized by layout family. The [Readout atlas](docs/components/READOUT-ATLAS.md) adds 150 original analytics, operations, and publishing arrangements. The [Journey atlas](docs/components/JOURNEY-ATLAS.md) adds 150 workflow stages from choice through handoff.

The [flagship workbenches](docs/design/FLAGSHIP-WORKBENCHES.md) demonstrate staged infrastructure configuration, agent review and API fixture inspection. The infrastructure template runs independently of the docs app.

The [application starter catalog](docs/design/APPLICATION-STARTERS.md) documents the standalone Astro apps and verified local installation. The [page collection](templates/publication/README.md) offers 49 layouts across eleven common routes; browse it at /pages/.

The [PrimeReact pattern audit](docs/components/PRIMEREACT-CROSSWALK.md) maps 78 upstream entries to existing components, new variants, or explicit integration boundaries. Preview the additions in the Comparison Workbench at /comparison-workbench/.

The [React Aria pattern audit](docs/components/REACT-ARIA-CROSSWALK.md) maps Adobe components and example compositions. The Interaction Workbench at /interaction-workbench/ demonstrates the native date range, color controls, and collection navigation.

The [Terminal Field Guide](docs/components/TERMINAL-FIELD-GUIDE.md) adds three terminal-native consoles for reference browsing, operating snapshots and theme inspection.

The [Terminal Illustration Atlas](docs/components/TERMINAL-ILLUSTRATIONS.md) collects static, tokenized visual plates for product pages, demos, and documentation.

The [Terminal Study](docs/references/AFTERGLOW-CROSSWALK.md) covers Afterglow-inspired prose, semantic theme roles, opt-in signal motion, and a recorded operator session.

The [TermCN crosswalk](docs/references/TERMCN-CROSSWALK.md) maps the upstream registry and examples to native TUI patterns, including nine installable templates and six opt-in chart textures.

The Tuile widget gallery at `/blocks/tuile-library/` groups the implementations; the [crosswalk](docs/references/TUILE-CROSSWALK.md) maps all 117 named upstream widgets to installable recipes, alongside the Operations Console, AI Composer, and Monitor.

Coding agent? Start with the [AI coding guide](docs/components/AI-CODING-GUIDE.md).

Use the [developer tooling](docs/design/DEVELOPER-TOOLS.md) to discover components, blocks and starters through the unified CLI or a local read-only MCP bridge. Try working states, scoped palettes and densities, and copyable examples in the docs site’s /playground/ route.

## Widget recipes

[Copy-and-own widget recipes](docs/components/WIDGET-RECIPES.md) combine existing primitives into finished, themable panels. Browse live examples at `/widgets/` in the docs app.

### Market and instrument primitives

`MarketDepth`, `SankeyChart`, `ScenarioFan`, `SeriesChart`, and `MarketTicket` add depth ladders, cash flow, scenario ranges, sample inspection and local trade estimates. Explore the [Instrument catalog](/instruments/).
