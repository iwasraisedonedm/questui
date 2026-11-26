# Production Readiness Closeout

**Evidence reviewed:** 2026-11-26
**Change:** `production-ready-tui-component-library`
**State:** OpenSpec complete at 36/36. The project owner approved the production-readiness roadmap on 2026-11-26; preparing a versioned release is the next action. Publication remains separate.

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
| CI usefulness and safety | Pass | The SHA-pinned, read-only workflow passed on both the pull-request event ([run 45861316903](https://github.com/iwasraisedonedm/tui-components/actions/runs/45861316903)) and push to `main` ([run 45861577072](https://github.com/iwasraisedonedm/tui-components/actions/runs/45861577072)) after the deterministic accessibility-scan fix. Each run passed the docs/browser job and Node 22/24/26 consumer matrix. Static review confirms no secrets, agent execution, or publishing steps. Matrix cache-save collisions produced non-blocking annotations on an earlier successful run; all quality jobs completed successfully. |
| Release readiness | Roadmap approved; release preparation next | The [maintainer release checklist](../release/MAINTAINER-RELEASE-CHECKLIST.md) records the owner’s 2026-11-26 approval, assigns versioned release preparation as the next action, and retains final version, artifact, release-note, rollback, and publication gates. No package is published by this change. |

## Open limitations and required actions

- Automated browser and axe coverage is Chromium-only. Firefox, WebKit, assistive-technology combinations, and physical touch devices are not independently verified.
- The packed fixture covers Astro static output and the pinned Tailwind/plugin versions. SSR/adapters, Astro 5/6/8, and alternate Tailwind versions remain unverified and are not claimed as supported.
- Tailwind's documented browser floor is recorded as framework guidance; every component has not been independently tested on every browser in that floor.
- The project owner approved the production-readiness roadmap on 2026-11-26 and authorized preparation of a versioned release record. Final release-specific versioning, artifact inspection, and change notes remain required. This work does not authorize npm publication or a distribution-tag change.

These limitations are visible requirements, not waived acceptance measures. Hosted workflow evidence and the maintainer decision are recorded in the completed OpenSpec checklist.
