# Journey atlas

The [Journey atlas](/blocks/journey-atlas/) is a batch of **150 installable Astro arrangements**, with five independently usable stages for each of 30 workflows. Five groups cover service delivery, customer requests, accounts, operations and records. Every stage has its own registry item and preview. Built from one composition and the existing component library, not 150 copies.

| Stage | Input | Behavior |
| --- | --- | --- |
| Choose | Options, included details, optional recommendation and destinations | A connected comparison grid. Only configured links are actionable. |
| Request | Named fields, optional initial values and host endpoint | A native POST form with native constraints if configured, disabled fields otherwise. |
| Track | Explicit stage states, reference, optional next step | Shows exactly the caller-supplied completion count. No local clicks advance status. |
| Review | Labels, saved values, optional edit links | A check-answers ledger; missing values are visible and edit links have specific names. |
| Hand off | Named outputs, responsible role and optional next route | A read-only packet; links do not grant access, transfer records, or send notices. |

## Install

From the built provider checkout, preview the installer plan, then use `--apply` to install:

```sh
pnpm tui add block/journey-consultation-choose --target <project> --registry apps/docs/dist/r --diff
```

Import the resulting file and provide options. Only fixture previews carry sample content.

```astro
---
import Choice from '../components/tui/blocks/journey-consultation-choose.astro';
---
<Choice choices={[
  { label:'Fit call', description:'Check one useful outcome', href:'/book/' },
  { label:'Written brief', description:'Describe the handoff', href:'/contact/' },
]} />
```

Routes are root-relative or same-document links; request actions must be root-relative. Supply only endpoints and links your app controls and intends to share. The caller owns authentication, authorization, CSRF validation, server-side field validation, storage and recording outcomes. An optional per-request `csrfToken` renders as the `csrf_token` field when the host owns the form. Do not embed a per-session token or personal record in a shared static build. The templates do not submit data, schedule sessions, grant access, place orders, or publish records themselves.

Two full-page compositions also join the [publication collection](../../templates/publication/README.md): **Service decision desk** and **Delivery runway**. Select `decision-desk` or `delivery-runway` for the `services` route. The first emphasizes choice and a visible next step. The second puts planned stages next to a deliverable packet and includes the existing service blueprint. Both retain the site's content and integration boundaries.

## Reference and conformance

[Tremor’s templates](https://blocks.tremor.so/templates) informed the grouping of progress, records, and supporting context. [GOV.UK’s task list](https://design-system.service.gov.uk/components/task-list/) and [check answers](https://design-system.service.gov.uk/patterns/check-answers/) informed explicit task status and edit links. [TermCN](https://www.termcn.dev/llms.txt), [Tuimorphic](https://tuimorphic.com/docs) and [WebTUI](https://webtui.ironclad.sh/) informed compact controls and linework. No source, themes, or runtime packages were imported from these references. Native controls, labels, focus and meanings follow the [accessibility contract](../../design/ACCESSIBILITY.md); records and status are not decorative color.
