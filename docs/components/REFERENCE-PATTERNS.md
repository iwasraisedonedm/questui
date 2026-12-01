# Reference patterns

Open `/reference-patterns/` in the docs site to try the components. The examples are original Astro compositions using quesTUI's semantic tokens, square frames and native controls where appropriate. They are not upstream packages or new standalone package exports.

The gallery contains 600 matched versions: 155 from 9ui and 445 from UIAble. The [source ledger](reference-coverage.csv) records distinct upstream IDs, preview anchors, individual screenshots and applicable registry files. Additional non-matched studies are not included in that count. Entries not inspected and built remain pending.

The 9ui inventory is pinned to `ae5f53d181b0fd0a63198b8f52adfd621f317361`. UIAble examples were matched to named public render records. Samples use local data and do not perform account changes, send messages or call outside services.

## Verification and handoff

Run `pnpm build` and open the Astro docs preview. Compare the `/reference-patterns.json` endpoint with the ledger, confirm each affected screenshot and registry URL, and check changed keyboard interactions and responsive layouts. Preserve existing demo anchors.

Deliver updates through a checked pull request to the canonical GitHub repository. A downloadable copy should use the repository paths as written here, not be the only location of the changes. GitHub's source archive provides the same project tree as the verified commit.
