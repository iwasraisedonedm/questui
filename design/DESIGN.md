# Implementation specification

## Tokens and scope

Use --tui-space-*, --tui-type-*, --tui-rhythm-*, --tui-geometry-*, --tui-control-*, --tui-density-* and --tui-motion-* for shared foundations. Tailwind spacing and text utilities map to the shared scale. Existing terminal-* semantic colors continue to map to theme.css.

Import astro-tui-components/styles.css once. Use a GUI wrapper with data-tui-contract, data-tui-theme and data-tui-density. Nested density attributes inherit and override the contextual values. Contract selectors are low-specificity defaults; explicit variants retain precedence. Do not wrap unrelated third-party controls. Existing components remain usable outside the wrapper.

| Role | Recipe |
|---|---|
| Panel | tui-surface |
| Raised panel | tui-surface tui-surface-raised |
| Vertical group | tui-flow |
| Inline actions | tui-inline-flow |
| Native control | tui-contract-control |
| Label | tui-contract-label |
| Secondary text | tui-contract-muted |
| Icon | tui-contract-icon |

Control minimums: 32/40/48 CSS px at default root size. Do not use fixed heights for wrapping text. Small checkbox glyphs require adequate label targets. Focus rings cannot be clipped. Preserve aspect ratios. Use logical properties; document data-dependent dimensions and meaningful exceptions.

## State contract

Hover: supplementary only. Focus-visible: clear outline. Active: actual pressed feedback. Selected: semantic state and visual indication. Disabled: native disabled where supported; no fake activation. Invalid: associated error and aria-invalid. Loading: retain accessible label and announce meaningful changes. Readonly: distinguish from disabled and allow selection. Never represent an unimplemented backend action as successful.

## Release gates

Verify narrow/wide viewports, 200% zoom, text expansion, keyboard and focus order, forced colors, reduced motion, nine themes and three densities. Target WCAG 2.2 AA including applicable target sizing, 4.5:1 normal text, 3:1 large text and applicable non-text contrast. Run pnpm design:check, pnpm check, pnpm build, pnpm test:interactions, pnpm test:consumer and catalog gates. Static checks do not establish rendered conformance. No new CI workflow.

Reference policy: verify licenses before adapting source. SRCL catalog: https://www.sacred.computer/llm/components/AGENTS.md. Rockaway: https://github.com/oddurs/rockaway/blob/main/docs/concept.md. Tuile: https://github.com/osyna/tuile/blob/main/docs/src/reference/widget-contract.md. Both are MIT-licensed; no upstream source is copied.

## Cell rhythm and widget composition

Opt in with `data-tui-cells` on a monospace region. `tui-cell-flow` uses one row of vertical rhythm, and `tui-cell-inline` uses two character advances horizontally. The vertical unit falls back to em where lh is unavailable. Use rem-based control minimums unchanged. Do not snap wrapping text or large type to rigid rows.

| Recipe | Purpose |
|---|---|
| tui-widget | Semantic panel frame |
| tui-widget-header | Wrapping title and optional actions |
| tui-widget-body | Intrinsic content region |
| tui-widget-footer | Secondary information and actions |
| tui-widget-group | Connected panels, direct tui-widget children |

A group owns its perimeter; each direct widget owns its leading seam except the first. Below 52rem, seams move from inline to block edges. Do not nest another framed card solely for decoration. Keep focus outlines visible; no clipping or negative margins. Use native headings and named regions where useful, not decorative glyphs as labels.

Representative package widgets (SectionFrame, WindowFrame, MetricCard, StatCard, InspectorPanel, OperationsPanel, TelemetryPanel and DebugPanel) reuse the shared frame and content recipes. Existing props and slots remain unchanged. Explicit compact SectionFrame variants retain their padding override.

Card, DashboardShell, AgentWorkspace, AgentStatus, AgentTrace, ContextMeter, ToolResult and ToolApproval also share widget anatomy. CardGroup and PanelGroup retain their sizing/orientation contracts; direct shared widgets suppress redundant borders. Approval events remain cancelable requests; the caller owns execution and authorization.
