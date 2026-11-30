# Terminal Field Guide

The Field Guide is an opt-in composition, not a redesign of the existing catalog. All three consoles use one Astro composition and the existing theme.

## References and design choices

Two upstream projects use similar names. This work uses [haukTUI’s component catalog](https://hauk-tui.vercel.app/docs/components), [Sidebar](https://hauk-tui.vercel.app/docs/components/sidebar) and [Typography](https://hauk-tui.vercel.app/docs/components/typography) as visual references, and [HawkTUI’s Rust examples](https://github.com/nervosys/HawkTUI/tree/master/examples) for dense terminal workspace behavior. See [haukTUI’s token source](https://github.com/bhadraagada/hauk-tui/blob/main/packages/tokens/src/tokens.ts) and [HawkTUI’s semantic theme source](https://github.com/nervosys/HawkTUI/blob/master/src/theme.rs).

| Observation | Astro TUI expression |
| --- | --- |
| A grouped left navigation, a generous reading canvas, and a quiet local outline in the Hauk docs | Connected left, center, and right panes; tablet moves the reading aids below, and mobile stacks all panes in DOM order. No important navigation disappears. |
| Selected destinations are visibly different from nearby links | Current page uses weight, underline and a reserved accent rail. Focus is an outline, not the current-page marker. Normal links stay native. |
| Hawks' examples group a thin progress readout, focused panel, terse state, and a compact footer | Native progress, an inspectable sparkline, explicit states in a table, and a separate status strip. All values come from the caller. |
| Terminal character spacing, bold headings, quiet metadata and tokenized focus/border roles | Keep TUI Components’ mono stack, type scale, density tokens and semantic palette. The theme view samples the real tokens, including the distinction between selected fill and focus. |
| Upstream docs have some decorative radius, glow, gradients, and platform-specific key shortcuts | Keep the project's square geometry, 6 / 1.5 / 1 hierarchy, flat surfaces, native disclosures, normal Tab/Enter behavior and no global key interception. |

The original **Phosphor Dark** and **Phosphor Light** palettes translate the teal-on-ink direction into canonical, contrast-checked roles without using upstream colors. Tokyo Night Night remains the default. Choose Phosphor in the example’s palette control, or use `data-tui-theme="phosphor-dark"` (or `phosphor-light`) in a consumer.

No upstream code, graphics, fonts, palette, runtime or protocol is included. The web guide neither runs a terminal nor monitors an external service.

## Install

Preview at /terminal-field-guide/, then select a recipe from the built registry:

- `block/field-reference-console` for grouped navigation, a text transcript and an in-page outline.
- `block/field-operations-console` for records, progress, trend data and status.
- `block/field-theme-console` for semantic swatches and a real type hierarchy.

Use `pnpm tui add block/field-reference-console --target <project> --registry apps/docs/dist/r --diff` to inspect the plan. Use `--apply` to install into your Astro project. Pass your own sections, route links, data and status. Documentation fixtures are not installed. For real route state, supply no more than one current item in each navigation set. Block links accept root-relative destinations and same-document anchors.

## Accessibility

The rails use named nav landmarks, genuine links, native disclosure, and a focusable heading for each outline link. This is not an ARIA tabs or tree widget: view changes navigate to documents, not to hidden client-side panels. The operations view exposes a native records table and exact chart values; color supplements state text. Test behavior against the [accessibility contract](../../design/ACCESSIBILITY.md), including keyboard operation, reflow, light/dark palettes, forced colors and native fallback.
