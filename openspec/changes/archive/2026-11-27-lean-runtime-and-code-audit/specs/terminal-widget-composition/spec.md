## ADDED Requirements

### Requirement: Build interactive detail on demand
The enhanced table and calendar SHALL avoid creating inactive editor controls and unopened date grids while keeping their native static fallbacks.

#### Scenario: Edit a single DataGrid value
- **WHEN** a table renders with editable rows and the user activates an edit trigger
- **THEN** only the active editor is mounted with its accessible label and native constraints
- **AND** saving or cancelling removes it while preserving focus and caller-owned commit semantics

#### Scenario: Open a DatePicker
- **WHEN** a user visits a page without opening the optional calendar
- **THEN** the native date input is usable and the auxiliary grid has no day controls
- **AND** opening it renders the existing bounded roving calendar and selected state
