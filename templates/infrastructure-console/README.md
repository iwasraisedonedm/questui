# Infrastructure console starter

A standalone Astro/Tailwind project with direct overview and incidents routes native status filtering, and service settings you can review, apply, or discard. It uses four registry blocks and the shared StagedForm component, without a dependency on the docs app. The data is synthetic; attach your own authorized services separately. The starter never calls remote services.

1. Copy this directory to a new location outside the provider checkout.
2. Build the provider with pnpm build. From there, run the commands below, replacing TARGET with the copied directory and reviewing the default dry run before adding --apply to each command.

    pnpm tui add block/operations-shell --target TARGET --registry apps/docs/dist/r --diff
    pnpm tui add block/service-health --target TARGET --registry apps/docs/dist/r --diff
    pnpm tui add block/server-capacity --target TARGET --registry apps/docs/dist/r --diff
    pnpm tui add block/incident-updates --target TARGET --registry apps/docs/dist/r --diff
    pnpm tui add staged-form --target TARGET --registry apps/docs/dist/r --diff

3. From the copied directory, install its pinned dependencies with pnpm install and run pnpm build or pnpm dev.

The local workflow manages only its installed TUI files. The application's pages, routes, data and dependencies belong to you. The installer rollback reverses its latest managed transaction; it does not revert your page changes.


## Reuse the settings workflow

Choose a service in **Service to configure**, update replicas or retry limit, and review the before/after values. Switching services preserves their separate drafts. Discard returns to the selected service's last applied baseline; reload resets the fixture.

`src/components/ServiceSettings.astro` is caller-owned. Its `tui-staged-form-apply` listener only updates the applied-values display. For a real backend, route a reviewed proposal through your own authenticated, server-validated submission and update the display only after success. Do not treat the local apply event as authorization or as a successful server write; use the cancelable `tui-staged-form-before-apply` hook to take ownership of submission. Keep credentials and provider requests outside this starter.
