# TermCN in quesTUI

The [TermCN collection](https://questui-git-main-questiclessss.vercel.app/catalog/termcn/) puts the pinned [registry crosswalk](../../../../docs/references/TERMCN-CROSSWALK.md) and [example crosswalk](../../../../docs/references/TERMCN-EXAMPLES.tsv) in one browsable catalog. Ink and OpenTUI versions point to the same canonical Astro component, block, or pattern. Existing recipes and screenshots are linked instead of re-published. Theme and renderer infrastructure is documented as an adaptation, not presented as a second installed runtime.

The AI Session Workbench is an original installable composition. It uses quesTUI chat, diff and tool-approval primitives; supports bounded local reply playback with model presets and Stop; and renders a real preview of the approved fixture. It never contacts a model, executes a tool, or writes a file. Reply text and counts are fixtures, not tokenization or model output.

Two gaps that previously only had inline demos now have standalone source: the time-zone **Wall Clock** and the **Recoverable Read** with bounded retries and reset.
