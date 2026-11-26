---
title: CI Workflow Specification - Package and Documentation Quality Gates
version: 1.0
date_created: 2026-11-25
last_updated: 2026-11-25
owner: TUI Components maintainers
tags: [process, cicd, github-actions, quality, astro, pnpm]
---

## Workflow Overview

**Purpose**: Catch package, documentation, registry, and component-catalog regressions before changes merge to the default branch.
**Trigger Events**: Pull requests targeting `main`; pushes to `main`.
**Target Environments**: GitHub-hosted Linux runner; no deployment environment.

## Execution Flow Diagram

```mermaid
graph TD
    A[Pull request to main or push to main] --> B[Prepare repository and dependencies]
    B --> C[Check Astro components and docs]
    C --> D[Build package and docs site]
    D --> E[Verify README and built registry]
    E --> F[Verify component previews and screenshots]
    F --> G[Success]
    C --> H[Failure]
    D --> H
    E --> H
    F --> H
```

## Jobs & Dependencies

| Job | Purpose | Dependencies | Execution Context |
|---|---|---|---|
| Package and docs checks | Run project diagnostics, build outputs, and catalog integrity checks | None; steps run sequentially | Ubuntu; read-only repository access |

## Requirements Matrix

### Functional Requirements

| ID | Requirement | Priority | Acceptance Criteria |
|---|---|---|---|
| REQ-001 | Validate proposed changes before merge | High | Pull requests targeting `main` receive a status that succeeds only when every configured step passes. Repository branch-protection settings determine whether that status is required for merging. |
| REQ-002 | Validate the default branch after merge | High | Pushes to `main` run the same checks. |
| REQ-003 | Detect source and generated catalog drift | High | The registry verifier confirms documented exports and generated registry entries; catalog verifiers confirm component previews and screenshots. |
| REQ-004 | Avoid stale duplicate runs | Medium | A newer run for the same pull request or branch cancels the older run. |
| REQ-005 | Fail clearly on a broken gate | High | A failed step stops later steps and identifies the failing quality area in the Actions run. |

### Security Requirements

| ID | Requirement | Constraint |
|---|---|---|
| SEC-001 | Use least-privilege repository access | Read-only contents permission; no secrets, deployment credentials, or write token permissions. |
| SEC-002 | Keep untrusted PR execution unprivileged | Use ordinary pull-request events; do not use privileged pull-request-target execution or evaluate PR metadata as shell code. |
| SEC-003 | Pin external workflow actions | Action references resolve to verified full commit SHAs, with the upstream release recorded in a comment. |
| SEC-004 | Preserve source integrity | Checkout does not retain GitHub credentials for later steps. |

### Performance Requirements

| ID | Metric | Target | Measurement Method |
|---|---|---|---|
| PERF-001 | Redundant CI work | One active run per pull request or branch | Confirm concurrency cancels superseded runs. |
| PERF-002 | Dependency setup | Reuse cached pnpm store when valid | Review setup step cache-hit and elapsed-time output. |
| PERF-003 | Total runtime | No hard target until hosted-runner baseline is observed | Review GitHub Actions run duration before adding more jobs or checks. |

## Input/Output Contracts

### Inputs

- Pull request targeting `main`, or a push to `main`.
- Repository source, package manifests, workspace lockfile, docs, registry manifest, and component screenshot assets.
- No user-supplied workflow inputs or secrets.

### Outputs

- One status result for the quality job: success or failure.
- No package, documentation, or deployment artifact is published or uploaded.

### Secrets & Variables

| Type | Name | Purpose | Scope |
|---|---|---|---|
| Secret | None | No external credential is required. | None |
| Variable | None | Workflow behavior is defined by repository state. | None |

## Execution Constraints

### Runtime Constraints

- **Timeout**: 10 minutes for the quality job.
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
| Timeout or runner failure | Mark the run unsuccessful | Inspect the failed step and rerun after correcting the environment or runtime cause. |

## Quality Gates

| Gate | Criteria | Bypass Conditions |
|---|---|---|
| Astro and docs diagnostics | `pnpm check` exits successfully | None defined by this workflow. |
| Package and docs build | Both build targets complete successfully | None defined by this workflow. |
| Registry integrity | README inventory and built registry match package sources | None defined by this workflow. |
| Component catalog integrity | All exported components have the expected previews and valid screenshots | None defined by this workflow. |

## Monitoring & Observability

- **Success Rate**: Visible through the workflow status on each pull request and default-branch run. Repository branch-protection settings are managed separately.
- **Execution Time**: Recorded by GitHub Actions; review before expanding the workflow.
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

## Validation Criteria

- **VLD-001**: A pull request to `main` starts the quality job and reports its result.
- **VLD-002**: A push to `main` starts the same quality job.
- **VLD-003**: Each existing project check and verifier exits successfully on the current default-branch source.
- **VLD-004**: The workflow uses only read-only repository access and no secrets.
- **VLD-005**: A superseded run is cancelled for the same PR or branch.

## Change Management

1. Update this behavior specification when triggers, gates, permissions, outputs, or failure behavior change.
2. Review workflow changes for runtime, permissions, action pinning, and maintenance cost.
3. Validate behavior on a pull request and review the run log before treating it as stable.
4. Add checks only when they detect a demonstrated failure mode at a reasonable recurring runtime cost.

## Version History

| Version | Date | Changes | Author |
|---|---|---|---|
| 1.0 | 2026-11-25 | Initial specification | Codex |

## Related Specifications

- [Production-ready TUI component library roadmap](../openspec/changes/production-ready-tui-component-library/proposal.md)
