# Tasks

## 1. Acceptance Gates

- [x] 1.1 Add task-scoped completion gates to `GATES.md` for 45 isolated previews, screenshot parity, accessible catalog links, and integration; verify the ledger with `gate-lint` before implementation.

## 2. Canonical Component Previews

- [x] 2.1 Add isolated default previews for the seven typography/content components; verify each export has one uniquely identified preview using its documented default and deterministic content.
- [x] 2.2 Add isolated default previews for the nine action/status components; verify each export has one uniquely identified preview using its documented default and deterministic content.
- [x] 2.3 Add isolated default previews for the eleven form components; verify each export has one uniquely identified preview with minimal valid form data and documented defaults.
- [x] 2.4 Add isolated default previews for the twelve layout/navigation components; verify each export has one uniquely identified preview using deterministic content.
- [x] 2.5 Add isolated default previews for the six overlay/data components; verify each export has one uniquely identified preview with overlays closed and deterministic content.

## 3. Catalog Presentation

- [x] 3.1 Compose the five preview modules into the component catalog with one entry per export, component name, API and usage links, and accessible screenshot alternative text; verify all 45 exports are represented once.

## 4. Screenshots

- [x] 4.1 Capture one default dark-theme PNG for each component at the documented fixed viewport, save all 45 under the docs app's component screenshot directory, and display them in the catalog; verify one non-empty image per export and matching catalog links.
- [x] 4.2 Document the controlled Chrome/agent-browser capture procedure and add a repository verifier for preview, export, and screenshot parity; verify the procedure is reproducible and the verifier reports all 45 components.

## 5. Integration Verification

- [x] 5.1 Verify `openspec validate component-visual-catalog --strict`, `pnpm check`, and `pnpm build` pass; inspect the rendered catalog in Chrome and confirm all screenshot assets load and the task-scoped gates are met.
