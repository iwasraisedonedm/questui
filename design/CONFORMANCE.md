# V2 design conformance and migration

The contract applies to every public export (356 at the current PR baseline). Adoption is incremental; no blanket certification. Record evidence in existing OpenSpec tasks and PR, not a separate tracking system.

| Rule | Source/static evidence | Runtime or visual evidence |
|---|---|---|
| C01 semantic DOM | native element, labels, roles | accessibility tree, axe, keyboard |
| C02 square geometry | token/utility scan; opt-in 4px + gap + 4px / 2px solid / 1px solid composition | computed radius, framing and stable state widths |
| C03 cell rhythm | named ch/lh recipes | aligned edges, zoom, font fallback |
| C04 compact typography | shared role tokens | readable text, hierarchy and wrap |
| C05 single seam | group ownership | adjacent border widths and actual continuity |
| C06 roles | theme token mapping | contrast measured in all used states |
| C07 invariant state | no state size mutations | bounding boxes before/after |
| C08 density | token parity | computed targets and preserved values |
| C09 anatomy/ownership | props, slots, event docs | local state and cancelable commitment |
| C10 keyboard | scoped handlers | editing, Tab, Escape, focus return |
| C11 degradation | intrinsic layout | narrow/zoom/long text/overflow |
| C12 motion | token and media rules | reduced motion retains information |
| C13 actual content | native data semantics, escaped text | empty, invalid, pending and error fixtures |
| C14 compatibility | export/API/registry parity | build and packed consumer |
| C15 exceptions | documented reason | relevant profile and review |

## Alignment profiles (target)

Relaxed: intrinsic content, shared surfaces. Aligned: declared chrome tracks use local cell rhythm; check measured edges relative to a shared origin, allowing ordinary subpixel rounding. Strict: fixed-cell surfaces only; integer columns/rows, no hidden exceptions. The checker for these profiles is future work. An off-grid exception records element/region, reason, affected rule, scope and accessible alternative; empty reasons invalid. Native controls, media aspect ratios, arbitrary language content and zoom may legitimately require exceptions. Do not relax the entire workspace for one element.

## Verification layers

1. Source: existing design:check validates JSON/CSS token declarations, nine palettes, 189 contrast pairs across canvas/panel/raised surfaces, and export/source inventory. It does not certify composited or app-supplied colors. Heuristic findings for radius, literal colors and arbitrary spacing are reported by default; strict rejects findings. It is not an AST or browser checker.
2. Build: pnpm check and pnpm build, then catalog and packed consumer checks. Verify no API/slot regression.
3. Behavior: focused Playwright tests cover native and custom keyboard paths, focus, state, input vs submit, cancellation, density, resize and empty/error states.
4. Render: inspect 320/390/768/1280px, 200% zoom, long labels, all applicable themes and densities, reduced motion and forced colors. Compare computed target sizes and state bounds. For connected frames inspect actual seams at normal and high pixel density; computed border widths alone cannot prove continuity.
5. Accessibility: WCAG 2.2 AA applicable criteria, actual contrast, axe plus manual keyboard/reading order. Automated axe does not prove complete accessibility.

Screenshots are useful evidence, not an exhaustive development gate. If unavailable, explicitly mark visual/runtime evidence pending. Never claim a test ran merely because it was authored. No CI restoration without approval.

## Migration

Existing foundation work: shared tokens, opt-in GUI and cell scope, nine palettes, three density presets, explicit size tokens, widget anatomy and connected recipes. The active change migrated 16 exports and the operations console; source verification exists, runtime verification remains pending. Prior 27 theme/density tests were added, not certified. Preserve the separate 0.2.0 release change.

Next adoption sequence: geometry and linework → primitives/controls → navigation/layout → data and instrumentation → AI/workbench → remaining compositions/motion. Each coherent batch preserves APIs and reviews actual visual identity. New contract requirements may be adopted incrementally; no new export count target, speculative renderer or parallel evidence system.

Token-layer checks: verify every new alias resolves without cycles, CSS declarations match the manifest, and existing token keys remain compatible. Exchange format validation is separate from the internal manifest. Benchmark reports must separate observed values from inference.
