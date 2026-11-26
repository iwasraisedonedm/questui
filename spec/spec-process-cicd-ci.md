---
title: CI Workflow Specification - Package and Documentation Quality Gates
version: 1.0
date_created: 2026-11-25
last_updated: 2026-11-26
owner: TUI Components maintainers
tags: [process, cicd, github-actions, quality, astro, pnpm]
---

## Workflow Overview

**Purpose**: Catch docs, package, interaction/accessibility, catalog, and packed-consumer regressions before changes merge to the default branch.
**Trigger Events**: Pull requests targeting `main`; pushes to `main`.
**Target Environments**: GitHub-hosted Linux runner; no deployment environment.

## Execution Flow Diagram

```mermaid
graph TD
    A[Pull request to main or push to main] --> B[Prepare repository, dependencies, and Chromium]
    B --> C[Check and build package/docs]
    C --> D[Run interaction and accessibility checks]
    D --> E[Verify README, registry, previews, screenshots]
    E --> F[Success]
    A --> X[Prepare Node 22, 24, and 26 jobs]
    X --> Y[Pack package and build isolated Astro consumer]
    Y --> F
    C --> H[Failure]
    D --> H
    E --> H
    Y --> H
```

## Jobs & Dependencies

| Job | Purpose | Dependencies | Execution Context |
|---|---|---|---|
| Docs, catalog, and browser checks | Run Astro diagnostics, production builds, Chromium component and reference-console workflows, accessibility checks, and component inventory/catalog verifiers | None; steps run sequentially | Ubuntu; Node 24; read-only repository access |
| Packed consumer on Node 22/24/26 | Build the package archive, install it outside workspace aliases, and produce a static Astro consumer build on each supported LTS line | Independent Node matrix | Ubuntu; Astro 7.4.13 and Tailwind 4.3.5 fixture; read-only repository access |

## Requirements Matrix

### Functional Requirements

| ID | Requirement | Priority | Acceptance Criteria |
|---|---|---|---|
| REQ-001 | Validate proposed changes before merge | High | Pull requests targeting `main` receive a status that succeeds only when every configured step passes. Repository branch-protection settings determine whether that status is required for merging. |
| REQ-002 | Validate the default branch after merge | High | Pushes to `main` run the same checks. |
| REQ-003 | Detect source and generated catalog drift | High | The registry verifier confirms documented exports and generated registry entries; catalog verifiers confirm component previews and screenshots. |
| REQ-004 | Avoid stale duplicate runs | Medium | A newer run for the same pull request or branch cancels the older run. |
| REQ-005 | Fail clearly on a broken gate | High | A failed step stops later steps and identifies the failing quality area in the Actions run. |
| REQ-006 | Verify behavior in rendered production output | High | Component keyboard/state behavior, operations-console workflows/responsive layouts, accessibility, and reduced-motion checks pass; docs output is built once and reused for browser checks. |
| REQ-007 | Verify the package as a consumer dependency | High | A real `.tgz` is installed in a temporary project outside workspace aliases and produces static Astro output with components, styles, and theme tokens. |
| REQ-008 | Exercise supported Node LTS lines | High | The packed-consumer fixture succeeds on Node 22, 24, and 26. |

### Security Requirements

| ID | Requirement | Constraint |
|---|---|---|
| SEC-001 | Use least-privilege repository access | Read-only contents permission; no secrets, deployment credentials, or write token permissions. |
| SEC-002 | Keep untrusted PR execution unprivileged | Use ordinary pull-request events; do not use privileged pull-request-target execution or evaluate PR metadata as shell code. |
| SEC-003 | Pin external workflow actions | Action references resolve to verified full commit SHAs, with the upstream release recorded in a comment. |
| SEC-004 | Preserve source integrity | Checkout does not retain GitHub credentials for later steps. |
| SEC-005 | Keep jobs unprivileged and free of publishing capability | Both jobs use read-only contents access, standard `pull_request`/`push` events, no secrets, no publication, and no AI-agent actions. |

### Performance Requirements

| ID | Metric | Target | Measurement Method |
|---|---|---|---|
| PERF-001 | Redundant CI work | One active run per pull request or branch | Confirm concurrency cancels superseded runs. |
| PERF-002 | Dependency setup | Reuse cached pnpm store when valid | Review setup step cache-hit and elapsed-time output. |
| PERF-003 | Quality job duration | At most 15 minutes | Job timeout; review actual Actions duration before expanding browser or theme coverage. |
| PERF-004 | Consumer matrix duration | At most 10 minutes per runtime | Job timeout; reuse the pnpm store cache and inspect actual setup/build duration. |

## Input/Output Contracts

### Inputs

- Pull request targeting `main`, or a push to `main`.
- Repository source, package manifests, workspace lockfile, docs, registry manifest, screenshot assets, Playwright suite, and isolated consumer fixture.
- No user-supplied workflow inputs or secrets.

### Outputs

- One status result per quality job and per supported Node fixture entry: success or failure.
- No package, documentation, or deployment artifact is published or uploaded.

### Secrets & Variables

| Type | Name | Purpose | Scope |
|---|---|---|---|
| Secret | None | No external credential is required. | None |
| Variable | None | Workflow behavior is defined by repository state. | None |

## Execution Constraints

### Runtime Constraints

- **Timeout**: 15 minutes for the quality/browser job; 10 minutes per packed-consumer matrix job.
- **Concurrency**: One active run per pull request or branch; newer runs cancel obsolete runs.
- **Resource Limits**: Standard GitHub-hosted Linux runner.

### Environmental Constraints

- **Runner Requirements**: Linux, supported Node.js runtime, repository-pinned pnpm version.
- **Network Access**: Dependency installation only.
- **Permissions**: Read access to repository contents; no deployment or publication permission.

## Error Handling Strategy

| Error Type | Response | Recovery Action |
|---|---|---|
| Dependency or lockfile failure | Stop before source checks | Update the manifest and lockfile together, then rerun CI. |
| Astro check failure | Mark the quality job failed | Fix component or docs diagnostics and rerun. |
| Build failure | Mark the quality job failed | Fix the package or docs build and rerun. |
| Registry/catalog mismatch | Mark the corresponding integrity step failed | Reconcile source exports, documentation, generated routes, previews, or screenshots. |
| Browser installation or interaction failure | Mark the quality job failed | Inspect Playwright/browser output, reproduce with the documented local setup, and correct behavior or fixture. |
| Packed archive or consumer failure | Mark the corresponding Node matrix job failed | Inspect tarball contents, peer requirements, import path, styles, and consumer output; adjust the support contract only with passing evidence. |
| Timeout or runner failure | Mark the run unsuccessful | Inspect the failed step and rerun after correcting the environment or runtime cause. |

## Quality Gates

| Gate | Criteria | Bypass Conditions |
|---|---|---|
| Astro and docs diagnostics | `pnpm check` exits successfully | None defined by this workflow. |
| Package and docs build | Both build targets complete successfully | None defined by this workflow. |
| Registry integrity | README inventory and built registry match package sources | None defined by this workflow. |
| Component catalog integrity | All exported components have the expected previews and valid screenshots | None defined by this workflow. |
| Interaction/accessibility behavior | Configured production Chromium behavior, axe, focus/target, and reduced-motion checks pass | None defined by this workflow. |
| Packed consumer matrix | The actual package archive installs and builds a static fixture on Node 22, 24, and 26 | None defined by this workflow. |

## Monitoring & Observability

- **Success Rate**: Visible through the workflow status on each pull request and default-branch run. Repository branch-protection settings are managed separately.
- **Execution Time**: Recorded by GitHub Actions; keep the quality job within 15 minutes and each matrix consumer within 10 minutes.
- **Resource Usage**: Use the built-in pnpm store cache; no external telemetry.
- **Alerting**: GitHub pull-request status and repository Actions interface only.

## Integration Points

| System | Integration Type | Data Exchange | SLA Requirements |
|---|---|---|---|
| GitHub repository | Source checkout and workflow status | Repository source and pass/fail result | No external SLA. |
| npm registry | Dependency retrieval | Public package metadata and tarballs | No workflow-specific SLA. |

No dependent workflows, deployment targets, or publication steps are defined.

## Edge Cases & Exceptions

| Scenario | Expected Behavior | Validation Method |
|---|---|---|
| Pull request targets a branch other than `main` | Workflow does not run | Inspect configured trigger scope. |
| Push targets a branch other than `main` | Workflow does not run | Inspect configured trigger scope. |
| New commit arrives while the same PR/branch run is active | Older run is cancelled | Inspect GitHub Actions concurrency outcome. |
| A component export is added without updating the registry or visual catalog | Relevant verifier fails | Add a controlled mismatch and confirm the verifier reports it. |
| Dependency lockfile is missing or inconsistent | Setup fails before checks | Confirm setup requires the repository lockfile and frozen install. |
| One supported Node LTS line fails the package fixture | That matrix entry fails the workflow | Reproduce on that runtime and fix the package or revise the support claim with evidence. |

## Validation Criteria

- **VLD-001**: A pull request to `main` starts the quality job and reports its result.
- **VLD-002**: A push to `main` starts the same quality job.
- **VLD-003**: Each existing project check and verifier exits successfully on the current default-branch source.
- **VLD-004**: The workflow uses only read-only repository access and no secrets.
- **VLD-005**: A superseded run is cancelled for the same PR or branch.
- **VLD-006**: Production interaction and accessibility checks pass after one docs build.
- **VLD-007**: The actual package archive builds the isolated static fixture on Node 22, 24, and 26.
- **VLD-008**: Workflow review confirms least privilege, pinned actions, ordinary PR events, and no agent or publication steps.

## Change Management

1. Update this behavior specification when triggers, gates, permissions, outputs, or failure behavior change.
2. Review workflow changes for runtime, permissions, action pinning, and maintenance cost.
3. Validate behavior on a pull request and review the run log before treating it as stable.
4. Add checks only when they detect a demonstrated failure mode at a reasonable recurring runtime cost.

## Version History

| Version | Date | Changes | Author |
|---|---|---|---|
| 1.0 | 2026-11-25 | Initial specification | Codex |
| 1.1 | 2026-11-26 | Add production-browser checks and packed-consumer Node LTS matrix; retain read-only, non-publishing scope. | Codex |

## Related Specifications

- [Production-ready TUI component library roadmap](../openspec/changes/production-ready-tui-component-library/proposal.md)
