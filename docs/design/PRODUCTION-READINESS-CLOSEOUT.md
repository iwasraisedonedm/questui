# Production Readiness Closeout

**Evidence reviewed:** 2026-11-26
**Change:** `production-ready-tui-component-library`
**State:** Technical checks are passing locally; hosted pull-request CI and maintainer sign-off remain open.

## Acceptance evidence

| Acceptance area | Result | Evidence |
|---|---|---|
| Public API, README, registry, previews, screenshots | Pass | 49 exports and nine themes; registry, preview, and screenshot verifiers pass. |
| Astro diagnostics and static docs/package build | Pass | `pnpm check` reports 0 errors, warnings, or hints; `pnpm build` produces four static docs routes. |
| Interaction and accessibility behavior | Pass for the documented automated scope | `pnpm test:interactions`: 21 Chromium checks pass, including component behavior, the operations console, nine-theme axe checks, focus/target sizing, and reduced motion. See the [accessibility audit](ACCESSIBILITY-AUDIT.md) for limits. |
| Nine-theme design coherence | Pass for measured/rendered scope | Theme contrast review covers all nine themes; browser checks cover token changes, state, focus, and console composition across all nine themes. Dark/light compositions have visual review. |
| Responsive reference application | Pass for named viewports | Automated console coverage includes 320, 390, 768, and 1280 CSS-pixel widths; search, empty recovery, selection, event filter, theme, action feedback, and horizontal table navigation are covered. |
| Packed package consumption | Pass for local fixture evidence | `pnpm test:consumer` builds an actual tarball in an isolated Astro 7.4.13/Tailwind 4.3.5 static consumer. Local evidence covers Node 22.23.4, 24.22.3, and 26.13.1; the clean-checkout rerun passed on Node 26.13.1. |
| Compatibility scope | Pass with a deliberately narrow contract | Astro `>=7.4.13 <8`, Tailwind/plugin 4.3.5, Node 22/24/26, and static output are recorded in [Supported Environments](SUPPORTED-ENVIRONMENTS.md). Unverified combinations are listed there. |
| Runtime and size | Pass | Built package CSS: 35,019 bytes raw / 7,851 gzip. Largest docs-route inline behavior: 3,791 gzip bytes on `/components/`; other routes: 942 bytes or less. These are within the 40 KiB / 9 KiB CSS and 4 KiB per-route limits. |
| Contributor workflow | Pass in a fresh checkout | At commit `3462fc2`, `pnpm install --frozen-lockfile`, `pnpm check`, `pnpm build`, `pnpm test:interactions`, `pnpm test:consumer`, registry/preview/screenshot verifiers, strict OpenSpec validation, and `git diff --check` all passed. |
| CI usefulness and safety | Local review passes; hosted evidence pending | Workflow is SHA-pinned, read-only, uses ordinary PR/push triggers, and contains no secrets, agent execution, or publishing. A successful GitHub pull-request run is still required for OpenSpec task 5.4. |
| Release readiness | Checklist prepared; owner decision pending | The [maintainer release checklist](../release/MAINTAINER-RELEASE-CHECKLIST.md) records versioning, compatibility, tarball, change-note, size, rollback, ownership, and sign-off requirements. No package is published by this change. |

## Open limitations and required actions

- GitHub-hosted pull-request CI must complete successfully on this branch before task 5.4 can be checked off. Local workflow validation is not a substitute for hosted-run evidence.
- Automated browser and axe coverage is Chromium-only. Firefox, WebKit, assistive-technology combinations, and physical touch devices are not independently verified.
- The packed fixture covers Astro static output and the pinned Tailwind/plugin versions. SSR/adapters, Astro 5/6/8, and alternate Tailwind versions remain unverified and are not claimed as supported.
- Tailwind's documented browser floor is recorded as framework guidance; every component has not been independently tested on every browser in that floor.
- A project maintainer must review this evidence and record the production-readiness decision and next release action. This work does not authorize npm publication or a distribution-tag change.

These limitations are visible requirements, not waived acceptance measures. The hosted workflow result and maintainer decision are tracked separately in the OpenSpec checklist.
