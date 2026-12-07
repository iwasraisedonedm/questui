# TermCN → quesTUI

Reference: [TermCN](https://www.termcn.dev/llms.txt), [MIT source pin `5a02dae`](https://github.com/shadcn-labs/termcn/tree/5a02dae79542add57ba392d2b51785138d0c3b6e), both Ink and OpenTUI. This is an original browser-native adaptation, not copied React, CLI, terminal escape code, or a second theme system.

- **344** registry entries collapse to **179** reference names. A component shared by two terminal renderers maps to one supported Astro surface.
- The [example crosswalk](TERMCN-EXAMPLES.tsv) indexes **342** example filenames separately. Each original lives at `apps/web/examples/<engine>/<example>.tsx` in the pin above. All 52 distinct non-default states now have dedicated live specimens: [visual style](/terminal-patterns/style/), [controls](/terminal-patterns/controls/), and [charts](/terminal-patterns/charts/). Five default demos now have dedicated equivalents too: live wall clock, native confirmation, semantic Markdown output, a guarded data read, and bounded retry. Browser failure examples do not install a React error boundary or a host retry service. Engine copies share the same Astro specimen. The remaining default examples point to existing live components or related patterns; the status column distinguishes these from standalone adaptations and flags known gaps.
- **Nine** [template patterns](/terminal-patterns/) are independently installable. The six dither families use additive `texture="dither"` variants of existing charts and a [signal-study block](/blocks/signal-study/). Chart defaults and exact-value alternatives are unchanged. The chart variation page includes solid, ordered dots, hatching and stepped fills, dashed traces, and both stacked specimens. The [setup variant](/blocks/terminal-template-setup/) includes a connected step rail and a keyboard-operable multi-select, with optional form ownership passed by the caller.
- The [shell variant](/blocks/terminal-template-shell/) follows the header, full-width prompt, scrollable transcript and hints anatomy. It reads a fixed caller-supplied command table with local history. A page with scripting disabled can still disclose all recorded responses. The [welcome layout](/blocks/terminal-template-welcome/) separates application identity and version from quick destinations.
- Styles and the 40 upstream palette families are accounted for under the project's [typography, surface and motion design](/terminal-study/), not imported. Tokyo Night Night and Day remain canonical. No live PTY, Ink key handling, React contexts, terminal waveform buffers, or server-auth workflow. The existing [source registry and starters](/starters/) are the install surface. Thirteen browser-first specimens replace prior guidance-only mappings; distinct upstream color schemes are not independently ported by this change.

## Registry

| Upstream name | Engine coverage | Canonical Astro implementation | Boundary |
| --- | --- | --- | --- |
| `accessibility` | ink | [native Astro recipe](/termcn/accessibility/) | Standalone browser-native behavior with preview, source and screenshot. |
| `alert` | ink, opentui | [existing Astro component](/components/browse/actions-status/#usage-alert) | Preserve the Astro API and native behavior; this maps to the closest supported specimen. |
| `app-shell` | ink, opentui | [new template](/blocks/terminal-template-shell/) | One Astro composition replaces the two terminal-engine implementations. |
| `aspect-ratio` | ink, opentui | [existing Astro component](/components/browse/layout-navigation/#usage-aspect-ratio) | Preserve the Astro API and native behavior; this maps to the closest supported specimen. |
| `badge` | ink, opentui | [existing Astro component](/components/browse/actions-status/#usage-badge) | Preserve the Astro API and native behavior; this maps to the closest supported specimen. |
| `banner` | ink, opentui | [existing Astro component](/components/browse/actions-status/#usage-banner) | Preserve the Astro API and native behavior; this maps to the closest supported specimen. |
| `bar-chart` | ink, opentui | [existing Astro component](/components/browse/data-visualization/#usage-bar-chart) | Preserve the Astro API and native behavior; this maps to the closest supported specimen. |
| `big-text` | ink, opentui | [existing Astro component](/components/browse/typography-content/#usage-big-text) | Preserve the Astro API and native behavior; this maps to the closest supported specimen. |
| `box` | ink, opentui | [existing Astro component](/components/browse/layout-navigation/#usage-box) | Preserve the Astro API and native behavior; this maps to the closest supported specimen. |
| `breadcrumb` | ink, opentui | [existing Astro component](/components/browse/layout-navigation/#usage-bread-crumbs) | Preserve the Astro API and native behavior; this maps to the closest supported specimen. |
| `bullet-list` | ink, opentui | [new template](/blocks/terminal-template-outline/) | One Astro composition replaces the two terminal-engine implementations. |
| `card` | ink, opentui | [existing Astro component](/components/browse/layout-navigation/#usage-card) | Preserve the Astro API and native behavior; this maps to the closest supported specimen. |
| `center` | ink, opentui | [existing Astro component](/components/browse/layout-navigation/#usage-center) | Preserve the Astro API and native behavior; this maps to the closest supported specimen. |
| `chat-message` | ink, opentui | [existing Astro component](/components/browse/developer-data/#usage-chat-message) | Preserve the Astro API and native behavior; this maps to the closest supported specimen. |
| `chat-thread` | ink, opentui | [existing Astro component](/components/browse/developer-data/#usage-chat-thread) | Preserve the Astro API and native behavior; this maps to the closest supported specimen. |
| `checkbox` | ink, opentui | [existing Astro component](/components/browse/forms/#usage-checkbox) | Preserve the Astro API and native behavior; this maps to the closest supported specimen. |
| `checkbox-group` | ink, opentui | [existing Astro component](/components/browse/forms/#usage-checkbox-group) | Preserve the Astro API and native behavior; this maps to the closest supported specimen. |
| `clipboard` | ink, opentui | [existing Astro component](/components/browse/developer-tooling/#usage-clipboard) | Preserve the Astro API and native behavior; this maps to the closest supported specimen. |
| `clock` | ink, opentui | [Astro wall clock](/terminal-patterns/controls/#clock-demo) | Native time-of-day display with real zone formatting. |
| `code` | ink, opentui | [existing Astro component](/components/browse/typography-content/#usage-code) | Preserve the Astro API and native behavior; this maps to the closest supported specimen. |
| `color-picker` | ink, opentui | [existing Astro component](/components/browse/forms/#usage-color-picker) | Preserve the Astro API and native behavior; this maps to the closest supported specimen. |
| `columns` | ink, opentui | [existing Astro component](/components/browse/layout-navigation/#usage-columns) | Preserve the Astro API and native behavior; this maps to the closest supported specimen. |
| `command-palette` | ink, opentui | [existing Astro component](/components/browse/layout-navigation/#usage-command-palette) | Preserve the Astro API and native behavior; this maps to the closest supported specimen. |
| `confirm` | ink, opentui | [existing Astro component](/components/browse/overlays-data/#usage-dialog) | Use native dialog and the documented confirmation/focus pattern. |
| `conversation-history` | ink | [existing Astro component](/components/browse/communication/#usage-conversation-list) | Preserve the Astro API and native behavior; this maps to the closest supported specimen. |
| `data-grid` | ink, opentui | [existing Astro component](/components/browse/advanced-data/#usage-data-grid) | Preserve the Astro API and native behavior; this maps to the closest supported specimen. |
| `date-picker` | ink, opentui | [existing Astro component](/components/browse/forms/#usage-date-picker) | Preserve the Astro API and native behavior; this maps to the closest supported specimen. |
| `definition` | ink, opentui | [existing Astro component](/components/browse/developer-data/#usage-definition) | Preserve the Astro API and native behavior; this maps to the closest supported specimen. |
| `dialog` | ink, opentui | [existing Astro component](/components/browse/overlays-data/#usage-dialog) | Preserve the Astro API and native behavior; this maps to the closest supported specimen. |
| `diff-view` | ink, opentui | [existing Astro component](/components/browse/developer-data/#usage-diff-view) | Preserve the Astro API and native behavior; this maps to the closest supported specimen. |
| `digits` | ink, opentui | [existing Astro component](/components/browse/typography-content/#usage-digits) | Preserve the Astro API and native behavior; this maps to the closest supported specimen. |
| `directory-tree` | ink, opentui | [existing Astro component](/components/browse/developer-tooling/#usage-directory-tree) | Preserve the Astro API and native behavior; this maps to the closest supported specimen. |
| `dither-area-chart` | ink, opentui | [new chart variant](/blocks/signal-study/) | Same authored data geometry with an optional square texture or sample marks; upstream series/tooltip APIs are not cloned. |
| `dither-bar-chart` | ink, opentui | [new chart variant](/blocks/signal-study/) | Same authored data geometry with an optional square texture or sample marks; upstream series/tooltip APIs are not cloned. |
| `dither-line-chart` | ink, opentui | [new chart variant](/blocks/signal-study/) | Same authored data geometry with an optional square texture or sample marks; upstream series/tooltip APIs are not cloned. |
| `dither-pie-chart` | ink, opentui | [new chart variant](/blocks/signal-study/) | Same authored data geometry with an optional square texture or sample marks; upstream series/tooltip APIs are not cloned. |
| `dither-radar-chart` | ink, opentui | [new chart variant](/blocks/signal-study/) | Same authored data geometry with an optional square texture or sample marks; upstream series/tooltip APIs are not cloned. |
| `dither-sparkline` | ink, opentui | [new chart variant](/blocks/signal-study/) | Same authored data geometry with an optional square texture or sample marks; upstream series/tooltip APIs are not cloned. |
| `divider` | ink, opentui | [existing Astro component](/components/browse/layout-navigation/#usage-divider) | Preserve the Astro API and native behavior; this maps to the closest supported specimen. |
| `drawer` | ink, opentui | [existing Astro component](/components/browse/overlays-data/#usage-drawer) | Preserve the Astro API and native behavior; this maps to the closest supported specimen. |
| `email-input` | ink, opentui | [existing Astro component](/components/browse/forms/#usage-email-input) | Preserve the Astro API and native behavior; this maps to the closest supported specimen. |
| `embedded-terminal` | ink, opentui | [recorded Astro shell](/blocks/terminal-template-shell/) | Interactive local recording, not a PTY or remote terminal. |
| `error-boundary` | ink, opentui | [existing Astro component](/components/browse/advanced-forms/#usage-form-error) | Inline failure presentation; runtime exception ownership remains with the host. |
| `error-retry` | ink | [existing Astro component](/components/browse/actions-status/#usage-action-button) | Use a real host-supplied retry handler; never simulate success. |
| `file-change` | ink, opentui | [existing Astro component](/components/browse/developer-tooling/#usage-file-change) | Preserve the Astro API and native behavior; this maps to the closest supported specimen. |
| `file-picker` | ink, opentui | [existing Astro component](/components/browse/advanced-forms/#usage-file-upload) | Preserve the Astro API and native behavior; this maps to the closest supported specimen. |
| `form` | ink, opentui | [existing Astro component](/components/browse/advanced-forms/#usage-form-field) | Preserve the Astro API and native behavior; this maps to the closest supported specimen. |
| `form-field` | ink, opentui | [existing Astro component](/components/browse/advanced-forms/#usage-form-field) | Preserve the Astro API and native behavior; this maps to the closest supported specimen. |
| `gauge` | ink, opentui | [existing Astro component](/components/browse/data-visualization/#usage-gauge) | Preserve the Astro API and native behavior; this maps to the closest supported specimen. |
| `git-status` | ink, opentui | [existing Astro component](/components/browse/developer-data/#usage-git-status) | Preserve the Astro API and native behavior; this maps to the closest supported specimen. |
| `gradient` | ink, opentui | [existing Astro component](/components/browse/typography-content/#usage-gradient-text) | Existing optional text treatment. No gradient is added to the canonical surfaces. |
| `grid` | ink, opentui | [existing Astro component](/components/browse/layout-navigation/#usage-grid) | Preserve the Astro API and native behavior; this maps to the closest supported specimen. |
| `heading` | ink, opentui | [existing Astro component](/components/browse/typography-content/#usage-heading) | Preserve the Astro API and native behavior; this maps to the closest supported specimen. |
| `heat-map` | ink, opentui | [existing Astro component](/components/browse/data-visualization/#usage-heatmap) | Preserve the Astro API and native behavior; this maps to the closest supported specimen. |
| `help` | ink, opentui | [existing Astro component](/components/browse/developer-data/#usage-keyboard-shortcuts) | Preserve the Astro API and native behavior; this maps to the closest supported specimen. |
| `help-screen` | ink, opentui | [new template](/blocks/terminal-template-help/) | One Astro composition replaces the two terminal-engine implementations. |
| `image` | ink, opentui | [existing Astro component](/components/browse/media-expansion/#usage-image) | Preserve the Astro API and native behavior; this maps to the closest supported specimen. |
| `info-box` | ink, opentui | [new template](/blocks/terminal-template-info/) | One Astro composition replaces the two terminal-engine implementations. |
| `interaction` | ink | [native Astro recipe](/termcn/interaction/) | Standalone browser-native behavior with preview, source and screenshot. |
| `json` | ink, opentui | [existing Astro component](/components/browse/developer-data/#usage-json-view) | Preserve the Astro API and native behavior; this maps to the closest supported specimen. |
| `key-value` | ink, opentui | [existing Astro component](/components/browse/developer-data/#usage-key-value) | Preserve the Astro API and native behavior; this maps to the closest supported specimen. |
| `keyboard-shortcuts` | ink, opentui | [existing Astro component](/components/browse/developer-data/#usage-keyboard-shortcuts) | Preserve the Astro API and native behavior; this maps to the closest supported specimen. |
| `line-chart` | ink, opentui | [existing Astro component](/components/browse/data-visualization/#usage-line-chart) | Preserve the Astro API and native behavior; this maps to the closest supported specimen. |
| `link` | ink, opentui | [native equivalent](/components/browse/layout-navigation/#usage-navigation) | Use an actual HTML anchor with a visible descriptive label. |
| `list` | ink, opentui | [existing Astro component](/components/browse/advanced-data/#usage-data-list) | Preserve the Astro API and native behavior; this maps to the closest supported specimen. |
| `log` | ink, opentui | [existing Astro component](/components/browse/developer-data/#usage-log) | Preserve the Astro API and native behavior; this maps to the closest supported specimen. |
| `login-flow` | ink, opentui | [new template](/blocks/terminal-template-access/) | One Astro composition replaces the two terminal-engine implementations. |
| `markdown` | ink, opentui | [existing Astro component](/components/browse/typography-content/#usage-typography-block) | Styles rendered semantic HTML; no Markdown parser or terminal streaming parser added. |
| `masked-input` | ink, opentui | [existing Astro component](/components/browse/forms/#usage-masked-input) | Preserve the Astro API and native behavior; this maps to the closest supported specimen. |
| `menu` | ink, opentui | [existing Astro component](/components/browse/layout-navigation/#usage-menu) | Preserve the Astro API and native behavior; this maps to the closest supported specimen. |
| `modal` | ink, opentui | [existing Astro component](/components/browse/overlays-data/#usage-dialog) | Preserve the Astro API and native behavior; this maps to the closest supported specimen. |
| `model-selector` | ink, opentui | [existing Astro component](/components/browse/advanced-ai/#usage-model-selector) | Preserve the Astro API and native behavior; this maps to the closest supported specimen. |
| `motion-provider` | ink, opentui | [native Astro recipe](/termcn/motion-provider/) | Standalone browser-native behavior with preview, source and screenshot. |
| `multi-progress` | ink, opentui | [existing Astro component](/components/browse/actions-status/#usage-multi-progress) | Preserve the Astro API and native behavior; this maps to the closest supported specimen. |
| `multi-select` | ink, opentui | [existing Astro component](/components/browse/forms/#usage-checkbox-group) | Preserve the Astro API and native behavior; this maps to the closest supported specimen. |
| `notification-badge` | opentui | [existing Astro component](/components/browse/actions-status/#usage-badge) | Preserve the Astro API and native behavior; this maps to the closest supported specimen. |
| `notification-center` | ink, opentui | [existing Astro component](/components/browse/actions-status/#usage-notification-center) | Preserve the Astro API and native behavior; this maps to the closest supported specimen. |
| `number-input` | ink, opentui | [existing Astro component](/components/browse/forms/#usage-number-input) | Preserve the Astro API and native behavior; this maps to the closest supported specimen. |
| `pagination` | opentui, ink | [existing Astro component](/components/browse/layout-navigation/#usage-pagination) | Preserve the Astro API and native behavior; this maps to the closest supported specimen. |
| `panel` | opentui, ink | [existing Astro component](/components/browse/layout-navigation/#usage-panel-group) | Preserve the Astro API and native behavior; this maps to the closest supported specimen. |
| `password-input` | opentui, ink | [existing Astro component](/components/browse/forms/#usage-password-input) | Preserve the Astro API and native behavior; this maps to the closest supported specimen. |
| `path-input` | opentui, ink | [existing Astro component](/components/browse/forms/#usage-path-input) | Preserve the Astro API and native behavior; this maps to the closest supported specimen. |
| `pie-chart` | opentui, ink | [existing Astro component](/components/browse/advanced-charts/#usage-pie-chart) | Preserve the Astro API and native behavior; this maps to the closest supported specimen. |
| `popover` | opentui, ink | [existing Astro component](/components/browse/overlays-data/#usage-popover) | Preserve the Astro API and native behavior; this maps to the closest supported specimen. |
| `progress-bar` | opentui, ink | [existing Astro component](/components/browse/actions-status/#usage-progress) | Preserve the Astro API and native behavior; this maps to the closest supported specimen. |
| `progress-circle` | opentui, ink | [existing Astro component](/components/browse/actions-status/#usage-progress-circle) | Preserve the Astro API and native behavior; this maps to the closest supported specimen. |
| `qr-code` | opentui, ink | [existing Astro component](/components/browse/design-primitives/#usage-qr-code) | Preserve the Astro API and native behavior; this maps to the closest supported specimen. |
| `radio-group` | opentui, ink | [existing Astro component](/components/browse/forms/#usage-radio) | Preserve the Astro API and native behavior; this maps to the closest supported specimen. |
| `scroll-view` | opentui, ink | [existing Astro component](/components/browse/layout-navigation/#usage-scroll-view) | Preserve the Astro API and native behavior; this maps to the closest supported specimen. |
| `search-input` | opentui, ink | [existing Astro component](/components/browse/forms/#usage-search-input) | Preserve the Astro API and native behavior; this maps to the closest supported specimen. |
| `select` | opentui, ink | [existing Astro component](/components/browse/forms/#usage-select) | Preserve the Astro API and native behavior; this maps to the closest supported specimen. |
| `setup-flow` | opentui, ink | [new template](/blocks/terminal-template-setup/) | One Astro composition replaces the two terminal-engine implementations. |
| `sidebar` | opentui, ink | [existing Astro component](/components/browse/layout-navigation/#usage-sidebar) | Preserve the Astro API and native behavior; this maps to the closest supported specimen. |
| `skeleton` | opentui, ink | [existing Astro component](/components/browse/actions-status/#usage-skeleton) | Preserve the Astro API and native behavior; this maps to the closest supported specimen. |
| `spacer` | opentui, ink | [existing Astro component](/components/browse/layout-navigation/#usage-spacer) | Preserve the Astro API and native behavior; this maps to the closest supported specimen. |
| `sparkline` | opentui, ink | [existing Astro component](/components/browse/data-visualization/#usage-sparkline) | Preserve the Astro API and native behavior; this maps to the closest supported specimen. |
| `spinner` | opentui, ink | [existing Astro component](/components/browse/actions-status/#usage-spinner) | Preserve the Astro API and native behavior; this maps to the closest supported specimen. |
| `splash-screen` | opentui, ink | [new template](/blocks/terminal-template-splash/) | One Astro composition replaces the two terminal-engine implementations. |
| `stack` | opentui, ink | [existing Astro component](/components/browse/layout-navigation/#usage-stack) | Preserve the Astro API and native behavior; this maps to the closest supported specimen. |
| `status-message` | opentui, ink | [existing Astro component](/components/browse/actions-status/#usage-status-message) | Preserve the Astro API and native behavior; this maps to the closest supported specimen. |
| `stopwatch` | opentui, ink | [existing Astro component](/components/browse/actions-status/#usage-timer) | Preserve the Astro API and native behavior; this maps to the closest supported specimen. |
| `streaming-text` | opentui, ink | [existing Astro component](/components/browse/advanced-ai/#usage-streaming-text) | Preserve the Astro API and native behavior; this maps to the closest supported specimen. |
| `tabbed-content` | opentui, ink | [existing Astro component](/components/browse/layout-navigation/#usage-tabs) | Preserve the Astro API and native behavior; this maps to the closest supported specimen. |
| `table` | opentui, ink | [existing Astro component](/components/browse/overlays-data/#usage-table) | Preserve the Astro API and native behavior; this maps to the closest supported specimen. |
| `tabs` | opentui, ink | [existing Astro component](/components/browse/layout-navigation/#usage-tabs) | Preserve the Astro API and native behavior; this maps to the closest supported specimen. |
| `tag` | opentui, ink | [existing Astro component](/components/browse/typography-content/#usage-tag) | Preserve the Astro API and native behavior; this maps to the closest supported specimen. |
| `tag-input` | opentui, ink | [existing Astro component](/components/browse/forms/#usage-tag-input) | Preserve the Astro API and native behavior; this maps to the closest supported specimen. |
| `terminal-style` | ink | [native Astro recipe](/termcn/terminal-style/) | Standalone browser-native behavior with preview, source and screenshot. |
| `terminal-symbols` | ink | [native Astro recipe](/termcn/terminal-symbols/) | Standalone browser-native behavior with preview, source and screenshot. |
| `terminal-text` | ink | [native Astro recipe](/termcn/terminal-text/) | Standalone browser-native behavior with preview, source and screenshot. |
| `text-area` | opentui, ink | [existing Astro component](/components/browse/forms/#usage-textarea) | Preserve the Astro API and native behavior; this maps to the closest supported specimen. |
| `text-input` | opentui, ink | [existing Astro component](/components/browse/forms/#usage-input) | Preserve the Astro API and native behavior; this maps to the closest supported specimen. |
| `theme-amoled` | ink, opentui | [theme roles](/terminal-study/#theming) | No new palette; review against Tokyo Night Night and Day. |
| `theme-aura` | ink, opentui | [theme roles](/terminal-study/#theming) | No new palette; review against Tokyo Night Night and Day. |
| `theme-ayu` | ink, opentui | [theme roles](/terminal-study/#theming) | No new palette; review against Tokyo Night Night and Day. |
| `theme-carbonfox` | ink, opentui | [theme roles](/terminal-study/#theming) | No new palette; review against Tokyo Night Night and Day. |
| `theme-catppuccin` | ink, opentui | [theme roles](/terminal-study/#theming) | No new palette; review against Tokyo Night Night and Day. |
| `theme-catppuccin-frappe` | ink, opentui | [theme roles](/terminal-study/#theming) | No new palette; review against Tokyo Night Night and Day. |
| `theme-catppuccin-macchiato` | ink, opentui | [theme roles](/terminal-study/#theming) | No new palette; review against Tokyo Night Night and Day. |
| `theme-cobalt2` | ink, opentui | [theme roles](/terminal-study/#theming) | No new palette; review against Tokyo Night Night and Day. |
| `theme-cursor` | ink, opentui | [theme roles](/terminal-study/#theming) | No new palette; review against Tokyo Night Night and Day. |
| `theme-default` | ink, opentui | [theme roles](/terminal-study/#theming) | No new palette; review against Tokyo Night Night and Day. |
| `theme-dracula` | ink, opentui | [theme roles](/terminal-study/#theming) | No new palette; review against Tokyo Night Night and Day. |
| `theme-everforest` | ink, opentui | [theme roles](/terminal-study/#theming) | No new palette; review against Tokyo Night Night and Day. |
| `theme-flexoki` | ink, opentui | [theme roles](/terminal-study/#theming) | No new palette; review against Tokyo Night Night and Day. |
| `theme-github` | ink, opentui | [theme roles](/terminal-study/#theming) | No new palette; review against Tokyo Night Night and Day. |
| `theme-gruvbox` | ink, opentui | [theme roles](/terminal-study/#theming) | No new palette; review against Tokyo Night Night and Day. |
| `theme-high-contrast` | ink, opentui | [theme roles](/terminal-study/#theming) | No new palette; review against Tokyo Night Night and Day. |
| `theme-high-contrast-light` | ink, opentui | [theme roles](/terminal-study/#theming) | No new palette; review against Tokyo Night Night and Day. |
| `theme-kanagawa` | ink, opentui | [theme roles](/terminal-study/#theming) | No new palette; review against Tokyo Night Night and Day. |
| `theme-lucent-orng` | ink, opentui | [theme roles](/terminal-study/#theming) | No new palette; review against Tokyo Night Night and Day. |
| `theme-material` | ink, opentui | [theme roles](/terminal-study/#theming) | No new palette; review against Tokyo Night Night and Day. |
| `theme-matrix` | ink, opentui | [theme roles](/terminal-study/#theming) | No new palette; review against Tokyo Night Night and Day. |
| `theme-mercury` | ink, opentui | [theme roles](/terminal-study/#theming) | No new palette; review against Tokyo Night Night and Day. |
| `theme-monokai` | ink, opentui | [theme roles](/terminal-study/#theming) | No new palette; review against Tokyo Night Night and Day. |
| `theme-nightowl` | ink, opentui | [theme roles](/terminal-study/#theming) | No new palette; review against Tokyo Night Night and Day. |
| `theme-nord` | ink, opentui | [theme roles](/terminal-study/#theming) | No new palette; review against Tokyo Night Night and Day. |
| `theme-oc-2` | ink, opentui | [theme roles](/terminal-study/#theming) | No new palette; review against Tokyo Night Night and Day. |
| `theme-one-dark` | ink, opentui | [theme roles](/terminal-study/#theming) | No new palette; review against Tokyo Night Night and Day. |
| `theme-onedarkpro` | ink, opentui | [theme roles](/terminal-study/#theming) | No new palette; review against Tokyo Night Night and Day. |
| `theme-opencode` | ink, opentui | [theme roles](/terminal-study/#theming) | No new palette; review against Tokyo Night Night and Day. |
| `theme-orng` | ink, opentui | [theme roles](/terminal-study/#theming) | No new palette; review against Tokyo Night Night and Day. |
| `theme-osaka-jade` | ink, opentui | [theme roles](/terminal-study/#theming) | No new palette; review against Tokyo Night Night and Day. |
| `theme-palenight` | ink, opentui | [theme roles](/terminal-study/#theming) | No new palette; review against Tokyo Night Night and Day. |
| `theme-provider` | opentui, ink | [native equivalent](/terminal-study/#theming) | Use existing semantic theme CSS; do not add a React provider. |
| `theme-rosepine` | ink, opentui | [theme roles](/terminal-study/#theming) | No new palette; review against Tokyo Night Night and Day. |
| `theme-shadesofpurple` | ink, opentui | [theme roles](/terminal-study/#theming) | No new palette; review against Tokyo Night Night and Day. |
| `theme-solarized` | ink, opentui | [theme roles](/terminal-study/#theming) | No new palette; review against Tokyo Night Night and Day. |
| `theme-synthwave84` | ink, opentui | [theme roles](/terminal-study/#theming) | No new palette; review against Tokyo Night Night and Day. |
| `theme-tokyo-night` | ink, opentui | [theme roles](/terminal-study/#theming) | No new palette; review against Tokyo Night Night and Day. |
| `theme-vercel` | ink, opentui | [theme roles](/terminal-study/#theming) | No new palette; review against Tokyo Night Night and Day. |
| `theme-vesper` | ink, opentui | [theme roles](/terminal-study/#theming) | No new palette; review against Tokyo Night Night and Day. |
| `theme-zenburn` | ink, opentui | [theme roles](/terminal-study/#theming) | No new palette; review against Tokyo Night Night and Day. |
| `thinking-block` | opentui, ink | [existing Astro component](/components/browse/developer-data/#usage-thinking-block) | Preserve the Astro API and native behavior; this maps to the closest supported specimen. |
| `time-picker` | opentui, ink | [existing Astro component](/components/browse/forms/#usage-time-picker) | Preserve the Astro API and native behavior; this maps to the closest supported specimen. |
| `timer` | opentui, ink | [existing Astro component](/components/browse/actions-status/#usage-timer) | Preserve the Astro API and native behavior; this maps to the closest supported specimen. |
| `toast` | opentui, ink | [existing Astro component](/components/browse/actions-status/#usage-toast) | Preserve the Astro API and native behavior; this maps to the closest supported specimen. |
| `toggle` | opentui, ink | [existing Astro component](/components/browse/forms/#usage-toggle) | Preserve the Astro API and native behavior; this maps to the closest supported specimen. |
| `token-usage` | opentui, ink | [existing Astro component](/components/browse/developer-data/#usage-token-usage) | Preserve the Astro API and native behavior; this maps to the closest supported specimen. |
| `tool-approval` | opentui, ink | [existing Astro component](/components/browse/advanced-ai/#usage-tool-approval) | Use existing review UI with caller-owned action permissions. |
| `tool-call` | opentui, ink | [existing Astro component](/components/browse/developer-data/#usage-tool-call) | Preserve the Astro API and native behavior; this maps to the closest supported specimen. |
| `tooltip` | opentui, ink | [existing Astro component](/components/browse/overlays-data/#usage-tooltip) | Preserve the Astro API and native behavior; this maps to the closest supported specimen. |
| `tree` | opentui, ink | [existing Astro component](/components/browse/overlays-data/#usage-tree-view) | Preserve the Astro API and native behavior; this maps to the closest supported specimen. |
| `tree-select` | opentui, ink | [existing Astro component](/components/browse/forms/#usage-tree-select) | Preserve the Astro API and native behavior; this maps to the closest supported specimen. |
| `types` | ink, opentui | [native Astro recipe](/termcn/types/) | Standalone browser-native behavior with preview, source and screenshot. |
| `unicode-provider` | ink, opentui | [native Astro recipe](/termcn/unicode-provider/) | Standalone browser-native behavior with preview, source and screenshot. |
| `usage-monitor` | opentui, ink | [new template](/blocks/terminal-template-usage/) | One Astro composition replaces the two terminal-engine implementations. |
| `use-animation` | ink | [native Astro recipe](/termcn/use-animation/) | Standalone browser-native behavior with preview, source and screenshot. |
| `use-clipboard` | ink | [existing Astro component](/components/browse/developer-tooling/#usage-clipboard) | Preserve the Astro API and native behavior; this maps to the closest supported specimen. |
| `use-focus` | ink | [native Astro recipe](/termcn/use-focus/) | Standalone browser-native behavior with preview, source and screenshot. |
| `use-input` | ink | [native Astro recipe](/termcn/use-input/) | Standalone browser-native behavior with preview, source and screenshot. |
| `use-interval` | ink | [native equivalent](/components/browse/actions-status/#usage-timer) | Use the existing measured timer for elapsed/countdown; no global interval hook. |
| `use-motion` | ink, opentui | [native Astro recipe](/termcn/use-motion/) | Standalone browser-native behavior with preview, source and screenshot. |
| `use-notifications` | ink | [existing Astro component](/components/browse/actions-status/#usage-notification-center) | Preserve the Astro API and native behavior; this maps to the closest supported specimen. |
| `use-theme` | ink, opentui | [native equivalent](/terminal-study/#theming) | Use scoped semantic CSS variables with the existing theme selector. |
| `use-unicode` | ink, opentui | [native Astro recipe](/termcn/use-unicode/) | Standalone browser-native behavior with preview, source and screenshot. |
| `virtual-list` | opentui, ink | [existing Astro component](/components/browse/advanced-data/#usage-virtual-list) | Preserve the Astro API and native behavior; this maps to the closest supported specimen. |
| `welcome-screen` | opentui, ink | [new template](/blocks/terminal-template-welcome/) | One Astro composition replaces the two terminal-engine implementations. |
| `wizard` | opentui, ink | [existing Astro component](/components/browse/advanced-forms/#usage-staged-form) | Preserve the Astro API and native behavior; this maps to the closest supported specimen. |
