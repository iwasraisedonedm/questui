# Studio layout collection

These are original TUI arrangements inspired by the public [shadcn Studio block catalog](https://shadcnstudio.com/blocks). No upstream source, paid assets, account, templates, package, visual branding or fixture copy are included. The public category names below are for navigation and comparison, not a claim to re-create individual vendor blocks or provide all advertised backend behaviors. The vendor’s free filter repeats blocks from the other families and is not an independent layout category.

- **100 installable entries** across marketing, application, commerce, data and bento/motion families. Multiple entries may deliberately compose one archetype with different content contracts or layout modes; they are not 100 unrelated codebases.
- Built on the canonical Astro components; square borders and the Tokyo Night default. Canvas / panel / raised surfaces carry hierarchy. A double workspace rail is reserved for selected workbenches, with the 1.5px region and 1px seams; ordinary marketing uses simple linework.
- Native links, disclosures, form labels, and table semantics follow the [ARIA practices contract](../../design/ACCESSIBILITY.md). One bounded animation is decorative and respects reduced motion. The visual diagrams have legible alternate text or structured compact counterparts.
- Authentic state only. Booking, auth, consent, upload, checkout, maps, calls, editing, exports and persistence need caller-owned routes or services where applicable. No simulated credentials, payment, messaging, map service or saved operation. Table priority is a keyboard- and touch-readable order, not drag-and-drop. Paged records are intentional instead of infinite scrolling. The draft editor is plain text with no persistence. The workflow can inspect supplied topology; it is not a workflow engine.

## Use

Browse the [studio atlas](/blocks/studio-atlas/) in the docs app, or take an individual entry:

```sh
pnpm build
pnpm tui add block/studio-hero-console --target /path/to/astro-site --registry apps/docs/dist/r --diff
```

Read the file plan, then repeat with `--apply`. Use the generated theme entry, not a parallel organization palette. Installable blocks render truthful empty states until callers pass input. The previews carry synthetic data separately and do not install it.

```astro
---
import StudioHero from '../components/tui/blocks/studio-hero-console.astro';
---
<StudioHero
  statement="Make the handoff visible."
  actions={[{ label: 'Review the workflow', href: '/workflow/' }]}
  facts={[{ key: 'Scope', value: 'Read only' }]}
/>
```

Supply data on the server where possible. Disconnected forms use an inactive fieldset and no form action; only a configured same-origin POST renders a form. Supply redacted snapshots rather than secrets as content. Fixture navigation uses internal links; no endpoint is contacted on render.

## Public category crosswalk

Each category maps to the current registry/preview block slugs below. These matches are native layout analogues, not ports. The public catalog and counts can change.

### marketing

| Public family | TUI selectors |
| --- | --- |
| hero section | `block/studio-hero-console`, `block/studio-hero-overview`, `block/studio-hero-release`, `block/studio-hero-evidence` |
| features section | `block/studio-feature-ledger`, `block/studio-feature-spotlight` |
| pricing component | `block/studio-pricing-bands`, `block/studio-pricing-compare` |
| testimonials component | `block/studio-quote-lead`, `block/studio-quote-grid` |
| social proof | `block/studio-proof-highlights` |
| portfolio | `block/studio-portfolio-showcase`, `block/studio-portfolio-index` |
| team section | `block/studio-team-roster` |
| cta section | `block/studio-cta-terminal` |
| logo cloud | `block/studio-partner-matrix` |
| faq component | `block/studio-faq-rail` |
| gallery component | `block/studio-gallery-contact-sheet` |
| blog component | `block/studio-blog-edition`, `block/studio-blog-archive` |
| about us block | `block/studio-about-milestones` |
| contact us block | `block/studio-contact-brief` |
| download | `block/studio-download-manifest` |
| timeline component | `block/studio-timeline-handoffs` |
| navbar component | `block/studio-navbar-index` |
| footer component | `block/studio-footer-directory` |
| login page | `block/studio-access-sign-in` |
| register | `block/studio-access-registration` |
| forgot password | `block/studio-access-forgot` |
| reset password | `block/studio-access-reset` |
| verify email | `block/studio-access-verify` |
| two factor authentication | `block/studio-access-second-factor` |
| app integration | `block/studio-integration-directory` |
| cookies consent | `block/studio-consent-review` |
| ai chat bubble | `block/studio-assistant-message` |
| compare | `block/studio-marketing-compare` |
| error block | `block/studio-error-routing` |
| user schedule | `block/studio-schedule-options` |
| video call component | `block/studio-call-briefing` |
| waitlist component | `block/studio-waitlist-brief` |

### applications

| Public family | TUI selectors |
| --- | --- |
| dashboard shell | `block/studio-dashboard-mission` |
| application shell | `block/studio-application-frame` |
| application block | `block/studio-application-review` |
| event calendar | `block/studio-calendar-agenda` |
| kanban app | `block/studio-queue-lanes` |
| charts component | `block/studio-chart-reading`, `block/studio-chart-compare` |
| gantt chart | `block/studio-gantt-release` |
| widgets component | `block/studio-widgets-deck` |
| statistics component | `block/studio-stats-ledger` |
| dashboard dialog | `block/studio-dialog-review` |
| dashboard dropdown | `block/studio-dropdown-routes` |
| multi step form | `block/studio-form-intake` |
| dashboard sidebar | `block/studio-sidebar-operations` |
| dashboard header | `block/studio-header-context` |
| dashboard footer | `block/studio-footer-status` |
| card nav | `block/studio-nav-card-deck` |
| form layout | `block/studio-form-owner` |
| account settings | `block/studio-account-controls` |
| file upload | `block/studio-upload-intake` |
| onboarding feed | `block/studio-onboarding-checkpoints` |
| empty state | `block/studio-empty-recovery` |
| inbox app | `block/studio-inbox-triage` |
| workflow builder | `block/studio-workflow-topology` |
| map blocks | `block/studio-location-ledger` |
| multi view | `block/studio-views-by-task` |
| text editor | `block/studio-editor-review` |

### commerce

| Public family | TUI selectors |
| --- | --- |
| product overview | `block/studio-product-specimen` |
| product quick view | `block/studio-product-quick-inspect` |
| product category | `block/studio-category-directory` |
| product list | `block/studio-product-listing` |
| shopping cart | `block/studio-basket-review` |
| offer modal | `block/studio-offer-detail` |
| checkout page | `block/studio-checkout-handoff` |
| product reviews | `block/studio-product-review-ledger` |
| order summary | `block/studio-order-state` |
| category filter | `block/studio-category-routes` |
| mega footer | `block/studio-store-footer` |
| gift card | `block/studio-gift-card-details` |
| announcement banner | `block/studio-announcement-rail` |

### data tables

| Public family | TUI selectors |
| --- | --- |
| datatable example | `block/studio-table-records` |
| datatable advanced | `block/studio-table-inspector` |
| datatable columns | `block/studio-table-columns` |
| datatable drag and drop | `block/studio-table-priority` |
| datatable editing | `block/studio-table-edit-review` |
| datatable expansion | `block/studio-table-expanded` |
| datatable filtering | `block/studio-table-filtered` |
| datatable grouping | `block/studio-table-grouped` |
| datatable export | `block/studio-table-export` |
| datatable infinite scroll | `block/studio-table-paged` |

### bento & motion

| Public family | TUI selectors |
| --- | --- |
| bento grid | `block/studio-bento-spotlight`, `block/studio-bento-triptych`, `block/studio-bento-split`, `block/studio-bento-story` |
| bento cards | `block/studio-bento-artifact`, `block/studio-bento-facts`, `block/studio-bento-message` |
| animated | `block/studio-motion-status`, `block/studio-motion-reveal`, `block/studio-motion-action` |
