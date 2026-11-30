# Application starters

The library has eleven independent Astro/Tailwind apps. Ten have an overview and a primary task route; Publication covers eleven page types and a static journal. All use the same canonical theme, blocks and verified local registry. No server/hosting, accounts, credentials, provider calls or live data are included.

| Starter | CLI name | Second route | Task |
|---|---|---|---|
| Infrastructure Console | infrastructure-console | /incidents/, /services/ | Filter service inventory and open static records, apply or discard settings, and review incidents |
| AI Operations | ai-operations | /review/ | Inspect workers and context budgets, then review a recorded handoff |
| Developer Workbench | developer-workbench | /requests/ | Jump by keyboard to captured build output, recorded responses, or local draft review |
| SaaS Administration | saas-administration | /billing/ | Filter workspace members and review billing and access status |
| Analytics Platform | analytics-platform | /quality/ | Compare measurements, including actual zero and missing data, and review quality findings |
| Terminal Agency Website | terminal-agency-website | /inquiry/ | Explore sample offers and review a local brief without sending it |
| Documentation Portal | documentation-portal | /reference/ | Find guides and inspect local reference and release information |
| Security Operations | security-operations | /controls/ | Review defensive fixtures and an audit trail without scanning or changing access |
| CRM Workspace | crm-workspace | /follow-up/ | Filter sample accounts and review a local follow-up draft |
| Publication Site | publication | /services/, /blog/[slug]/ and related routes | Choose from 25 site layouts and replace the sample content |
| Workflow Automation | workflow-automation | /review/ | Inspect recorded runs and review notes without executing anything |

The docs site lists all eleven at /starters/. The three original priority starters retain their source directories. Seven task starters are deterministically generated from the catalog and shared layout so the installer rules and fixture types do not drift. All outputs are ordinary source files. Refer to [Astro's TypeScript guide](https://docs.astro.build/en/guides/typescript/) for component-derived prop types in the generated fixture modules.

## Build a standalone starter

From the provider checkout:

    pnpm tui starter list
    pnpm tui starter create analytics-platform --out /path/to/new-app
    pnpm tui starter create analytics-platform --out /path/to/new-app --apply

The first two commands write nothing. Apply creates a new directory, refusing to replace any existing directory, file or symlink. It neither installs dependencies nor runs the app. Use the new app's generated README to review and apply each named block install against the verified local registry. Install the app's pinned dependencies and run pnpm build or pnpm dev from that directory. Templates assume an app root; adjust route links when serving from a non-root base.

The installer owns only its managed files. Route source, editable fixture modules and any replacement authorized backend remain with the consuming app. To undo an install use the existing local rollback mechanism; the scaffold cannot roll back or remove user files.

## Verify

    pnpm validate
    node scripts/verify-application-starters.mjs --browser

The test scaffolds all eleven into distinct temporary directories, proves that dry runs write nothing and repeat generation does not overwrite, copies verified local registry entries, type-checks the seven generated starters, builds each starter's static routes and verifies page source remains unchanged. With `--browser`, it checks each overview and primary detail route at 320px in Chromium. The Infrastructure Console's [Service Inventory checks](../components/CONSUMER-WORKFLOW.md#reference-service-inventory) separately cover its inventory and six service records. Targeted checks also cover local drafts, record filtering and review checklists. This is a local runtime proof, not production or universal accessibility certification.
