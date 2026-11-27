# Flagship workbenches

Open /flagships/ after starting the docs app. These are functional reference compositions of the existing TUI blocks and components, not screenshots or connected products.

| Workbench | Routes | Tested workflow and ownership |
|---|---|---|
| Infrastructure console | /flagships/infrastructure/ and /flagships/infrastructure/incidents/ | Bookmarkable views; keyboard search, empty-result recovery, exact zero and missing observations, independent incident history. Caller owns snapshots and upstream authorization. |
| Multi-agent workspace | /flagships/agents/ | Four recorded workers, dependency order, trace filters, local review checklist, and context budgets. Nothing approves or runs a model, tool, or agent. |
| API workbench | /flagships/api/ | Select from recorded success, empty and unavailable responses. All response details are inspectable offline; no URL entry, credentials or network dispatch. |

The Section 05 [advanced workbench](../../apps/docs/src/pages/advanced/index.astro) demonstrates optional row groups and bulk selection within filtered results, plus text/level filtering of captured output. It does not edit a data source or attach a terminal process. Existing ungrouped, nonsearchable behavior remains the default.

Section 06's [infrastructure starter](../../templates/infrastructure-console/README.md) builds separately from the docs app. It owns direct routes and caller data while installing four block dependencies through the existing local workflow. Other application templates remain separate.

Section 07's read-only registry commands work without a target project:

    pnpm tui search infrastructure --kind block --registry apps/docs/dist/r
    pnpm tui inspect block/service-health --registry apps/docs/dist/r

Search prints matching metadata. Inspect prints the selected entry's dependencies and managed paths, not the source content. Neither command supports apply.

Verification:

    pnpm validate
    pnpm exec playwright test tests/reference-app/flagship-workbenches.spec.mjs tests/reference-app/operations-console.spec.mjs
    pnpm test:registry-workflow
    node scripts/verify-infrastructure-starter.mjs

No live providers, production deployment, external publishing or whole-catalog accessibility certification is implied.
