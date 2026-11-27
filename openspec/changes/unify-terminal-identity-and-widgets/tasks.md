# Tasks

## 1. Shared identity
- [x] 1.1 Update CONCEPT.md and design/DESIGN.md with verified reference links, cell-alignment rules and widget anatomy.
- [ ] 1.2 Implement scoped cell-relative spacing and shared frame/header/body/footer recipes in contract.css; maintain token parity where machine-readable tokens are added.
- [ ] 1.3 Implement connected panel recipes with single seams, responsive stacking and visible focus.

## 2. Reference workspace
- [ ] 2.1 Apply shared recipes to the operations console shell and representative existing panel compositions without losing interactions.
- [ ] 2.2 Add accessible density selection alongside the existing theme selector, retaining local state and deterministic data.
- [x] 2.3 Document composition examples, state ownership, key scope and graceful narrow/empty/loading/error behavior in existing authoring documentation.

## 3. Verification
- [ ] 3.1 Run design:check, check and build; confirm package and catalog parity.
- [ ] 3.2 Add and execute focused interaction tests for density/theme, existing console behavior, keyboard isolation and responsive seams; inspect narrow/wide, zoom, forced colors and reduced motion as available.
- [ ] 3.3 Record actual results in the PR; sync verified deltas and archive only once the change is complete.

Source implementation present for 1.2–2.2; runtime verification remains pending. Documentation tasks verified by remote read-back. No CI runs available; browser connection rejected access without originating context. Do not archive until verification completes.

Representative component adoption extends task 2.1 to eight existing exports (SectionFrame, WindowFrame, MetricCard, StatCard, InspectorPanel, OperationsPanel, TelemetryPanel, DebugPanel). No export additions. Runtime verification remains required.

Second adoption batch: Card, DashboardShell, AgentWorkspace, AgentStatus, AgentTrace, ContextMeter, ToolResult and ToolApproval; connected CardGroup/PanelGroup suppress duplicate widget borders. Added focused catalog regression coverage. Source inspection only; runtime checks pending.

## 4. Universal design contract v2
- [x] 4.1 Establish normative concept, implementation rules and conformance criteria; align visual guide.
- [ ] 4.2 Adopt cell-relative geometry and linework across representative families; validate actual seams and state-invariant geometry.
- [ ] 4.3 Apply compact typography and state vocabulary across remaining families; record justified exceptions.
- [ ] 4.4 Extend existing checks for relevant alignment, contrast and interaction rules; run applicable build/browser/consumer verification.

4.1 is documentation only; source read-back is the acceptance method. V2 target rules do not certify existing components.

## 5. Layered design tokens
- [ ] 5.1 Define source-grounded benchmarking, typography pairings, three-layer aliases and DTCG exchange mapping.
- [ ] 5.2 Add compatible manifest and CSS aliases, semantic Tailwind utilities and static validation.
- [ ] 5.3 Execute repository checks and migrate remaining widget typography; verify nested theme/density behavior.
