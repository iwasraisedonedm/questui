# Terminal source installation and migration

Use the package for a normal dependency (a verified local tarball or separately verified release). Use the built registry when the consumer intentionally owns copied Astro source. Registry entries include the complete local component module closure and a single theme bundle. Local import paths are rewritten to installed targets, not reused from the provider tree. The public registry slugs, including `idelayout`, do not change.

## Upgrade from the previous project name

For package installs, replace the dependency with the verified `questui` tarball and update Astro imports and CSS import paths to `questui`. For shadcn clients, configure `@questui` to point to the new registry. Item names and installed source paths are unchanged; reviewed source-managed apps can update from a matching provider build without reinstalling the design system.

## Before installing

Use an authorized, pinned provider checkout and build it with its actual package manager. The local registry folder is `apps/docs/dist/r`. Requirements: a consumer with Astro 7, Tailwind CSS 4, and configured Tailwind Vite support. This workflow does not install dependencies, read or ship credentials, download files, fetch remote fixtures, or execute source scripts in the target. Only use a verified local registry from the provider.

```sh
# From the canonical provider checkout, after its build:
pnpm tui doctor --target /path/to/consumer
pnpm tui init --target /path/to/consumer --registry apps/docs/dist/r --diff
pnpm tui init --target /path/to/consumer --registry apps/docs/dist/r --apply
pnpm tui add frame --target /path/to/consumer --registry apps/docs/dist/r --apply
pnpm tui add command-palette --target /path/to/consumer --registry apps/docs/dist/r --apply
pnpm tui add widgets --target /path/to/consumer --registry apps/docs/dist/r --apply
pnpm tui add operations-dashboard --target /path/to/consumer --registry apps/docs/dist/r --apply
```

Preview is the default; `--dry-run` is explicit. `--diff` prints before/after lines for managed changes. Apply requires `--apply`. Import `TuiTheme.astro` and the installed components by their local paths. The wrapper imports the shared stylesheet and reads its managed theme JSON. For example, in a target Astro page:

```astro
---
import TuiTheme from '../components/tui/TuiTheme.astro';
import Dashboard from '../components/tui/OperationsDashboardExample.astro';
---
<TuiTheme><Dashboard /></TuiTheme>
```

`theme list` and `theme apply nord --target … --apply` select a preset. Fresh installs use `tokyo-night-dark`; existing ledger selections are retained. Theme selection only updates the managed theme JSON and its ledger entry. Your edits to copied components stay intact and remain visible in `audit`. A missing wrapper or changed theme JSON stops the switch. `tokens validate` and `tokens generate --apply` use the existing canonical provider generator, never a consumer-owned generator.

## Existing applications, updates and rollback

`migrate [ITEM]` copies the verified pieces alongside your layout. It deliberately does not rewrite business code or silently replace imports. Switch one layout at a time to the new wrapper, checking links, data, focus and semantics before retiring the old styles. Use the library's existing CSS and component semantics rather than duplicating a theme map.

`audit` and `doctor` report project compatibility and managed-file drift. Run `update --registry … --diff` against the next trusted provider build, review the plan, then rerun with `--apply`. A conflicting unmanaged destination, changed managed file, symlink or escaping target is rejected. There is no force-write option. Reconcile project code explicitly; keep any previous user version in Git.

`.tui-install.json` tracks digests and the last reversible generated transaction. `rollback --target …` previews that transaction; add `--apply` to restore it. If the latest transaction changed only the theme JSON, rollback restores just that preset even when copied components were edited. Editing the theme JSON blocks that undo. Reapplying the same preset does not replace the undo snapshot. Updates and other rollbacks retain the full drift check. No unrelated user files are edited. Obsolete previously managed files are not pruned automatically. Do not delete or edit the ledger to bypass conflict checks.

Run `node scripts/verify-registry-workflow.mjs` after the docs build. It exercises fresh, partial and repeated source installs, theme selection, incompatibility, dirty files, dry-run diff, update/rollback, traversal, symbolic links, remote dependency rejection and an isolated consumer Astro build.

## Discover before installing

Use pnpm tui search QUERY --kind block --registry apps/docs/dist/r to search named items, or pnpm tui inspect block/service-health --registry apps/docs/dist/r for a specific entry. Both are read-only and do not require a target. Inspect lists managed paths and registry dependencies without dumping source. The [infrastructure starter](../../templates/infrastructure-console/README.md) demonstrates a separate consumer.

## Reference: Service Inventory

In the docs app, open **Flagships → Infrastructure console → Service Inventory**. The [inventory](../../apps/docs/src/components/flagships/ServiceInventory.astro) and [service details](../../apps/docs/src/components/flagships/ServiceDetails.astro) are app-owned code built from nine existing registry items: `badge`, `bar-chart`, `button`, `input`, `key-value`, `section-frame`, `select`, `service-topology`, and `table`. No new block is required.

Use the same pattern for a consumer: install those items with `pnpm tui add ITEM --target … --registry apps/docs/dist/r --apply`; use local imports under `src/components/tui`, wrap the page in `TuiTheme.astro`, and supply your own data. The reference uses synthetic records only. The compact, muted chart band sums the complete snapshot and exposes exact counts in a data disclosure. It shares one framed surface with the filter toolbar and records; the table takes visual priority. The connected dashboard arrangement is informed by [Monospace Design TUI](https://github.com/coreyt/monospace-design-tui/blob/866322e8a4d799686b76f390cfb28ce80c6c3bef/dev/designer/examples/screens/dashboard-system-monitor/ascii.txt); no upstream assets or implementation are used. Search and status filter either the compact table or the cards, and the URL retains the selected view and filters. Only an explicit view switch fades, and reduced motion disables that effect. The chart, unfiltered table and all seven static URLs work without JavaScript. Keep actual operational data out of publicly built files.

A service record shows its direct dependencies and the services that depend on it, both in linked text and a static dependency map. Arrow direction is from the caller to the dependency. This uses the same snapshot as the table, not live telemetry or a recursive impact analysis.

The [Infrastructure Console starter](../../templates/infrastructure-console/README.md) scaffolds this same composition at `/services/` next to overview, settings, and incidents. The inventory files and data belong to the app; the registry only manages their TUI dependencies. After building the registry, run `node scripts/verify-service-inventory-consumer.mjs` to build the starter and verify all nine static routes without a package import.
