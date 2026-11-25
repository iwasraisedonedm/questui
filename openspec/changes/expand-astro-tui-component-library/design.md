# Design

## Context

The package already uses Astro `.astro` components, Tailwind CSS v4, CSS custom properties, and a small set of theme tokens. The reference set contains both terminal-specific component systems and complete applications. WebTUI and Tuimorphic supply component-level behavior and variants; the remaining live examples supply composition and visual direction.

## Approach

1. Build a registry from the user's two supplied reference lists. Preserve all unique URLs and distinguish documentation, component demos, product showcases, and source repositories.
2. Inspect each page's rendered content and examples. Record screenshots and direct code references when available. Mark blocked or inaccessible evidence explicitly.
3. Use the registry to settle component coverage and observed behavior before implementation.
4. Keep Astro as the public component format, native HTML elements as the default interaction model, and small scoped browser scripts only for interactions that native elements cannot provide.
5. Keep shared appearance in Tailwind v4 utilities and CSS tokens. Avoid a new dependency unless the existing platform cannot provide the required behavior accessibly.
6. Expand package exports and the docs showcase alongside each completed component group.

## Component Coverage

- Typography: heading, text, label, inline code, code block, mark, preformatted output.
- Actions and feedback: button, action button, action bar, badge, alert, message, progress, loader, spinner.
- Forms: input, textarea, select, checkbox, radio, toggle/switch, slider/range, combobox, date picker.
- Layout and navigation: card, double card, grid, divider/separator, accordion, tabs, sidebar layout, navigation, menu, breadcrumbs, view.
- Overlays and data display: dialog, drawer, popover, tooltip, table, tree view.

Existing components remain supported and are refined only where needed for consistency or documented behavior.

## Interaction and Accessibility

Use `<button>`, `<input>`, `<select>`, `<textarea>`, `<details>`, `<dialog>`, `<progress>`, and table semantics when they satisfy the reference behavior. Any custom composite control must document its keyboard model and provide focus handling, accessible labels, state attributes, dismissal behavior, and reduced-motion handling.

## Compatibility

Preserve the existing package name, Astro package layout, Tailwind v4 integration, theme attribute, and current component imports. New components use named exports. Existing prop behavior is not removed without a clear compatibility path.

## Verification

Compare rendered component examples to the captured references. Run the existing Astro check and package/docs build paths after implementation. Report pages that could not be inspected and screenshots that could not be captured as outstanding evidence rather than claiming full fidelity.
