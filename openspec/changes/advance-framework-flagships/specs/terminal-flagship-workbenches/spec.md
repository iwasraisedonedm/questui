# Terminal flagship workbenches

## ADDED Requirements

### Requirement: Offline flagship compositions
The docs SHALL render infrastructure, agent, and API workbenches as native Astro routes using canonical TUI primitives. The infrastructure overview and incidents view SHALL have directly addressable routes. Fixtures SHALL NOT call remote services, tools or APIs.

#### Scenario: A user selects an API fixture
- **WHEN** a user loads a named fixture
- **THEN** its recorded status, headers and body are displayed without making a request

### Requirement: Opt-in advanced data and recorded-output behavior
Grouped DataGrid instances SHALL keep group ownership and sort within each group. Bulk selection SHALL operate on visible rows, remembering previously selected hidden rows. Searchable TerminalOutput SHALL filter recorded text and levels without running commands.

#### Scenario: Filtering changes while rows are selected
- **WHEN** a user filters a grouped grid then selects visible rows
- **THEN** the new action does not silently drop rows previously selected outside the current result

### Requirement: Local installation and discovery
An independent infrastructure starter SHALL build from the verified local registry with two routes. Discovery SHALL support local search and inspection without writing to a target project.

#### Scenario: A reader inspects a block profile
- **WHEN** a reader inspects a known block in the built registry
- **THEN** the tool reports the name, scope, dependencies and managed target files without writing
