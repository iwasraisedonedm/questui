# Design

## Context
The existing contract.css provides rem spacing, three densities, nine semantic palettes, surfaces and native control minimums. SiteLayout already opts into the contract. OperationsConsole composes Card, Grid, Table and other existing components. Rockaway describes cell dimensions of 1ch × 1lh and data-driven edge junctions in docs/concept.md; Tuile describes separate configuration/state, semantic theme roles, scoped keyboard handling and graceful size degradation in docs/src/reference/widget-contract.md. Both repositories declare MIT; use principles, not source.

## Goals / Non-Goals
- Make a visually coherent, responsive widget workspace with shared linework and cell-relative alignment.
- Preserve existing control minima, font scaling, zoom, native focus and semantic markup.
- Avoid a terminal emulator, Rust/React port, glyph-based layout engine or mandatory fixed-width text.

## Decisions
1. Extend contract.css with scoped, opt-in cell recipes: horizontal 1ch and vertical 1lh (with em fallback where necessary). Keep existing rem tokens for general layout and controls. Use counts only for appropriate visual rhythm; wrapping and intrinsic size win.
2. Use CSS borders and grid/flex layout for connected panels; define single ownership of shared seams. At narrow widths stack panels and move seams to block edges. No negative margins that clip focus.
3. Establish reusable widget frame/header/body/footer recipes; use existing semantic elements and slots rather than duplicating public exports. Explicit labels, status text and native controls remain available independent of decorative linework.
4. Separate presentation from caller-owned data and persistence. Interactive widgets document local state, change versus commit, keyboard ownership and disabled/loading/empty/error behavior. No global interception of editing keys.
5. Demonstrate the recipes on the existing deterministic operations console, preserving all functionality. Add density selection alongside themes, with no backend claims.
6. Update CONCEPT.md and design/DESIGN.md with verified reference paths and the distinction between browser-native alignment and strict terminal rasterization.

## Risks / Trade-offs
Cell units depend on font metrics; use intrinsic wrapping and test long strings and zoom. Shared seams can obscure focus or disappear in forced colors; test adjacent focus targets and use semantic borders. Existing components may already draw borders: avoid double framing through composition, not overriding every component globally.

## Migration Plan
Add recipes without changing default consumers. Migrate the reference console and representative existing layouts, then verify and document reuse. Keep broader catalog adoption incremental and avoid marking release checks complete.

## V2 contract extension
The owner explicitly prioritizes a comprehensive identity contract before further widget expansion. CONCEPT.md, design/DESIGN.md and design/CONFORMANCE.md define the normative target, including compact typography, topology, state vocabulary, responsive behavior and family rules. The fixed-cell junction engine and strict alignment checker are future implementation options, not current functionality. Preserve existing public APIs and accessible defaults.


## Layered token extension
Keep existing manifest keys and add primitive/semantic/component aliases, with CSS and verifier parity. Document typed DTCG exchange separately from CSS-specific units. Source benchmark protocol requires observation evidence; no invented extraction. Preserve Tailwind v4 namespaces and nested theme behavior.

## Terminal data and AI adoption

Instrument plots share the existing chart frame; semantic readings and lists stay usable when a plot has no finite data. Present missing input explicitly, not as zero. A named, keyboard-accessible region owns table or source overflow. Preserve source whitespace and existing native disclosures. Heatmap intensity is a supplementary tinted background and rule; numeric values remain readable without color.

AI interfaces use the same compact status and readout roles. The application still owns model selection, streamed content, actions and their outcomes. Tool approvals dispatch the existing cancelable intent once from the owning instance; nested instances and slotted markup do not commit a parent decision. Unavailable token totals do not render a bogus meter. Clamping a drawing to its domain never replaces the visible exact count.
