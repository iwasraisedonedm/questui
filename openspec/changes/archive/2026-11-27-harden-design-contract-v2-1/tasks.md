## 1. Contract and implementation
- [x] 1.1 Clarify static Astro support and update keyboard and conformance rules.
- [x] 1.2 Give DatePicker one roving day stop with safe entry, exit and bounds.
- [x] 1.3 Reuse responsive inset seams and omit absent Admin and IDE panes.

## 2. Verification and handoff
- [x] 2.1 Verify calendar, available-width layouts and focus occlusion with focused browser cases.
- [x] 2.2 Verify static build, design checks and OpenSpec; reconcile current specs and record scope limits.

## Evidence
- Five focused Chromium cases passed against a static Astro preview: DatePicker bounds/reset and roving focus, modal visibility/return, partial and full panes, and sticky heading focus clearance.
- `pnpm design:strict`, `pnpm test:design-audit`, `pnpm catalog:inventory`, `pnpm check`, static build, built registry and rendered preview verification passed. The packed consumer built static HTML with Node 26.13.1, Astro 7.4.13 and Tailwind CSS 4.3.5. Active OpenSpec changes and current specs validated strictly after sync.
- Browser evidence is Chromium only for this change. No claim of screen-reader, physical-touch, native zoom, or on-demand adapter verification. Tagged and published artifacts are not changed by a source PR.
