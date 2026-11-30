# TUI reference evidence

Audit date: 2026-11-27. These are references, not dependencies or imported assets. The project's design authority is [CONCEPT.md](../../CONCEPT.md) and [DESIGN.md](../../design/DESIGN.md); measurements do not override the contract.

## Pinned source and design decisions

| Reference | Provenance | Observed concept | Our decision |
|---|---|---|---|
| Rockaway | [Concept and source](https://github.com/oddurs/rockaway/blob/1e6f1f7448cfd1b81c1774ac096584aa22f4ca65/docs/concept.md), 2026-10-10, MIT | Edge weights describe topology; character-grid decisions underpin seams, borders, and measurement. Components use React Aria and a grid renderer. | Adopt border ownership, cell rhythm, and restrained hierarchy. Keep real CSS geometry and Astro-native semantics. No React Aria, private font renderer, ANSI engine, or exact upstream width claim. |
| WebTUI | [Source](https://github.com/webtui/webtui/tree/63ea64c1b4268d58534d318889e3d1a613c03f03), 2026-10-12, MIT; [button](captured-pages/webtui-ironclad-sh-components-button.md) and [typography](captured-pages/webtui-ironclad-sh-components-typography.md) page captures | Scoped terminal themes, CSS selector variants, monospace spacing, compact controls. | Adopt the low-ornament visual cadence. Keep local tokens, normal browser controls, and explicit focus indicators. |
| Tuimorphic | [Package manifest](https://github.com/douglance/tuimorphic/blob/ac18dc4d539b19d273299acd0913719b944e2611/packages/tuimorphic/package.json), 2026-01-03, declares MIT; [button](captured-pages/tuimorphic-com-docs-components-actions-button.md) and [input](captured-pages/tuimorphic-com-docs-components-forms-input.md) page captures | Base UI React component families, square control geometry, terminal typography. No standalone license file was found in the pinned tree; the package declaration is the provenance evidence. | Adapt family organization, square controls, and the visual hierarchy. No React, Base UI, font, or stylesheet copied. |
| Textfox | [Pinned Firefox theme](https://github.com/adriankarlen/textfox/tree/79f83918e21b4f310b7de811ae12757eab6a561d), 2026-10-23, MPL-2.0 | Terminal-like browser chrome, borders and compact tab treatment. Browser chrome CSS is not a web UI contract. | Use linework and visual density as general inspiration. Do not port browser selectors, font, or source. |
| TermCN | [Pinned source](https://github.com/shadcn-labs/termcn/tree/5a02dae79542add57ba392d2b51785138d0c3b6e), 2026-11-11, MIT; [official component map](https://www.termcn.dev/llms.txt) | Developer-facing navigation, AI, data and charts for Ink/OpenTUI with source registry delivery. | Use family breadth and copyable component discovery, not its renderer or runtime. |
| Tuile | [Widget contract](https://github.com/osyna/tuile/blob/d64dd452e79a4b163adb42fa79dcdbaa47ce6778/docs/src/reference/widget-contract.md), 2026-09-12, MIT | Runtime state is owned separately from widget configuration; keyboard ownership and outcome events are explicit. | Apply ownership boundaries in browser-native compositions; do not import Rust render/event code. |

## Measured button samples, not upstream design intent

The two public button pages were retrieved as HTML plus only their same-origin linked CSS, then rendered in Chromium 159.0.8154.6 at 390 × 1000 and 1440 × 1000 with a light browser preference. The live browser requests failed; replay used those downloaded responses with scripting and font requests blocked. Font values are computed stacks, not proof of loaded typefaces. WebTUI uses the first visible selected `Dark` theme control (small/default); the pseudo-states were forced with Chromium's CSS domain. Tuimorphic uses the first `Primary` example in the rendered light page, measured at rest, after hover and on the keyboard-focused button. Historical 1440 × 1000 captures linked above corroborate page identity, not computed values.

| Attribute | WebTUI selected theme control | Tuimorphic Primary control |
|---|---|---|
| Foreground / background | `#1e1e2e` / `#cdd6f4` | `#fff` / `#000`; hover reverses to `#000` / `#f5f5f5` |
| Font stack and size | JetBrains Mono, Menlo, Monaco, monospace, Symbols Nerd Font; 16px / 22.4px at 390px; 18px / 25.2px at 1440px | Unifont, SF Mono, Monaco, Inconsolata, monospace; 14px / 42px at both widths |
| Spacing | 0 block padding; ~9.6px inline at 390px, ~10.8px at 1440px | 0 block; ~3.5px inline at both widths |
| Geometry and elevation | 0 border width and radius; no shadow | 0 border width and radius; no shadow |
| Hover, focus and motion | Sample colors did not change under forced hover/focus-visible; outline style was none. No sampled transition. | Hover/focus dark text on a pale surface in this sample; no painted outline (computed solid with 0 width). 200ms computed transition; no animation. |

Source replay identities: WebTUI HTML `40fb9d25…`, CSS `1bca225d…`; Tuimorphic HTML `039853d4…`, CSS `86abe815…` / `698f54b8…`. These are SHA-256 prefix identifiers from the retrieved files, not Git source pins. No snapshot assets from the new sample are committed. Confidence is high for those individual computed values, low for interactive upstream runtimes not run, and not applicable to project-wide WCAG claims.

**Adopt** square edges, compact mono and low elevation. **Adapt** type, spacing and motion with the project graph and explicit focus styling. **Reject** copying brand palettes, importing third-party runtimes, inferring performance or contrast from screenshots, or treating one control as a design system.

## Tooling and format

- [designtoken.md](https://designtoken.md/) demonstrates an agent-readable token reference. The project maintains its own [generated token reference](../../designtoken.md), not that generator's defaults.
- [Designless](https://designless.io/) describes structured brand and accessibility context. It is a workflow reference, not installed infrastructure.
- [Dembrandt upstream usage](https://github.com/dembrandt/dembrandt) documents computed-style extraction, DTCG and Tailwind output and drift comparison. It was inspected, not installed or run in this pass.
- The [DTCG 2025.10 format](https://www.w3.org/community/reports/design-tokens/CG-FINAL-format-20251028/) defines typed interchange; [Tailwind v4 theme variables](https://tailwindcss.com/docs/theme) describe utility namespaces and inline aliases. Implementation details and limitations live in [TOKENS.md](../../design/TOKENS.md). Neither source mandates our three-layer architecture.

## Secondary editorial reference: Chánh Đại

[Chánh Đại's portfolio](https://chanhdai.com/) and [lined block examples](https://chanhdai.com/blocks) are a reference for long-form rhythm, compact identity facts, linked rows with shared rules, and small publication metadata. Use the compositional ideas, not the original site's typography, branding, imagery, or interactive stack. See the [editorial blocks and specimen](../components/EDITORIAL-BLOCKS.md) for the library's static Astro implementation.

## Reference adaptation acceptance

A crosswalk records scope and substitutions; it does not count as an implementation. For an adopted reference, compare the rendered states and preserve the layout silhouette, component anatomy, density, ordering, and recognizable interactions as closely as the browser allows. Change only what conflicts with the canonical tokens, geometry, accessibility, or runtime boundaries. Prefer an additive variant of the existing Astro component over a lookalike export. Use Tailwind v4 for tokenized layout and state utilities, with scoped CSS for geometry or interactions that are clearer expressed in CSS.

Record the exact upstream example, the local preview, and deliberate differences in behavior. Test the actual interaction and both Tokyo Night reference themes, not just an install or generated catalog row. Distinguish an equivalent rendered specimen from an exact API port and from an inventory-only mapping.
