# Token architecture and reference benchmarking

Focus and state tokens provide visible treatment, not control semantics. Follow the [accessibility contract](ACCESSIBILITY.md) and verify resolved state contrast and focus without changing the canonical frame geometry. No new token is necessary to implement ARIA semantics.

Normative extension to DESIGN.md §15. The existing design-tokens.json remains the canonical package inventory; its legacy groups and version stay unchanged for compatibility. New primitive/semantic/component groups are additive. This JSON is a project manifest, not itself a DTCG exchange document.

## Reference decisions

| Source | Inspected principle | Adoption |
|---|---|---|
| [designtoken.md](https://designtoken.md/) | Agent-readable Markdown with explicit type, palette, spacing and component rules | DESIGN.md and this document are the readable contract; JSON is the machine contract |
| [Designless](https://designless.io/) | Brand context and systematic design decisions for agent workflows | Agents consult normative files before coding; preserve brand identity rather than inventing styles |
| [Dembrandt](https://www.dembrandt.com/) | Live URL extraction, comparison, drift, accessibility and DTCG export | Optional benchmark workflow below; extraction is evidence, not a prescription |
| [DTCG 2025.10 Format](https://www.w3.org/community/reports/design-tokens/CG-FINAL-format-20251028/) | Typed values, references, groups and composite typography | Typed interchange mapping; no claim the internal manifest is valid DTCG |
| [Tailwind v4 theme](https://tailwindcss.com/docs/theme) | CSS-first theme namespaces and inline alias mapping | Existing semantic utility names remain; new role utilities opt in |

DTCG is a Community Group specification, not a W3C Recommendation. Three-layer architecture is our design decision, not a mandate of the format.

## Layering and naming

Primitive values are reusable measurements, font stacks, weights, tracking, easing, breakpoints and palette values. Existing geometry/space/type/rhythm/control/motion groups are primitive-compatible legacy keys. Theme palette values live in the canonical manifest's palettes group and are generated into tokens.css, scoped by data-tui-theme. Semantic aliases express intent (heading, label, focus, feedback). Component aliases express the recurring widget/control decision. Component CSS consumes component aliases or semantic roles; never copy a primitive hex or arbitrary size locally. References use {group.path}; resolve transitively, reject missing references and cycles. CSS names are --tui- plus kebab-case path. Keep existing --tui-* names and terminal-* utilities.

Example: type.sm (.875rem) -> semantic.type.heading.size -> component.widget.headerSize -> --tui-component-widget-header-size. Theme-dependent color aliases should reference the active role at the point of use; avoid resolving inherited custom-property aliases on :root when nested themes may override the underlying role.

## Typography and pairings

The default is mono-only: SFMono-Regular / Consolas / Liberation Mono / monospace. Optional editorial pairing is the same mono chrome plus system-ui / sans-serif on explicitly marked long-form content outside fixed-cell regions. Optional consumer-supplied bitmap-inspired mono (e.g. Cozette or Tamzen) must be tested at 12–14px for glyph coverage, line box, zoom and legibility; no font assets added. Do not combine two unrelated monospace faces within one aligned surface.

Use the existing quantized scale (not a false exact modular ratio): 12,14,16,18,20,24,30,36px at 16px root. Compact chrome uses the first three; larger roles are explicit editorial/measurement exceptions. Semantic metadata 12/400/1.5, chrome 14/400/1.5, label 12/600/1.25 with .025em tracking, heading 14/600/1.25, body 16/400/1.75, page 20/700/1.25. No density-dependent font shrink. Use tabular numerals; don't imply a bitmap font is shipped.

## Spacing, breakpoints, borders, elevation, motion

Keep 4px rem-based unit (0,4,8,12,16,20,24,32,48px named steps) and local half/full character and row units for aligned chrome. Breakpoint primitives mirror Tailwind defaults 40/48/64/80/96rem; widget stacking 52rem is existing component behavior. Use container/intrinsic layout before adding viewport rules; test 320/390/768/1280 and zoom. Breakpoints are compile-time literals, not runtime CSS vars inside media queries; don't globally override Tailwind defaults.

Radius zero; stroke 1px ordinary, 2px emphasis, 6px total double for workspaces, 1.5px single for task regions, and 3px total double for the independent double variant. The 6px workspace footprint comprises two 2px rails and a 2px gap, explicitly sized by their semantic tokens. The independent double variant still uses native CSS double. The 1.5px region token is distinct from the 2px focus and emphasis stroke. Ordinary widgets and seams remain 1px. Shadow none; elevation by role and boundary, not a generic shadow scale. Motion 0/100/160/240ms, existing cubic-bezier(.2,0,0,1); feedback, transition, disclosure respectively. Reduced motion removes nonessential movement. Color modes override semantic palette roles, not dimensions, type or component behavior. Preserve all named themes and three density presets.

## DTCG exchange mapping

A DTCG token has $type and $value (or inherits type from a group). Convert dimensions to {value: numeric, unit: "px"|"rem"}, durations to {value,unit:"ms"}, colors to {colorSpace:"srgb",components:[r,g,b],alpha:1}, font family to string or array, weight to numeric fontWeight, line height to number. Composite typography includes fontFamily,fontSize,fontWeight,letterSpacing,lineHeight. Alias syntax uses curly-brace token paths. CSS-only ch/lh/em, shadow none and tracking expressed in em are platform extensions; do not mislabel as DTCG dimensions. The generator exports portable typed values and palettes; CSS-only values are enumerated in designtoken.md. DTCG resolver sets are not emitted. The generated exchange passed the [2025.10 format schema](https://www.designtokens.org/schemas/2025.10/format.json) in Python jsonschema 4.26.0 (schema SHA-256 `32e93b780e4e4bca778d0780cb797a560deedc470c608af16576223f7e42915f`). The local generator separately checks references and determinism. Do not hand-maintain duplicate token JSON or infer interoperability with every consumer from the schema check.

## Tailwind v4 mapping

Use top-level @theme inline for aliases to CSS variables, normal scoped CSS for runtime themes. Existing text-xs..4xl, spacing and terminal colors stay compatible. New text-tui-meta/chrome/heading expose semantic size and line-height, font-tui-prose exposes optional reading stack, rounded-tui resolves zero. Explicit role recipes may apply weight/tracking independently. Do not reset --*:initial in a shared package or globally erase consumer utility namespaces. Use existing @source configuration. Do not use runtime var() in media query thresholds.

## Reference extraction and redesign brief

For each authorized public reference URL, record URL, date, viewport, color mode, browser, extraction method/version and interaction states sampled. Optional Dembrandt CLI (see upstream docs) or browser computed styles: inspect actual text, controls, surfaces, borders, focus/hover/selected/disabled, spacing, line height, font fallback, motion and responsive layout. Record observed CSS values, frequency, selector/element evidence and confidence. Distinguish declared CSS from computed values, actual loaded font from fallback, and observed states from inferred ones. Do not collect personal or authenticated data. Compare against local tokens; normalize units and cluster recurring values; no one-off decorative values promoted without rationale. Report as Markdown: source metadata; palette and contrast pairs; typography and font stacks; spacing/geometry; interaction/state matrix; component examples; differences; adopt/adapt/reject decisions; token mapping; acceptance tests. Extraction output is a benchmark, not proof of intentional design tokens or accessibility.

The [reference evidence](../docs/references/TUI-DESIGN-BENCHMARK.md) includes exact upstream pins and two computed specimens from offline replay of public HTML and CSS. These are sampled controls, not an upstream typography or accessibility certification. The local brand remains Rockaway/WebTUI-inspired compact mono, not the visual appearance of the three tooling websites.

## Canonical generation

Edit the existing manifest only. pnpm tokens:generate writes tokens.css (including Tailwind mappings), tokens.dtcg.json and root designtoken.md. theme.css imports tokens.css; contract.css owns behavior and layout recipes rather than literal token values. pnpm tokens:check detects byte drift and is integrated into design:check and design:strict. Semantic stacking, focus and disabled opacity are now tokenized; native top-layer overlays retain platform precedence.
