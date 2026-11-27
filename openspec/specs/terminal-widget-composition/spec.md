# terminal-widget-composition Specification

## Purpose

Define the shared geometry, typography, state ownership, and verification required for composing semantic terminal-inspired widgets into portable workspaces.

## Requirements

### Requirement: Shared widget anatomy
The library SHALL provide documented composable frame, header, body and footer recipes using semantic theme roles and square geometry.
#### Scenario: Compose a workspace
- **WHEN** a consumer composes multiple widgets with the shared recipes
- **THEN** titles, content and actions remain independently identifiable and visually aligned
- **AND** arbitrary consumer content can wrap without being clipped

### Requirement: Connected panel seams
Connected panel groups SHALL render a single shared boundary between adjacent panels and preserve focus visibility.
#### Scenario: Responsive panel group
- **WHEN** a connected panel group changes from columns to stacked rows
- **THEN** shared boundaries remain single and content remains reachable without page-level horizontal overflow

#### Scenario: Wide viewport with a narrow workspace
- **WHEN** an opted-in group is embedded in a slot narrower than 44rem on a wide screen
- **THEN** the panes stack in DOM order with a single block-axis seam and native focus remains visible

### Requirement: Widget interaction ownership
Interactive widgets SHALL document owned state, change and commit semantics, keyboard scope and applicable unavailable states.
#### Scenario: Editing inside a workspace
- **WHEN** a user types or navigates in a focused text control
- **THEN** unrelated widget shortcuts do not consume its editing keys
- **AND** disabled controls do not perform actions

### Requirement: Integrated reference composition
The documentation SHALL demonstrate widget anatomy, connected layout, themes and density in a functional operations workspace.
#### Scenario: Change presentation
- **WHEN** a user changes the supported theme or density
- **THEN** the workspace updates consistently while retaining its local data and existing interactions

### Requirement: Normative universal design identity
The project SHALL maintain a normative contract defining compact monospace typography, square framing, shared linework, semantic roles, invariant interaction states, widget ownership and responsive degradation.
#### Scenario: Contributor designs a widget
- **WHEN** a contributor adds or migrates a widget
- **THEN** the contract identifies its visual family, anatomy, state and accessibility rules
- **AND** deviations require a documented reason rather than an undocumented local design

### Requirement: Distinct conformance evidence
The project SHALL distinguish static, runtime and rendered verification and SHALL NOT certify unexecuted checks.
#### Scenario: Geometry or behavior remains untested
- **WHEN** an implementation has only source evidence
- **THEN** its runtime and visual conformance remain pending

### Requirement: Explicit simulation commitment
The reference workspace SHALL record only confirmed local simulations, using the service captured when confirmation was requested.
#### Scenario: Dismiss a simulation
- **WHEN** the operator cancels the dialog or presses Escape
- **THEN** no record is added and focus returns to the action trigger

#### Scenario: Confirm a simulation
- **WHEN** the operator explicitly confirms the requested simulation
- **THEN** the workspace records exactly one local entry for the captured service, announces the result, and does not contact a service

### Requirement: Portable inset workbenches
Dashboard and agent workspaces SHALL use the same available-width seam ownership as the reference console, without adding a second outside frame or changing their public slots.
#### Scenario: Embed the workbench with its sidebar
- **WHEN** a host embeds either workspace in a narrow slot
- **THEN** sidebar and content stack in DOM order with a single block seam
- **AND** they switch to a single inline seam when the slot is wide enough
#### Scenario: Omit optional slots
- **WHEN** a caller omits navigation, agents, composer, footer or tools
- **THEN** the absent regions leave no empty track or redundant rule

### Requirement: Coordinated reference incident triage
The reference workspace SHALL provide an opt-in event scope for the current service. Service and severity filters SHALL preserve native control focus and expose current result counts.

#### Scenario: Inspect a service from an event
- **WHEN** a user activates an event's inspect button
- **THEN** the service selection, inspector and node output identify that event's service
- **AND** focus remains on the activating button and the severity and scope controls retain their values

#### Scenario: Combine severity and service scope
- **WHEN** a user scopes events to the selected service and chooses a severity
- **THEN** only matching events appear and a status reports the active service and result count
- **AND** if the intersection is empty, visible recovery instructions are available

#### Scenario: Embed the console at different widths
- **WHEN** the workspace is narrow or wide enough for two columns
- **THEN** the shell uses one block or inline seam respectively without reordering the sidebar and main content
- **AND** chrome uses the shared typography roles without shrinking meaning-bearing text below the metadata role

### Requirement: Readable terminal data and instrument states
Migrated instrumentation and terminal-data views SHALL preserve native semantics and public interfaces while consuming canonical geometry and type roles.

#### Scenario: An instrument has invalid or missing observations
- **WHEN** a view receives no valid measurements
- **THEN** it presents an explicit unavailable state rather than making up zero-valued measurements

#### Scenario: Data exceeds the available width
- **WHEN** a table or source payload cannot reflow without losing information
- **THEN** its named local region can be scrolled by keyboard and the exact values remain available

### Requirement: Caller-owned AI widget state
Migrated AI widgets SHALL present caller-supplied state and preserve native form behavior, events and escaping without executing tools or contacting a provider.

#### Scenario: An approval is nested or canceled
- **WHEN** a decision is activated in an inner widget or a caller cancels the decision event
- **THEN** the parent does not dispatch a second decision and cancellation leaves the original controls usable

#### Scenario: Token use exceeds or cannot be compared to the context limit
- **WHEN** a finite usage total exceeds a valid limit
- **THEN** the graphical meter stops at its limit while text shows the real usage and over-limit state
- **AND** an invalid usage total is unavailable and is not plotted as zero

### Requirement: Representative component specimens for the comprehensive design system
The workbench SHALL demonstrate all twelve design families with canonical tokens and shared recipes. The specimens SHALL distinguish controls and decorative marks, named text and data, available container width, and disclosure or modal keyboard behavior.

#### Scenario: A pane becomes narrow without changing the viewport
- **WHEN** the connected specimen is constrained below its layout breakpoint
- **THEN** one shared seam changes direction, the active control keeps focus, and reading order remains unchanged

#### Scenario: A measured zero and a missing observation coexist
- **WHEN** example rows include a real zero and a separate unreported observation
- **THEN** the exact zero remains available with its unit and the unreported observation is not plotted or reported as zero

### Requirement: Composite keyboard entry and exit
A changed composite SHALL document and verify its pattern-specific keyboard entry, exit, disabled states and distinction between focus and committed selection.

#### Scenario: Navigate the date grid without selecting
- **WHEN** the calendar opens with enabled dates and the user navigates by arrow key
- **THEN** only the active enabled day is a sequential tab stop inside the grid and the input value is unchanged
- **AND** Tab can leave the non-modal calendar and Escape restores focus to its trigger

#### Scenario: Open an unavailable date range
- **WHEN** the bounds cannot yield an enabled date
- **THEN** the grid exposes no day tab stop, provides a readable explanation, and remains dismissible

### Requirement: Optional application panes
Admin and IDE layouts SHALL use available-width connected seams and SHALL NOT render tracks or seams for absent slots.

#### Scenario: Narrow or partial composition
- **WHEN** an application shell has missing optional slots or is embedded in a narrow host
- **THEN** only supplied panes are present in logical DOM order and every adjoining edge has one visible seam

### Requirement: Scoped rendered and support claims
The design contract SHALL identify static Astro builds as the verified baseline and SHALL distinguish focused browser evidence from untested environments.

#### Scenario: Verify focus near overlapping surfaces
- **WHEN** a changed composition uses sticky or overlay chrome
- **THEN** the relevant browser fixture verifies that the focused control is not fully covered and dismissal restores focus when required
- **AND** verification claims distinguish static output, real browser runs, and configurations or devices not exercised

### Requirement: Semantic calendar selection
DatePicker SHALL expose its selected day as the selection of a grid cell, not as a pressed button. The native date input remains the source of the selected value.

#### Scenario: Move focus away from a selected date
- **WHEN** the user moves keyboard focus from the selected day to another day without activation
- **THEN** the prior grid cell remains selected and the input does not change
- **AND** an empty value leaves the grid without a selected cell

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
