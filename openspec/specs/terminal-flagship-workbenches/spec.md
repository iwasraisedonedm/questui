# terminal-flagship-workbenches Specification

## Purpose

Specify working offline reference applications, advanced data interactions, staged configuration, and independent starter acceptance without coupling consumers to the docs site or a live provider.

## Requirements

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

### Requirement: Opt-in pane and grid sizing
ResizablePane SHALL only access browser persistence when a valid caller-provided key is present. It SHALL restore an in-range stored width and provide a keyboard-accessible reset. At narrow widths it SHALL keep content reachable without losing that remembered width. DataGrid SHALL allow opt-in keyboard sizing and pinning without introducing document overflow.

#### Scenario: A user returns to a saved pane and resizes a column
- **WHEN** a page reloads with a valid saved percentage and the user adjusts one grid column
- **THEN** the matching pane restores independently, and resizing preserves the other column widths and local table scroll

### Requirement: Priority application starters
In addition to infrastructure, the project SHALL provide independent AI Operations and Developer Workbench apps built from verified registry entries. Each SHALL expose two direct routes, preserve caller-owned page source and omit live operations.

#### Scenario: A consumer installs a starter
- **WHEN** the consumer installs the starter's named registry entries and builds its standalone app
- **THEN** both routes render with their own caller data and real current-route navigation

### Requirement: Complete standalone starter catalog
The project SHALL expose the ten named application templates. Each SHALL have two directly addressable routes, isolated synthetic data and verified local registry dependencies. The scaffold SHALL be no-write by default and SHALL refuse to replace an existing destination.

#### Scenario: A maintainer generates and builds a named app
- **WHEN** the maintainer previews creation, then explicitly generates and installs the app's named local registry entries
- **THEN** both routes render with native active-route navigation while installer-owned files remain separate from caller-owned pages

### Requirement: Inline editing and explicit staged review
DataGrid SHALL keep editors opt-in per non-grouped column and use native text or numeric controls. An invalid or canceled edit SHALL leave the displayed value unchanged. An accepted edit SHALL retain focus on the edited row and column after sorting, or return focus to search if the row no longer matches. The Infrastructure Console SHALL stage edits separately from applied values and provide explicit apply and discard without remote requests.

#### Scenario: An operator reviews edited replica counts
- **WHEN** the operator saves a valid count and opens the review
- **THEN** the console shows the applied and staged values separately
- **AND** apply changes the local fixture while discard restores the previous applied value

### Requirement: Staged multi-field configuration
A reusable staged form SHALL validate native text, number and select fields plus synchronous caller rules, and SHALL show only changed values before applying. Keep editing SHALL preserve the draft, discard SHALL restore the last applied values, and a canceled apply SHALL NOT change the local baseline. The Infrastructure Console worker policy SHALL demonstrate a validated multi-field update with no request or rollout dispatch.

#### Scenario: An operator reviews a complete worker policy
- **WHEN** the operator enters an invalid field combination and requests review
- **THEN** the first invalid field receives focus and the review remains closed
- **AND** after correction, apply updates the recorded policy locally while discard restores the latest applied values

### Requirement: Offline service inventory composition

The infrastructure workbench SHALL expose a searchable inventory and statically addressable service records composed from existing registry components. It SHALL distinguish a measured zero from missing telemetry and SHALL NOT query or mutate live services.

#### Scenario: Operator drills into a filtered result

- **WHEN** a reader combines status and text filters and opens a matching service
- **THEN** the detail route displays the selected service, ownership and recorded information
- **AND** browser Back restores the filter state
- **AND** with JavaScript disabled, the unfiltered inventory and all detail links remain available

#### Scenario: Consumer adopts the composition

- **WHEN** the app is built in a standalone Astro consumer with the named copied-source registry items
- **THEN** the inventory and detail routes compile without the package or the provider's workspace aliases

### Requirement: Service inventory snapshot chart and views

The inventory SHALL present an accurately labeled status chart of the complete snapshot with accessible exact counts, a native compact table, and an optional card view using the same service data. The chart and all table record links SHALL be available without JavaScript. At narrow sizes the table SHALL scroll locally and be keyboard reachable.

#### Scenario: Operator switches the view of filtered records
- **WHEN** an operator filters records, changes the view, opens a record and returns with browser Back
- **THEN** the view and filters are restored and the status chart still reflects the entire snapshot
- **AND** the operator can switch views without waiting for animation or losing focus on the view control

#### Scenario: Reader prefers reduced motion
- **WHEN** an operator disables motion via system preference
- **THEN** the view switch is immediate and communicates the same visible content without animation

### Requirement: Connected service inventory hierarchy

The Service Inventory SHALL render a compact summary and filter toolbar as consecutive bands within the records workspace. The table SHALL be its primary surface, with a single rule between adjacent regions and readable, end-aligned numeric values.

#### Scenario: Operator scans the inventory

- **WHEN** the inventory displays the default table view
- **THEN** the full-snapshot chart occupies a short, subdued band with exact counts
- **AND** actionable links and focus retain accent emphasis without relying on color to communicate status
- **AND** summary and filters wrap on narrow screens while the table scrolls locally

### Requirement: Service detail dependency map

A service detail SHALL expose only its direct dependencies and direct dependents from the same snapshot, with native links to those records and a static text equivalent of the diagram's direction. An isolated service SHALL use an empty state instead of a diagram. The diagram SHALL scroll locally at narrow widths, with keyboard access.

#### Scenario: Operator inspects Event ingest

- **WHEN** the operator opens Event ingest in the docs or Infrastructure Console starter
- **THEN** it lists Queue worker as a dependency and Edge gateway and Report export as dependents
- **AND** the diagram points each arrow from the depending service to its dependency and excludes unrelated or transitive services
- **AND** the map, text and record links remain available without JavaScript

### Requirement: Discoverable composed examples

The documentation SHALL provide a gallery of runnable composed examples separate from the installable starter recipes. The gallery SHALL state the task and main UI patterns for each showcased example.

#### Scenario: Reader explores the analytics composition

- **WHEN** a reader follows Examples from the documentation home and opens the analytics workspace
- **THEN** the page shows a session chart, a filterable sources table, and a local report review
- **AND** it distinguishes measured zero from a missing observation and inherits the selected site palette
- **AND** the reader can find the corresponding standalone starter without changing any installed files

### Requirement: Copy-and-own composed widget recipes

The documentation SHALL present at least 50 distinct widget recipes, retaining the original five collections of ten. Each recipe SHALL have a rendered preview of a distinct job and an install path in the local registry. Recipes SHALL use canonical semantic theme tokens and caller-owned typed inputs, provide a deliberate empty state and not require a live provider. Any native interaction SHALL remain locally scoped.

#### Scenario: Consumer installs a service health recipe

- **WHEN** an Astro and Tailwind consumer applies the service health recipe from the local registry
- **THEN** the recipe, shared frame, theme, and declared primitives are available as local source
- **AND** its status labels and dependency direction are readable using native HTML and the selected palette
- **AND** the consumer supplies their own records instead of receiving fixture data
