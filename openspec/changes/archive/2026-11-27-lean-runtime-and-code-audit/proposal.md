## Why
Editable tables output an unused editor for each cell and calendars render hidden days eagerly. A whole-tree audit also identified verified unused source declarations and separated repository reference assets from shipped runtime bytes.

## What Changes
- Put one inert DataGrid editor template per editable column and mount only the active editor.
- Compute sort keys once per row instead of querying the DOM from the comparator.
- Build DatePicker days only on demand; reuse its day formatter per render.
- Remove verified unused imports and one type, forward VirtualList host attributes, and record audit and measurements.

## Capabilities
### Modified Capabilities
- `terminal-widget-composition`: Lean progressive enhancement for data and date controls.

## Impact
No new framework, dependency, public exports, SSR adapter, tag, or deployment. Keep public props, native values, no-JavaScript fallback and caller ownership.
