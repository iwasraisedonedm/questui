# Flagship workbenches

Open /flagships/ after starting the docs app. These are functional reference compositions of the existing TUI blocks and components, not screenshots or connected products. The gallery distinguishes live examples from the separate installable [starter catalog](APPLICATION-STARTERS.md).

| Workbench | Routes | Tested workflow and ownership |
|---|---|---|
| Infrastructure console | /flagships/infrastructure/ and /flagships/infrastructure/incidents/ | Bookmarkable views; keyboard search, empty-result recovery, exact zero and missing observations; validate, stage, review, apply or discard replica changes; independent incident history; staged worker execution policy with cross-field validation. Applied values reset on reload; nothing contacts a provider. |
| Multi-agent workspace | /flagships/agents/ | Four recorded workers, dependency order, trace filters, local review checklist, and context budgets. Nothing approves or runs a model, tool, or agent. |
| Analytics workspace | /flagships/analytics/ | Compare reported sessions, distinguish zero from missing data, filter sources and work through a local checklist. Shares the Analytics Platform starter fixtures. |
| API workbench | /flagships/api/ | Select from recorded success, empty and unavailable responses. All response details are inspectable offline; no URL entry, credentials or network dispatch. |

The Section 05 [advanced workbench](../../apps/docs/src/pages/advanced/index.astro) demonstrates optional row groups and bulk selection within filtered results, plus text/level filtering of captured output. It does not edit a data source or attach a terminal process. Existing ungrouped, nonsearchable behavior remains the default for the affected variants. The Infrastructure Console uses optional DataGrid editors to keep drafts separate from applied fixture values. No data source is written. DataGrid can also pin its first data column and size individual columns through keyboard range controls, keeping horizontal scroll in the named table region. On narrow tables the sticky region is capped to leave other columns reachable. ResizablePane can save just its chosen width percentage in [same-origin browser storage](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage) when a caller supplies a unique persistence key; reset restores the documented initial value. At narrow widths the panes stack without deleting the remembered desktop split.

Section 06 now has all three priority starters, each an independent Astro/Tailwind application with direct routes:

| Starter | Routes | Boundaries |
|---|---|---|
| [Infrastructure console](../../templates/infrastructure-console/README.md) | /, /incidents/, /services/ and linked service records | Service snapshot, measured and unreported values, incident records, searchable inventory |
| [AI Operations](../../templates/ai-operations/README.md) | / and /review/ | Recorded workers, token budgets and a local review checklist, not model execution or approval |
| [Developer Workbench](../../templates/developer-workbench/README.md) | / and /requests/ | Recorded changes, local log search, mock API facts and a draft with no dispatch |

Each starter owns routes and synthetic data, then installs UI dependencies through the verified local registry. The seven additional starters are now covered in the [complete application starter catalog](APPLICATION-STARTERS.md).

Section 07's read-only registry commands work without a target project:

    pnpm tui search infrastructure --kind block --registry apps/docs/dist/r
    pnpm tui inspect block/service-health --registry apps/docs/dist/r

Search prints matching metadata. Inspect prints the selected entry's dependencies and managed paths, not the source content. Neither command supports apply.

Verification:

    pnpm validate
    pnpm exec playwright test tests/reference-app/flagship-workbenches.spec.mjs tests/reference-app/operations-console.spec.mjs
    pnpm test:registry-workflow
    node scripts/verify-infrastructure-starter.mjs
    node scripts/verify-application-starters.mjs --browser

No live providers, production deployment, external publishing or whole-catalog accessibility certification is implied.
