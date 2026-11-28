## Decisions

- Reuse the same snapshot and derive incoming relationships from existing dependency IDs; keep arrows pointing from the depending service to its dependency. Exclude transitive, unrelated, and unstated links.
- Keep direct links visible and keyboard reachable, with explicit handling of either empty direction. Use the existing diagram's local scroll and native text disclosure; skip the plot for an isolated service.
- Keep the detail composition caller-owned in both the docs and the standalone starter. Use existing linework and theme tokens; do not add interactivity or modify the inventory overview.
