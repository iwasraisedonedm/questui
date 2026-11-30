# Terminal workbenches

Seven independent Astro screens with preview data supplied by the docs app, not by the registry. Each composes canonical components in the same rail / task / inspector layout.

| Install slug (after `block/`) | Main input | Local behavior |
| --- | --- | --- |
| `workbench-repository-review` | `repository`, `files`, `checks`, `summary` | Native directory disclosures and patch anchors; expand individual diffs without JavaScript. |
| `workbench-run-log` | `runs`, `run` | Stage readout, local text/severity filtering, and caller-supplied artifact destinations. |
| `workbench-agent-run` | `run` | Ordered evidence, expandable tool details, recorded decisions, changed files and token usage. |
| `workbench-release-rollback` | `environments`, `history`, `gates`, `rollback` | Environment revisions, deployment history, gates, and a disclosure for a candidate rollback target. |
| `workbench-versioned-docs` | `projects`, `versions`, `breadcrumbs`, `navigation`, `article`, `searchHref` | Project/version links, directory disclosures and an outline that jumps to article sections. |
| `workbench-access-audit` | `scope`, `matrix`, `changes`, `events` | Read-only matrix, policy diff and audit events. |
| `workbench-keyboard-command` | `groups`, `hints` | Search dialog with keyboard navigation and Escape, plus a visible linked directory that works without JavaScript. No page-wide shortcut. |

## Install one workbench

From this repository, build the docs registry, then plan the copy into an existing Astro project. Read the file diff, then repeat with `--apply` instead of `--diff`.

```sh
pnpm build
pnpm tui add block/workbench-repository-review --target /path/to/astro-site --registry apps/docs/dist/r --diff
```

Use the single registry-owned theme entry as described in the [AI coding guide](AI-CODING-GUIDE.md). The install ships the block, its shared layout and the actual component dependency files. It does not pull in the other six screens or install React, Ink, or OpenTUI.

```astro
---
import ReviewDesk from '../components/tui/blocks/workbench-repository-review.astro';
---
<ReviewDesk
  id="release-notes-review"
  repository={{ branch: 'release/12' }}
  files={[{
    path: 'docs/operations.md',
    lines: [{ kind: 'add', number: 70, text: 'Escalate after the third failed attempt.' }],
  }]}
  checks={[{ name: 'Build', state: 'Passed', detail: 'Build #482' }]}
/>
```

## Integration boundaries

- Optional data omitted from a screen produces a labeled empty state. No fixture values, sample success results, fake rollback controls, or background requests ship to consumers.
- Pass redacted, bounded snapshots, not raw production log streams, credentials, unpublished diffs, or hidden secrets. Astro renders supplied content into HTML, including content inside closed disclosures. The host owns data access, auth, retention and writes; links to host review routes must be safe to visit with a GET.
- Browse links accept same-origin root-relative paths and same-document fragments. Unsafe values do not become actionable links. Docs sections are escaped text/code; use native server-side content composition in the host for rich or untrusted Markdown rather than injecting raw HTML.
- Repository and documentation blocks accept an optional unique HTML ID prefix. The suffixes `-file-0` and `-section-0` follow input order; stable prefixed anchors require a stable order. Without a prefix, anchors still work within each render.
- The outer workbench uses the canonical two 2px rails with a 2px gap; the primary region uses 1.5px, and connected panes have one 1px seam. The desktop layout follows DOM order without CSS reordering; embedded and narrow widths use a stacked layout. Search is locally enhanced; the command directory and recorded log text remain available without scripts. The same semantic theme tokens apply on every screen.

Inspiration: [TermCN components](https://www.termcn.dev/docs/components) for terminal workflows, [shadcn sidebar blocks](https://ui.shadcn.com/blocks/sidebar) for page-level navigation, and [Tuimorphic](https://tuimorphic.com/docs) for web presentation. The code is Astro-native and does not borrow upstream runtime or styles.
