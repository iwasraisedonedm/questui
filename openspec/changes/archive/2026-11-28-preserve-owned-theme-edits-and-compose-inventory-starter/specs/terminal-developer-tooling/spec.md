## ADDED Requirements

### Requirement: Copy-owned theme transactions
Preset selection and theme-only undo SHALL leave unrelated copied-source bytes and tracked digests unchanged. Audit SHALL still report all managed drift. Operations that can affect other managed files SHALL keep full conflict checks.

#### Scenario: Changing a theme after editing a copied component
- **WHEN** a user edits a copied Button, applies an alternate preset, applies the same preset again, and rolls back
- **THEN** rollback restores the preceding preset without reverting or adopting the Button edit
- **AND** audit still reports the Button edit

#### Scenario: The managed theme configuration has a local conflict
- **WHEN** the user modifies the managed theme JSON outside the CLI
- **THEN** preset selection and rollback SHALL refuse to replace it

### Requirement: Standalone Infrastructure Console service inventory
The Infrastructure Console starter SHALL include an app-owned inventory and statically rendered detail records built from existing local registry sources, alongside its original overview and incidents pages.

#### Scenario: User follows a service record in the standalone starter
- **WHEN** a user scaffolds the starter, installs the listed registry sources and builds it without a package import
- **THEN** Services is discoverable from the console and each fixture has a direct link
- **AND** browser Back restores search and status while the records remain reachable without JavaScript
- **AND** a measured zero is distinct from a missing measurement
