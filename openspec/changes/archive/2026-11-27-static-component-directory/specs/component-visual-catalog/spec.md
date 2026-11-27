## ADDED Requirements

### Requirement: Static family browsing without legacy link loss
The docs SHALL offer a script-free directory and smaller static family routes while retaining the all-in-one component catalog and its component, API and usage fragment targets.

#### Scenario: Browse or follow a saved link
- **WHEN** a visitor opens the directory or follows a previously documented full-catalog fragment
- **THEN** the directory is usable without JavaScript and links to a build-time family page
- **AND** the family route renders its own previews and local API and usage anchors
- **AND** old full-catalog fragments remain valid without a redirect or JavaScript router
