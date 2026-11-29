# Infrastructure console starter

A standalone Astro/Tailwind app with an overview, recorded incidents, and a searchable service inventory. The inventory table, status totals, and service records remain readable without JavaScript. Settings and inventory use synthetic data and never contact a remote service.

From the provider checkout, build the registry with `pnpm build`. Generate the starter into a new directory that does not exist:

```sh
TARGET=/absolute/path/to/new-console
pnpm tui starter create infrastructure-console --out "$TARGET"
pnpm tui starter create infrastructure-console --out "$TARGET" --apply

ITEMS='block/operations-shell block/service-health block/server-capacity block/incident-updates staged-form badge bar-chart button input key-value section-frame select service-topology table'
for item in $ITEMS; do
  pnpm tui add "$item" --target "$TARGET" --registry apps/docs/dist/r --diff
done

# Run only after reviewing the plans above.
for item in $ITEMS; do
  pnpm tui add "$item" --target "$TARGET" --registry apps/docs/dist/r --apply
done

# Optional: list or apply an alternative palette.
pnpm tui theme list
# pnpm tui theme apply rose-pine-dawn --target "$TARGET" --apply
cd "$TARGET"
pnpm install
pnpm build
pnpm dev
```

The no-write scaffold plan lists the files and local registry selectors. Review each install plan before running its matching `--apply` command. The default is Tokyo Night Night. Applying another preset affects the entire starter.

- `/`: service health, capacity, and local service settings.
- `/incidents/`: recorded infrastructure incidents.
- `/services/`: see status totals for the entire snapshot, then search or filter the compact table or cards. Each fixture has a bookmarkable `/services/<id>/` record with a dependency map and links to services on both sides of the relationship.

Edit `src/lib/service-inventory.ts` to change the inventory records. `src/components/services/` is the app-owned composition, and the copied primitives live in `src/components/tui/`. Registry updates check copied sources for conflicts. Theme selection and a theme-only rollback leave those customizations untouched. Do not put sensitive operational data into public static output.

## Reuse the settings workflow

Choose a service in **Service to configure**, update replicas or retry limit, and review the before/after values. Switching services preserves their separate drafts. Discard returns to the selected service's last applied baseline; reload resets the fixture.

`src/components/ServiceSettings.astro` is caller-owned. Its `tui-staged-form-apply` listener only updates the applied-values display. For a real backend, route a reviewed proposal through your own authenticated, server-validated submission and update the display only after success. Do not treat the local apply event as authorization or as a successful server write; use the cancelable `tui-staged-form-before-apply` hook to take ownership of submission. Keep credentials and provider requests outside this starter.

## Optional lean production CSS

Add `--lean-css` to both starter creation commands above. Install the same registry items, then run `TUI_CSS_PROFILE=lean pnpm build` in the generated project. Standard builds still load the full stylesheet, and the package's public styles are unchanged.

Lean mode is scoped to the verified starter source and registry selection. If a component is added, a source file changes, or the registry installation differs, the next build warns and uses the full stylesheet. Palette changes through the installer are allowed. Do not update the snapshot hash to silence a fallback; start from the full stylesheet for customized apps.

Provider verification: after building the source registry, run `node scripts/verify-infrastructure-starter.mjs --compare-css` to check the exact starter snapshot, emitted CSS size and fallback on an additional registry component.
