# Accessibility contract: ARIA Authoring Practices

Accessibility has the same authority as the visual design contract. Terminal styling does not change the behavior people expect from a web control. Start with native HTML. Use ARIA only to supply semantics and state that HTML cannot provide; a role is a promise to implement the corresponding behavior.

## Authority

- [Patterns](https://www.w3.org/WAI/ARIA/apg/patterns/): choose the closest pattern and document behavior, roles and state.
- [Practices](https://www.w3.org/WAI/ARIA/apg/practices/): apply keyboard, focus, accessible names, landmarks, table/grid and range guidance.
- [Index](https://www.w3.org/WAI/ARIA/apg/example-index/): find the right pattern, example, role or property; do not use the name of an API export as proof of its semantics.
- [About](https://www.w3.org/WAI/ARIA/apg/about/) and [Read Me First](https://www.w3.org/WAI/ARIA/apg/practices/read-me-first/): the APG is non-normative implementation guidance. Examples are not production code or a certification.
- [WCAG 2.2](https://www.w3.org/TR/WCAG22/) is the outcome target at AA; [ARIA in HTML](https://www.w3.org/TR/html-aria/) constrains which ARIA may be used on native elements.

- [WAI-ARIA 1.2](https://www.w3.org/TR/wai-aria-1.2/) specifies the role, state, property and ownership semantics when native HTML is insufficient. Do not treat an APG widget name or a React Aria prop as a role to copy.

## Required for components, blocks, widgets, and page compositions

1. Preserve native semantics: actual links, buttons, inputs, form labels, fieldsets, tables, headings, `details` and `dialog`. CSS Grid is a layout mechanism, not an ARIA grid. A website menu of links is navigation or a disclosure, not a desktop `menu`. A native disclosure does not need a second role or hand-maintained expanded state.
2. If a composite is needed, specify its [keyboard interface](https://www.w3.org/WAI/ARIA/apg/practices/keyboard-interface/) and entry/exit, movement, activation, disabled behavior, and focus restoration. Use one tab stop for each eligible composite; choose roving tabindex or active descendant according to its pattern. Do not intercept browser navigation, native text editing, IME composition, or keys outside the owning widget. Keep focus, selection, expansion and current location distinct.
3. Provide an accessible name and, where useful, a description. Prefer visible labels, with icon-only controls intentionally named. IDs must be unique per page and references must resolve across repeated instances. Never hide a focused element or leave it inside an inaccessible subtree.
4. Modal dialogs name their purpose, move focus inside, constrain Tab, support Escape, provide a visible exit, and return focus to the invoker or a documented logical destination. Destructive alert dialogs initially focus the safer choice. A non-modal popup does not trap Tab.
5. Announce significant changes without moving focus unnecessarily. Use polite status for routine feedback and alerts sparingly for urgent changes. Visual lines, ASCII, colors, and motion do not carry state alone. Graphs need their values/relationships in text or data; controls need usable names.
6. Verify the actual composition: DOM and landmarks, native fallback when intentionally supported, viewport reflow, focus and target visibility, contrast across palettes and interaction states, reduced motion, and forced colors. Use the same theme, square framing, and spacing rules; do not use appearance to stand in for semantics.

## Pattern map

| Surface | Contract |
| --- | --- |
| Button, Toggle, Switch, Checkbox, Radio, native select | Use native control semantics and input conventions. Use pressed/checked/current only for the state they mean. |
| Accordion, Collapsible, Menu, DirectoryTree | Native disclosure where headings or links open content. Only claim accordion/menu/tree keyboard semantics when implemented as those composites. |
| Tabs | One selected enabled tab and one entry tab stop when usable. Name the panel with its tab. Left/Right, Home/End; default automatically activates locally rendered panels. Without enhancement, show ordinary sections instead. |
| ComboBox | Editable list autocomplete. DOM focus stays in the input, active descendant follows an exposed enabled option, Enter commits, Escape restores the previous committed value, Tab exits. Home/End in the text field edit the text. The non-script control is a native select. |
| TreeView | For supported nested lists/disclosures, enhance to tree → treeitem → group ownership with visible-only roving focus and typeahead. For arbitrary slot markup or no JavaScript, retain the native document/disclosures. |
| Dialog, AlertDialog, Drawer, CommandPalette | Use the appropriate labeled dialog. A command palette with a search field and ordinary results is not inherently a combobox or menu. |
| DatePicker, Calendar | Distinguish calendar date grids from lists, name the current month, track selected date separately from focus, and document whether the date popup is modal. |
| Table, DataGrid, chart data | Read-only and conventional-control tables retain native table semantics. Do not claim the interactive grid pattern without directional cell navigation, correct cell roles and explicit edit/focus behavior. |
| Tooltip and Popover | The APG tooltip pattern is still draft guidance. Tooltip text is descriptive and non-interactive; a popup containing controls is a disclosure/dialog, not a tooltip. |
| Carousel, live feeds, motion | Native scroll lists are not auto-rotating composites; if automation is added, implement the corresponding stops and announcements. |

## Applying WCAG 2.2 to component changes

| Outcome | Implementation and verification |
| --- | --- |
| Information and relationships, color and contrast ([1.3.1](https://www.w3.org/TR/WCAG22/#info-and-relationships), [1.4.1](https://www.w3.org/TR/WCAG22/#use-of-color), [1.4.3](https://www.w3.org/TR/WCAG22/#contrast-minimum), [1.4.11](https://www.w3.org/TR/WCAG22/#non-text-contrast)) | Use labels, fieldsets, headings, native table headers and text or a non-color mark for selected dates and active links. Check text, focus and functional boundaries on both light and dark surfaces and in forced colors. |
| Reflow and input access ([1.4.10](https://www.w3.org/TR/WCAG22/#reflow), [2.1.1](https://www.w3.org/TR/WCAG22/#keyboard), [2.1.2](https://www.w3.org/TR/WCAG22/#no-keyboard-trap)) | Keep narrow pages within the viewport. Provide a keyboard equivalent for all pointer actions, and ensure Tab leaves an ordinary composite. |
| Focus and touch ([2.4.7](https://www.w3.org/TR/WCAG22/#focus-visible), [2.4.11](https://www.w3.org/TR/WCAG22/#focus-not-obscured-minimum), [2.5.7](https://www.w3.org/TR/WCAG22/#dragging-movements), [2.5.8](https://www.w3.org/TR/WCAG22/#target-size-minimum)) | Keep focus visible and unblocked. Provide single-pointer alternatives to dragging, labeled exact controls, and targets or spacing that meet the minimum criterion or a documented exception. |
| Validation, status and state ([3.3.1](https://www.w3.org/TR/WCAG22/#error-identification), [3.3.2](https://www.w3.org/TR/WCAG22/#labels-or-instructions), [4.1.2](https://www.w3.org/TR/WCAG22/#name-role-value), [4.1.3](https://www.w3.org/TR/WCAG22/#status-messages)) | Keep the native input the source of submitted values. Associate errors and hints with inputs, expose selected and current states independently, and do not announce changes that did not happen. |

## Evidence and change gate

Every new or changed interactive component must name its intended native/APG pattern in its docs or PR and add a focused keyboard/state regression for behavior it owns. Check default and edge states such as disabled, empty, multiple instances and nested controls. A source inventory classifies what was found, not what passed. Mark an exception or a deferred case explicitly; do not turn unchecked items into passing claims. Use browser tests plus actual assistive-technology review for release claims. Axe does not verify arrow keys, labels in all screen readers, live-announcement timing, or usability; Chromium is not a substitute for VoiceOver/Safari and NVDA/Firefox coverage.

Run `pnpm a11y:inventory` for the full component/source surface inventory and `pnpm test:a11y-patterns` for the scoped browser cases. Neither is a certificate of WCAG or APG conformance. See [design verification](CONFORMANCE.md).
