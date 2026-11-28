## Decisions

- Reuse the existing ledger schema. A scoped undo requires a single saved theme file, different theme digests, identical item lists, and identical non-theme digest maps. A redundant preset selection does not change the ledger. Continue to reject conflicts on the managed theme JSON, and require the installed wrapper.
- Scaffold the same inventory data and composition as the docs, rewriting the known registry imports to local components. Emit app-owned Astro routes under /services/ with canonical links and no server runtime. Keep overview, incidents, and settings intact.
- Advertise the inventory entry route through the CLI, JSON catalog, and the existing read-only starter discovery. Service record URLs are derived from the fixture data at build time.
