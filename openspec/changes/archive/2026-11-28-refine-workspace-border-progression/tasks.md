## Implementation and verification

- [x] Update the token source, normative documents, live specimen and static/browser gates.
- [x] Regenerate tokens and verify package, registry and rendered geometry.

Verification: pnpm validate, static design-audit fixtures, and the in-repository skill token validator passed. The 6/2/1 frame and title/RTL/zoom/forced-colors checks passed in Chromium, Firefox, and WebKit. Computed 3px / 2px gap / 3px confirmed in the widget gallery, Agent Workspace, Service Inventory, and the isolated copied-source Infrastructure Console starter. In the broader filtered run, 27 checks passed and two Chromium-only touch checks were skipped in other engines. Firefox crashed in the separate Shell Workbench pane-layout test; it also crashed with the prior 4px rail values restored in a disposable preview, so this change does not treat that test as passed.
