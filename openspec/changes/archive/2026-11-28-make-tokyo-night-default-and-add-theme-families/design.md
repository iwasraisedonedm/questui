## Decisions

- Use the single token manifest for the default ID, dark/light native schemes, and all semantic palette values. Use a low-specificity root selector so any explicit named selector still wins. Keep the existing Night and Day IDs and expose old green as classic dark. Preserve the Catppuccin legacy ID and give its established palette an explicit Mocha ID.
- Use upstream family backgrounds and adapt semantic ink/edge colors to meet the existing contrast gate. Do not copy editor syntax styling into web controls.
- Store only the docs palette ID. Restore it before body rendering and validate it against known palettes. Preview-specific choices remain isolated. The script-free catalog entry deliberately renders the default without storage or networking. CSS and the registry require none of the docs preference code.
- Use the new default only when a registry project has no saved theme; never replace a saved named theme on add, update, migrate, or rollback.
