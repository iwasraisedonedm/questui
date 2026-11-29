---
name: tui-design-engineering
description: Implement, migrate, or audit a compact terminal-style design system in Astro and Tailwind CSS v4 using pinned canonical components and tokens. Use for scoped terminal UI work, design-system rollouts, and design drift repair; not for terminal process execution or unrelated web projects.
metadata:
  version: "3.1.1"
---

# TUI Design Engineering

Default to **implement** when the request calls for changes; explicit mode requests limit scope. Read [workflow](references/workflow.md) for mode routing, acceptance and release boundaries. For component or token decisions, read [provider](references/provider.md). The archive is standalone and does not require the modular plugin.

Start with Git status, project guidance, scoped route and state inventory, and real versions. Prefer an authorized, immutable provider commit and verify exact exports or compositions with the packaged resolver. If no provider checkout is available, use the explicitly marked, limited offline files; do not imply full component coverage or generate a duplicate for a missing provider item.

Preserve data, URLs, integrations and business behavior. Keep native semantics, square geometry, shared linework, compact monospace, named semantic colors, visible focus and unavailable states. Validate actual rendered routes and native interactions whenever allowed, and report source, browser, device and deployment evidence separately. Do not publish, upload, push or change CI without authorization.
