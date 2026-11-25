# Tasks

## 1. Acceptance Gates

- [x] 1.1 Add task-scoped gates for registry coverage, README inventory accuracy, and integration verification to `GATES.md` while preserving existing evidence; verify the ledger passes `gate-lint` before editing implementation files.

## 2. Component Registry

- [x] 2.1 Add a shared typed manifest and update the registry index and item routes to cover every package export; verify the production output contains an item for each exported component and the theme item while preserving the existing item shape and unknown-name 404 behavior.

## 3. Package README

- [x] 3.1 Document all exported components and all supported themes in `packages/ui/README.md` while retaining install and usage guidance; verify the names against `packages/ui/src/index.ts` and `packages/ui/src/theme.css`.

## 4. Integration Verification

- [x] 4.1 Verify `openspec validate complete-component-registry-and-readme --strict`, `pnpm check`, and `pnpm build` pass, and confirm all task-scoped gates are met.
