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

1. **Source and inventory.** `pnpm design:check` verifies token generation and aliases, the canonical 4/2/4 rail recipe and 2/1 nesting, static contrast pairs and source/catalog/registry/README export parity. `pnpm design:audit --json` emits rule, file, line, severity, evidence, remediation and exact exception reasons. The markup and CSS scans are intentionally heuristic, not AST or browser checks: they flag literal colors, arbitrary spacing, non-square styles and simple static accessibility/state risks. Dynamic expressions and content, actual focus, composited contrast and all state branches require runtime coverage. `pnpm design:strict` also fails on unsuppressed heuristic warnings. Exact-scope exceptions stay visible and cover only their reviewed uses; they are not file-wide exclusions.
2. **Build.** Run `pnpm check`, `pnpm build` and the existing registry and packed-consumer checks when the changed surface warrants them. Verify no public API or slot regression. The inventory check is not a substitute for the built registry.
3. **Behavior and rendering.** `pnpm test:design-runtime` runs the focused workbench tests for 320/390/768/1280px reflow, CSS zoom, long text, focus and keyboard, rendered text contrast, theme/density, reduced motion, forced colors and Chromium touch emulation. With the matching local engines installed, add `--browser=all` to exercise the portable cases. Do not report emulated touch as physical touch, or CSS zoom as native browser zoom. Opt-in workbench evidence does not certify the catalog.
4. **Accessibility and rendering support.** Inspect browser semantics and use focused axe plus keyboard checks. Keep screen-reader behavior, physical devices, composite visual checks and deployed SSR adapters open unless independently exercised. Static Astro HTML with JavaScript disabled verifies a fallback, not an adapter. For connected frames, verify actual seams when needed; computed widths alone do not prove visual continuity.

### Local audit and repair

- Run `pnpm design:audit` and read the affected source and the matching runtime symptom before editing. Scope each exception to the exact rule and source fragment, give a reason and re-evaluate it when markup changes.
- Run `pnpm design:repair:plan` for first differences in generated outputs and exact proposed plain-class replacements. This is read-only. Regenerate reviewed token changes with `pnpm tokens:generate`; use manual patches for authored component changes. Do not infer a token for a color or rewrite a dynamic class, aria state or legacy API automatically.
- Review `git diff`, run `pnpm design:strict` and `pnpm test:design-audit`, then run the narrowest affected build/browser/consumer checks. Record actual commands, engine versions and limitations in the PR. Screenshots can supplement this evidence, not replace it. Do not add or restore hosted CI without approval.

## Migration

Existing foundation work: shared tokens, opt-in GUI and cell scope, nine palettes, three density presets, explicit size tokens, widget anatomy and connected recipes. The active change migrated 16 exports and the operations console; source verification exists, runtime verification remains pending. Prior 27 theme/density tests were added, not certified. Preserve the separate 0.2.0 release change.

Next adoption sequence: geometry and linework → primitives/controls → navigation/layout → data and instrumentation → AI/workbench → remaining compositions/motion. Each coherent batch preserves APIs and reviews actual visual identity. New contract requirements may be adopted incrementally; no new export count target, speculative renderer or parallel evidence system.

Token-layer checks: verify every new alias resolves without cycles, CSS declarations match the manifest, and existing token keys remain compatible. Exchange format validation is separate from the internal manifest. Benchmark reports must separate observed values from inference.
