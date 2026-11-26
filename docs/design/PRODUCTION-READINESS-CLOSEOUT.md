# Production Readiness Closeout

**Evidence reviewed:** 2026-11-26
**Change:** `production-ready-tui-component-library`
**State:** OpenSpec implementation tasks complete at 39/39. The project owner approved the original 36-task roadmap on 2026-11-26. The expanded structural scope is verified, but updated owner sign-off remains pending before treating release preparation as current. Publication remains separate.

## Acceptance evidence

| Acceptance area | Result | Evidence |
|---|---|---|
| Public API, README, registry, previews, screenshots | Pass | 49 exports and nine themes; registry, preview, and screenshot verifiers pass. Six structural previews were recaptured and visually reviewed. |
| Astro diagnostics and static docs/package build | Pass | `pnpm check` reports 0 errors, warnings, or hints; `pnpm build` produces four static docs routes. |
| Interaction and accessibility behavior | Pass for the documented automated scope | `pnpm test:interactions`: 23 Chromium checks pass, including component behavior, both structural-mode suites, the operations console, nine-theme axe checks, focus/target sizing, and reduced motion. See the [accessibility audit](ACCESSIBILITY-AUDIT.md) for limits. |
| Nine-theme design coherence | Pass for measured/rendered scope | Theme contrast review covers all nine themes; browser checks cover token changes, state, focus, and console composition across all nine themes. Dark/light compositions have visual review. |
| Responsive reference application | Pass for named viewports | Automated console coverage includes 320, 390, 768, and 1280 CSS-pixel widths; search, empty recovery, selection, event filter, theme, action feedback, and horizontal table navigation are covered. |
| Packed package consumption | Pass for local fixture evidence | `pnpm test:consumer` builds an actual tarball in an isolated Astro 7.4.13/Tailwind 4.3.5 static consumer. The structural expansion passed on Node 24.22.3 and 26.13.1; earlier Node 22.23.4 consumer evidence predates the structural expansion. |
| Compatibility scope | Pass with a deliberately narrow contract | Astro `>=7.4.13 <8`, Tailwind/plugin 4.3.5, Node 22/24/26, and static output are recorded in [Supported Environments](SUPPORTED-ENVIRONMENTS.md). Unverified combinations are listed there. |
| Runtime and size | Pass | Built package CSS: 35,019 bytes raw / 7,851 gzip. Largest docs-route inline behavior: 3,791 gzip bytes on `/components/`; other routes: 942 bytes or less. These are within the 40 KiB / 9 KiB CSS and 4 KiB per-route limits. |
| Contributor workflow | Pass in a fresh checkout | At commit `3462fc2`, `pnpm install --frozen-lockfile`, `pnpm check`, `pnpm build`, `pnpm test:interactions`, `pnpm test:consumer`, registry/preview/screenshot verifiers, strict OpenSpec validation, and `git diff --check` all passed. |
| Hosted automation | Historical validation; workflows removed by owner direction | Prior SHA-pinned, read-only workflow runs passed pull-request and main events, including Node 22/24/26 consumer jobs. The owner later directed removal of both workflows because of their maintenance cost. Current quality verification is local through `pnpm validate`, `pnpm test:interactions`, and `pnpm test:consumer`; no hosted workflow is active. |
| Release readiness | Expanded evidence complete; updated owner sign-off pending | The [maintainer release checklist](../release/MAINTAINER-RELEASE-CHECKLIST.md) records approval of the original roadmap. GATES.md records that the newly verified structural expansion needs updated owner sign-off before treating release preparation as current. Version, artifact, release-note, rollback, and publication gates remain separate. No package is published by this change. |

## Open limitations and required actions

- Automated browser and axe coverage is Chromium-only. Firefox, WebKit, assistive-technology combinations, and physical touch devices are not independently verified.
- The packed fixture covers Astro static output and the pinned Tailwind/plugin versions. SSR/adapters, Astro 5/6/8, and alternate Tailwind versions remain unverified and are not claimed as supported.
- Tailwind's documented browser floor is recorded as framework guidance; every component has not been independently tested on every browser in that floor.
- The project owner approved the original 36-task roadmap on 2026-11-26. The additional three structural verification tasks are complete, but the owner has not yet reaffirmed the expanded readiness decision. Final release-specific versioning, artifact inspection, and change notes remain required. This work does not authorize npm publication or a distribution-tag change.

These limitations remain visible requirements, not waived acceptance measures. Hosted workflow evidence is historical; the expanded owner decision remains pending in GATES.md.
