# Infrastructure console starter

A standalone Astro/Tailwind project with direct overview and incidents routes and native status filtering. It uses the same four registry blocks as the docs flagship, without a dependency on the docs app. The data is synthetic; attach your own authorized services separately. The starter never calls remote services.

1. Copy this directory to a new location outside the provider checkout.
2. Build the provider with pnpm build. From there, run the commands below, replacing TARGET with the copied directory and reviewing the default dry run before adding --apply to each command.

    pnpm tui add block/operations-shell --target TARGET --registry apps/docs/dist/r --diff
    pnpm tui add block/service-health --target TARGET --registry apps/docs/dist/r --diff
    pnpm tui add block/server-capacity --target TARGET --registry apps/docs/dist/r --diff
    pnpm tui add block/incident-updates --target TARGET --registry apps/docs/dist/r --diff

3. From the copied directory, install its pinned dependencies with pnpm install and run pnpm build or pnpm dev.

The local workflow manages only its installed TUI files. The application's pages, routes, data and dependencies belong to you. The installer rollback reverses its latest managed transaction; it does not revert your page changes.
