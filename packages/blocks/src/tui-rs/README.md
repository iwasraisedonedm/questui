# tui-rs in quesTUI

The [tui-rs catalog](https://questui-git-main-questiclessss.vercel.app/catalog/tui-rs/) covers all 16 entries under [tui-rs v0.19.0 examples](https://github.com/fdehau/tui-rs/tree/a05fd4595956676404e9edb94f8532bfea1669ea/examples), counting the multi-file demo as one. Six original Astro/Tailwind v4 recipes implement Classic Dashboard, Responsive Layout, Custom Widget, Centered Popup, User Input and Panic Recovery. Ten more entries link to existing native Ratatui counterparts, with a separate source reference per entry.

The dashboard, history, recovery and maps use deterministic local fixtures. The Rust source, terminal backends, panic hooks and terminal modes are not imported. The recovery example contains a malformed local fixture and does not throw a global error. All new recipes ship with an individually rendered screenshot and copyable source.
