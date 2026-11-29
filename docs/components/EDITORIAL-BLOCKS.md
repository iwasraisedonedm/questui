# Editorial blocks

[Chánh Đại’s portfolio](https://chanhdai.com/) is an editorial reference for the TUI library: compact identity, linked rows that share rules instead of floating cards, structured work history, and a restrained publication footer. The [lined blocks catalog](https://chanhdai.com/blocks) and [activity component](https://chanhdai.com/components/github-contributions) also informed this batch. The visual relationship is intentional; none of the original site's code, branding, assets, or personal data was copied.

## Patterns

| Registry selector | Use | Caller inputs |
| --- | --- | --- |
| `block/editorial-profile` | Start with identity and a compact facts and links directory. | `profile` with name, identity, optional monogram, status, facts and links. Choose `headingLevel={1}` on a standalone page; defaults to 2 for embedding. |
| `block/editorial-work-ledger` | Use framed rows for projects, roles, or releases. | `entries` with name and summary, plus optional period, link, state, details and tags. Details use native disclosure. |
| `block/editorial-activity` | Show exact reported activity, not fabricated metrics. | `columns`, `rows`, optional chart label and provenance link. Null is unknown, distinct from zero. The total sums finite cells under supplied columns only. |
| `block/editorial-colophon` | Close with publication provenance and related destinations. | `details` as labeled key/value pairs and optional links. |

All four accept title and description overrides. Omitted data renders an explicit empty state. The caller owns links, facts, time windows and publication data. The blocks do not load external APIs.

The [editorial specimen](/blocks/editorial-specimen/) composes the four as one continuous layout. It uses original, synthetic data and the canonical workspace double border, primary region stroke and single-width seams. The browser receives static HTML and CSS: Astro is used at build time only, with no React, Next.js, client framework, hydration, or JavaScript. Use the specimen for a full-page reference, or install one block and supply your own data.

```sh
pnpm tui add block/editorial-profile --target <project> --registry apps/docs/dist/r --diff
```

Review the plan before repeating with `--apply`. See the [consumer workflow](CONSUMER-WORKFLOW.md) for the copied-source registry. When using the repository's pinned library source directly, reuse the existing theme entry rather than installing a second copy.
