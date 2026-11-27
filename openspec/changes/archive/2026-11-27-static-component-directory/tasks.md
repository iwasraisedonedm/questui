## 1. Improve docs delivery
- [x] 1.1 Add a no-script directory and static preview family routes without breaking existing links or changing package APIs.
- [x] 1.2 Verify all component and family anchors, keyboard/no-JavaScript traversal, and live behavior.
- [x] 1.3 Record output sizes and CSS coverage limits; sync and archive the change.

## Evidence
- The entry is script-free at 320px, assets counted from built output, and all 357 previews are reachable through 30 static families while legacy fragments remain. Built verifier enforces relative gzip budgets and full preview parity.
- The two new Chromium cases passed; the Forms route provides the native input without JavaScript and still has keyboard calendar behavior with JavaScript.
- Combined gzip HTML and linked CSS is 3,745 bytes for the directory versus 131,467 bytes for the legacy catalog. Package CSS SHA-256 is unchanged. The [measurement and source guidance](../../../../docs/design/COMPONENT-DIRECTORY-PERFORMANCE.md) record CSS tracking limits.
