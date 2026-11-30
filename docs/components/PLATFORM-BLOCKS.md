# Product platform blocks

A 84-entry expansion across seven product surfaces, built from 21 reusable Astro compositions. [ReUI’s public blocks catalog](https://reui.io/blocks) informs the product coverage. [Its component catalog](https://reui.io/components) informs which behaviors deserve to be real. No ReUI code, paid implementation, React, or new runtime dependency is included.

## Catalog map

| Workflow family | Installable workflow presets | What is composed |
| --- | --- | --- |
| Shell | Developer workspace, commerce admin, support, studio | Sidebar, current route, context, task links |
| Grid | File audit, directory, CRM, stock | Local filtering/sorting; appropriate grouping, pinned columns, sizing or local editing |
| Signals | Services, revenue, agent usage, quality | Stat cards, trends, breakdowns, optional heatmap, exact table values and provenance |
| Calendar | Events, bookings, shifts, appointments | Month, week, day and agenda with caller-supplied appointments |
| Roadmap | Release, onboarding, editorial, migration | Dated tasks, progress, dependencies, timeline |
| Board | Delivery, sales, content, incidents | Read-only Kanban lanes; exact totals, empty lanes |
| Form | Workspace setup, registration, notifications, publication | Native forms, optional stepper, server validation feedback, existing controls |
| Conversation | Copilot, agent review, support, research | Recorded thread, context meter, provenance, optional continuation |
| Catalog | Store, marketplace, digital, equipment | Product records, pricing and availability; optional server-owned GET filters |
| Order | Checkout review, cart, receipt, invoice | Line items, authoritative totals and optional native checkout handoff |
| Pricing | SaaS, services, support, usage | Plan cards and terms using native disclosures |
| Help | Help desk, product FAQ, incident recovery, booking | Grouped question/answer material and next destinations |
| Inspector | Audit, deployment, file, fulfillment | Detail pane, recorded state, timeline and evidence disclosures |
| Topology | Service dependencies, ingestion, digital twin, approval | Existing terminal flowchart, exact nodes and edges, state ledger |
| Profile | Account, customer, staff, partner | Identity, attributes and recent activity |
| Account recovery | Reset request, new password, email code, step-up | Native verified-input patterns behind host-owned endpoints |
| Conversion | Product CTA, how it works, contact, trial | Feature sequence and real destination links |
| Status | No results, blocked, pending, unavailable | Explicit states, next steps and caller facts |
| Product detail | Hardware, digital, rental, service | Details, specifications and local variant selection |
| Upload | Evidence, import, support, assets | Native file picker, optional attachments and same-origin multipart handoff |
| Comparison | Product, vendor, plan features, hosting | Semantic criteria matrix with explicit missing values |

Open `/blocks/platform-specimen/` in the docs app to see six patterns composed together. Its directory links to every individual route. The Blocks library supports category and text filtering; the directory and each install command are also accessible without those filters.

## Install and connect

```sh
pnpm tui add block/platform-file-audit --target /path/to/astro-project --registry apps/docs/dist/r --diff
# Apply after reviewing the source and dependency plan.
```

Each registry item installs its Astro wrapper, its composition and the transitive canonical dependencies it actually uses. Descriptions, fixture data and internal examples are not backend contracts. For example, a grid edit is local UI state, not a committed record update. The read-only board deliberately does not present a fake drag-to-save flow. Booking views do not reserve time, and a recorded conversation does not call a model.

Renderer inputs are supplied by the host. Forms are disabled without a trusted same-origin POST route; the host owns authentication, authorization, CSRF protection, validation and persistence. Checkout also requires real terms and the host must recalculate authoritative amounts before charging. Do not supply passwords or credit-card data as props. The text editor accepts plain text, not executable HTML. GET filter query handling belongs to the host; the static demo does not pretend to apply it.

This is frontend coverage, not one-for-one ReUI parity. It does not add a live map, multiplayer whiteboard, real-time twin, grid virtualization, remote mutations, rich-text editing engine, or full payment or chat backend. Existing editorial, auth, timeline, empty state and chart primitives remain available without duplicating them.
