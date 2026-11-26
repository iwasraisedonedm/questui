# Maintainer Release Checklist

Use this checklist for each package version. The production-readiness roadmap does not publish a package or change a distribution tag. A maintainer assigned to the release owns each decision and records the evidence below before publishing.

## Release record

| Field | Release value |
|---|---|
| Package | `tui-components` |
| Proposed version | To be assigned by the release maintainer |
| Release owner | Named maintainer assigned by the project owner |
| Target publication date | To be assigned |
| Source commit and tag | Record immutable commit and matching version tag |
| Distribution tag | Record `latest` or an explicitly chosen prerelease tag |
| Sign-off state | Expanded 39-task production-readiness scope accepted 2026-11-26 under the owner's full-authority delegation; versioned release preparation authorized |

## Pre-release checklist

| Check | Owner | Required evidence |
|---|---|---|
| Select the version from the consumer-visible API change and follow semantic versioning. Confirm the package version, Git tag, and release notes agree. | Release maintainer | Proposed version, comparison range, and tag/version check |
| Reconfirm the Astro peer range, Node LTS lines, Tailwind/plugin versions, browser baseline, and static/SSR claim against the [supported environments matrix](../design/SUPPORTED-ENVIRONMENTS.md). | Release maintainer | Current official source review and passing packed-consumer matrix; list deviations explicitly |
| Run the repository acceptance checks from [Contributing](../../CONTRIBUTING.md), including the docs check/build, Chromium interaction/accessibility suite, package/README registry, preview/screenshot parity, and packed consumer on Node 22/24/26. | Release maintainer | Current local command output; hosted workflow URLs are historical because hosted workflows were removed by maintainer direction |
| Build the package CSS and inspect the exact `.tgz`; verify `package.json`, exports, `src/`, `dist/styles.css`, `theme.css`, and README are present and no workspace-only files are required. | Release maintainer | Tarball filename, `pnpm pack` listing, and `pnpm test:consumer` result against that artifact |
| Review the change notes for additions, behavior changes, compatibility changes, fixes, and known limitations in language useful to consumers. | Release maintainer | Approved release notes attached to the release record |
| Recheck generated package CSS against the 40 KiB raw / 9 KiB gzip budget and inspect generated client behavior when component runtime code changes. | Release maintainer | Raw/gzip measurements and built-script measurement or a note that scripts were unchanged |
| Confirm no credentials or publishing command are required by CI. Prepare publication through the maintainer's normal authenticated release process only after approval. | Release maintainer | Workflow review and publication run initiated by the authorized maintainer |

## Known limitations to review

- Package consumption is verified for Astro `>=7.4.13 <8`, with the fixture pinned to Astro 7.4.13, Tailwind CSS 4.3.5, and `@tailwindcss/vite` 4.3.5.
- The packed fixture proves Astro static output only. SSR and adapter combinations are not included in the current support claim.
- Automated interaction and axe checks run in Chromium; Firefox, WebKit, screen readers, and physical touch devices are not covered by the current audit. See [Component Accessibility Audit](../design/ACCESSIBILITY-AUDIT.md).
- Tailwind CSS v4 documents a Chrome 111, Safari 16.4, and Firefox 128 baseline. The package does not claim independent component-by-component testing on every browser in that matrix.
- Consumer-provided slot content, labels, links, and application workflows remain the consuming application's responsibility.

## Rollback and incident response

| Decision | Owner | Evidence/action |
|---|---|---|
| Pause promotion if CI, the packed artifact, or a release smoke check fails. | Release maintainer | Failed run, affected tag, and current package version |
| If a published version is defective, stop recommending that version and issue a corrected version under the correct semver level; do not replace an immutable version or move a distribution tag without a recorded decision. | Release maintainer | Incident note, affected versions, corrective change, and consumer communication |
| Verify the corrected artifact with the packed-consumer fixture before promoting it. | Release maintainer | Passing tarball install/build and release status |
| Decide whether a patch, deprecation notice, or other registry action is appropriate under the registry's current rules. | Project owner and release maintainer | Decision record and affected consumer guidance |

## Final maintainer decision

| Decision | Owner | Evidence |
|---|---|---|
| Production-readiness roadmap accepted for its documented scope. | Project maintainer | On 2026-11-26, the project owner explicitly approved readiness after reviewing the [production-readiness closeout](../design/PRODUCTION-READINESS-CLOSEOUT.md), including CI results and known limitations. The consumer tarball was built, installed, and verified by the packed-consumer fixture; release-specific versioning, tarball inspection, and release notes remain part of the next action. |
| Expanded 39-task roadmap accepted. | Project maintainer under owner-delegated authority | On 2026-11-26, the project owner instructed the agent to complete the recommended follow-up with full authority. After reviewing the complete OpenSpec contract, 23 passing Chromium checks, all 49 previews and screenshots, validated main specs, current size measurements, and packed-consumer results on Node 22.23.4, 24.22.3, and 26.13.1, the expanded readiness sign-off was recorded. Chromium-only, static-output, and assistive-technology limits remain documented. |
| Next release action authorized. | Project maintainer | [`0.2.0-preparation.md`](0.2.0-preparation.md) proposes version `0.2.0` and records remaining artifact, notes, rollback, and approval steps. No package publication, Git tag, or distribution-tag change is authorized by this roadmap sign-off. |

This roadmap sign-off accepts the expanded readiness evidence and authorizes preparation of a versioned release record. The release-specific checklist still requires final version/artifact matching, change notes, rollback readiness, and a separate explicit publication action.
