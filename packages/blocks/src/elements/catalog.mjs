/** Original themed Astro recipes; references are for pattern comparison only. */
export const elementsRecipes = [
  {
    "slug": "agent-roster",
    "title": "Agent Roster",
    "section": "AI",
    "resource": "elements-agent-roster",
    "source": "https://www.tryelements.dev/r/agent-roster.json",
    "description": "Filter named agents by explicit state.",
    "refs": [
      "agent-roster",
      "agent-status"
    ]
  },
  {
    "slug": "agent-context",
    "title": "Agent Context",
    "section": "AI",
    "resource": "elements-agent-context",
    "source": "https://www.tryelements.dev/r/agent-context.json",
    "description": "Filter and inspect structured workspace records.",
    "refs": [
      "agent-context",
      "memory-viewer"
    ]
  },
  {
    "slug": "local-chat",
    "title": "Local Chat",
    "section": "AI",
    "resource": "elements-local-chat",
    "source": "https://www.tryelements.dev/r/chat.json",
    "description": "Compose fixture messages with no model calls.",
    "refs": [
      "chat",
      "chat-input",
      "messages",
      "message-bubble",
      "suggested-actions"
    ]
  },
  {
    "slug": "approval",
    "title": "Tool Approval",
    "section": "AI",
    "resource": "elements-approval",
    "source": "https://www.tryelements.dev/r/confirmation.json",
    "description": "Review a fixture action and explicitly record a local decision.",
    "refs": [
      "confirmation"
    ]
  },
  {
    "slug": "conversation-tree",
    "title": "Conversation Branches",
    "section": "AI",
    "resource": "elements-conversation-tree",
    "source": "https://www.tryelements.dev/r/conversation-tree.json",
    "description": "Expand and compare alternate fixture conversation paths.",
    "refs": [
      "conversation-tree"
    ]
  },
  {
    "slug": "workflow",
    "title": "Workflow Progress",
    "section": "AI",
    "resource": "elements-workflow",
    "source": "https://www.tryelements.dev/r/pipeline.json",
    "description": "Select completed steps and inspect handoff notes.",
    "refs": [
      "pipeline",
      "plan",
      "task-list",
      "handoff-chain"
    ]
  },
  {
    "slug": "model-controls",
    "title": "Model Controls",
    "section": "AI",
    "resource": "elements-model-controls",
    "source": "https://www.tryelements.dev/r/model-info.json",
    "description": "Choose a fixture profile and adjust its temperature.",
    "refs": [
      "model-info",
      "model-selector",
      "temperature-slider"
    ]
  },
  {
    "slug": "token-budget",
    "title": "Token Budget",
    "section": "AI",
    "resource": "elements-token-budget",
    "source": "https://www.tryelements.dev/r/token-counter.json",
    "description": "Inspect exact usage and adjust an illustrative budget.",
    "refs": [
      "token-counter",
      "token-viewer"
    ]
  },
  {
    "slug": "trace-inspector",
    "title": "Trace Inspector",
    "section": "AI",
    "resource": "elements-trace-inspector",
    "source": "https://www.tryelements.dev/r/latency-meter.json",
    "description": "Inspect a local request, route, response, and elapsed timing.",
    "refs": [
      "latency-meter",
      "request-inspector",
      "tool-call",
      "tool-inspector",
      "routing-indicator"
    ]
  },
  {
    "slug": "activity-trace",
    "title": "Activity Trace",
    "section": "AI",
    "resource": "elements-activity-trace",
    "source": "https://www.tryelements.dev/r/chain-of-thought.json",
    "description": "Show public activity milestones and their references, not private reasoning.",
    "refs": [
      "chain-of-thought",
      "reasoning",
      "sources"
    ]
  },
  {
    "slug": "stream-replay",
    "title": "Stream Replay",
    "section": "AI",
    "resource": "elements-stream-replay",
    "source": "https://www.tryelements.dev/r/stream-debugger.json",
    "description": "Step through deterministic local output without live AI.",
    "refs": [
      "stream-debugger",
      "streaming-text",
      "thinking-indicator"
    ]
  },
  {
    "slug": "artifact",
    "title": "Artifact Viewer",
    "section": "AI",
    "resource": "elements-artifact",
    "source": "https://www.tryelements.dev/r/artifact.json",
    "description": "Inspect and copy an original release-note fixture.",
    "refs": [
      "artifact",
      "response-actions"
    ]
  },
  {
    "slug": "guardrail-review",
    "title": "Guardrail Review",
    "section": "AI",
    "resource": "elements-guardrail-review",
    "source": "https://www.tryelements.dev/r/guardrails.json",
    "description": "Compare fixture values and see the recorded moderation decision.",
    "refs": [
      "guardrails"
    ]
  },
  {
    "slug": "text-diff",
    "title": "Text Diff",
    "section": "Dev tools",
    "resource": "elements-text-diff",
    "source": "https://www.tryelements.dev/r/code-diff-viewer.json",
    "description": "Compare before and after with explicit addition and removal marks.",
    "refs": [
      "code-diff-viewer",
      "prompt-diff"
    ]
  },
  {
    "slug": "response-viewer",
    "title": "HTTP Response Viewer",
    "section": "Dev tools",
    "resource": "elements-response-viewer",
    "source": "https://www.tryelements.dev/r/api-response-viewer.json",
    "description": "Inspect a saved response without contacting a network endpoint.",
    "refs": [
      "api-response-viewer"
    ]
  },
  {
    "slug": "terminal-log",
    "title": "Terminal Log",
    "section": "Dev tools",
    "resource": "elements-terminal-log",
    "source": "https://www.tryelements.dev/r/cli-output.json",
    "description": "Filter local output by severity.",
    "refs": [
      "cli-output"
    ]
  },
  {
    "slug": "schema-tree",
    "title": "Schema Tree",
    "section": "Dev tools",
    "resource": "elements-schema-tree",
    "source": "https://www.tryelements.dev/r/json-viewer.json",
    "description": "Expand required fields, nested properties, and exact fixture values.",
    "refs": [
      "json-viewer",
      "schema-viewer"
    ]
  },
  {
    "slug": "error-recovery",
    "title": "Error Recovery",
    "section": "Dev tools",
    "resource": "elements-error-recovery",
    "source": "https://www.tryelements.dev/r/error-boundary-ui.json",
    "description": "Retry a simulated recoverable error without reloading.",
    "refs": [
      "error-boundary-ui"
    ]
  },
  {
    "slug": "repo-summary",
    "title": "Repository Summary",
    "section": "GitHub",
    "resource": "elements-repo-summary",
    "source": "https://www.tryelements.dev/r/github-profile-card.json",
    "description": "Present repository facts and a text-first language breakdown.",
    "refs": [
      "github-profile-card",
      "github-repo-card",
      "github-languages"
    ]
  },
  {
    "slug": "contributions",
    "title": "Contributions",
    "section": "GitHub",
    "resource": "elements-contributions",
    "source": "https://www.tryelements.dev/r/github-activity-calendar.json",
    "description": "Read exact daily counts in a compact workweek heatmap.",
    "refs": [
      "github-activity-calendar",
      "github-contributions"
    ]
  },
  {
    "slug": "identity-console",
    "title": "Identity Console",
    "section": "Identity",
    "resource": "elements-identity-console",
    "source": "https://www.tryelements.dev/r/clerk-org-switcher.json",
    "description": "Switch fixture workspaces and inspect their role and profile.",
    "refs": [
      "clerk-org-switcher",
      "clerk-user-button"
    ]
  },
  {
    "slug": "file-intake",
    "title": "File Intake",
    "section": "Files",
    "resource": "elements-file-intake",
    "source": "https://www.tryelements.dev/r/uploadthing-button.json",
    "description": "Pick, drop, or paste files to validate locally; nothing uploads.",
    "refs": [
      "uploadthing-button",
      "uploadthing-dropzone",
      "uploadthing-paste",
      "uploadthing-progress"
    ]
  },
  {
    "slug": "file-card",
    "title": "File Card",
    "section": "Files",
    "resource": "elements-file-card",
    "source": "https://www.tryelements.dev/r/uploadthing-file-card.json",
    "description": "Download a local fixture or remove its preview.",
    "refs": [
      "uploadthing-file-card"
    ]
  },
  {
    "slug": "quota-meter",
    "title": "Quota and Cache",
    "section": "Infrastructure",
    "resource": "elements-quota-meter",
    "source": "https://www.tryelements.dev/r/upstash-ratelimit.json",
    "description": "Simulate consuming a bounded quota and resetting a cache.",
    "refs": [
      "upstash-ratelimit",
      "upstash-cache-badge"
    ]
  },
  {
    "slug": "local-counter",
    "title": "Local Counter",
    "section": "Infrastructure",
    "resource": "elements-local-counter",
    "source": "https://www.tryelements.dev/r/upstash-counter.json",
    "description": "Increase, decrease, or reset a local integer.",
    "refs": [
      "upstash-counter"
    ]
  },
  {
    "slug": "queue-inspector",
    "title": "Queue Inspector",
    "section": "Infrastructure",
    "resource": "elements-queue-inspector",
    "source": "https://www.tryelements.dev/r/upstash-queue-card.json",
    "description": "See scheduled work, retry status, and sample payloads.",
    "refs": [
      "upstash-queue-card"
    ]
  },
  {
    "slug": "pricing",
    "title": "Pricing and Subscription",
    "section": "Billing",
    "resource": "elements-pricing",
    "source": "https://www.tryelements.dev/r/polar-pricing-card.json",
    "description": "Compare billing periods without a checkout or payment.",
    "refs": [
      "polar-pricing-card",
      "polar-subscription-badge"
    ]
  },
  {
    "slug": "license-display",
    "title": "License Display",
    "section": "Billing",
    "resource": "elements-license-display",
    "source": "https://www.tryelements.dev/r/polar-license-key.json",
    "description": "Toggle visibility of a non-secret example license.",
    "refs": [
      "polar-license-key"
    ]
  },
  {
    "slug": "comments",
    "title": "Local Comments",
    "section": "Collaboration",
    "resource": "elements-comments",
    "source": "https://www.tryelements.dev/r/page-comments.json",
    "description": "Add a written note on a fixture section without storing or syncing it.",
    "refs": [
      "page-comments"
    ]
  },
  {
    "slug": "motion-panel",
    "title": "Motion Panel",
    "section": "Motion",
    "resource": "elements-motion-panel",
    "source": "https://www.tryelements.dev/r/loader-cli-spinner.json",
    "description": "Inspect bounded motion frames without flashing or automatic playback.",
    "refs": [
      "loader-cli-spinner",
      "loader-dot-matrix",
      "loader-signal-bars",
      "loader-terminal-decode",
      "thinking-indicator",
      "text-shimmer",
      "typewriter"
    ]
  },
  {
    "slug": "theme-preview",
    "title": "Theme Preview",
    "section": "Theme",
    "resource": "elements-theme-preview",
    "source": "https://www.tryelements.dev/r/theme-switcher-dropdown.json",
    "description": "Switch the existing quesTUI palette on this sample only.",
    "refs": [
      "theme-switcher-dropdown"
    ]
  },
  {
    "slug": "leaderboard",
    "title": "Leaderboard",
    "section": "Infrastructure",
    "resource": "elements-leaderboard",
    "source": "https://www.tryelements.dev/r/upstash-leaderboard.json",
    "description": "Inspect exact ranks, names, and scores.",
    "refs": [
      "upstash-leaderboard"
    ]
  },
  {
    "slug": "sponsors",
    "title": "Sponsor Roster",
    "section": "Billing",
    "resource": "elements-sponsors",
    "source": "https://www.tryelements.dev/r/polar-sponsor-grid.json",
    "description": "Browse a sample sponsor roster by tier.",
    "refs": [
      "polar-sponsor-grid"
    ]
  },
  {
    "slug": "badge",
    "title": "Identity Badge",
    "section": "Identity",
    "resource": "elements-badge",
    "source": "https://www.tryelements.dev/r/ai-badge.json",
    "description": "Display a square badge with legible text and an optional identifier.",
    "refs": [
      "ai-badge"
    ]
  },
  {
    "slug": "sound-board",
    "title": "Sound Board",
    "section": "Audio",
    "resource": "elements-sound-board",
    "source": "https://www.tryelements.dev/r/sfx-ui.json",
    "description": "Play three original synthesized cues on request; nothing autoplays.",
    "refs": [
      "sfx-ui",
      "sfx-click",
      "sfx-error",
      "sfx-success"
    ]
  },
  {
    "slug": "image-contact-sheet",
    "title": "Image Contact Sheet",
    "section": "Files",
    "resource": "elements-image-contact-sheet",
    "source": "https://www.tryelements.dev/r/uploadthing-image-grid.json",
    "description": "Choose a local image to preview and clear it without uploading.",
    "refs": [
      "uploadthing-image-grid",
      "uploadthing-avatar"
    ]
  },
  {
    "slug": "revenue-ledger",
    "title": "Revenue Ledger",
    "section": "Billing",
    "resource": "elements-revenue-ledger",
    "source": "https://www.tryelements.dev/r/polar-revenue-card.json",
    "description": "Review fixture monthly revenue with exact totals and period change.",
    "refs": [
      "polar-revenue-card"
    ]
  },
  {
    "slug": "star-history",
    "title": "Star History",
    "section": "GitHub",
    "resource": "elements-star-history",
    "source": "https://www.tryelements.dev/r/github-stars.json",
    "description": "Read a cumulative star series and its exact values.",
    "refs": [
      "github-stars"
    ]
  },
  {
    "slug": "fixture-config",
    "title": "Fixture Configuration",
    "section": "Dev tools",
    "resource": "elements-fixture-config",
    "source": "https://www.tryelements.dev/r/env-editor.json",
    "description": "Edit a local configuration with no secret fields.",
    "refs": [
      "env-editor"
    ]
  },
  {
    "slug": "document-preview",
    "title": "Document Preview",
    "section": "Documents",
    "resource": "elements-document-preview",
    "source": "https://www.tryelements.dev/r/pdf-viewer.json",
    "description": "Read two bundled text pages using a local page selector; no PDF parser.",
    "refs": [
      "pdf-viewer"
    ]
  },
  {"slug": "theme-switcher-button", "resource": "elements-theme-switcher-button", "title": "Palette Cycle Button", "section": "Theme", "source": "https://www.tryelements.dev/r/theme-switcher-button.json", "description": "Switch the palette on the local preview with the published quesTUI tokens.", "refs": ["theme-switcher-button"]},
  {"slug": "theme-switcher-classic", "resource": "elements-theme-switcher-classic", "title": "Classic Light and Dark Switch", "section": "Theme", "source": "https://www.tryelements.dev/r/theme-switcher-classic.json", "description": "Switch the palette on the local preview with the published quesTUI tokens.", "refs": ["theme-switcher-classic"]},
  {"slug": "theme-switcher-multi-button", "resource": "elements-theme-switcher-multi-button", "title": "Palette Button Group", "section": "Theme", "source": "https://www.tryelements.dev/r/theme-switcher-multi-button.json", "description": "Switch the palette on the local preview with the published quesTUI tokens.", "refs": ["theme-switcher-multi-button"]},
  {"slug": "theme-switcher-switch", "resource": "elements-theme-switcher-switch", "title": "Accessible Theme Switch", "section": "Theme", "source": "https://www.tryelements.dev/r/theme-switcher-switch.json", "description": "Switch the palette on the local preview with the published quesTUI tokens.", "refs": ["theme-switcher-switch"]},
  {"slug": "theme-switcher-toggle", "resource": "elements-theme-switcher-toggle", "title": "Palette Toggle Button", "section": "Theme", "source": "https://www.tryelements.dev/r/theme-switcher-toggle.json", "description": "Switch the palette on the local preview with the published quesTUI tokens.", "refs": ["theme-switcher-toggle"]},
  {"slug": "palette-editor", "resource": "elements-palette-editor", "title": "Palette Role Editor", "section": "Theme", "source": "https://www.tryelements.dev/r/tinte-editor.json", "description": "Edit foreground and background roles, inspect contrast, and copy the scoped CSS.", "refs": ["tinte-editor"]},
  {"slug": "phase-text", "resource": "elements-phase-text", "title": "Phase Text Indicator", "section": "Motion", "source": "https://www.tryelements.dev/r/loader-glitch-text.json", "description": "Trigger one bounded motion cycle or present the equivalent static signal.", "refs": ["loader-glitch-text"]},
  {"slug": "helix-indicator", "resource": "elements-helix-indicator", "title": "Helix Indicator", "section": "Motion", "source": "https://www.tryelements.dev/r/loader-helix.json", "description": "Trigger one bounded motion cycle or present the equivalent static signal.", "refs": ["loader-helix"]},
  {"slug": "morph-indicator", "resource": "elements-morph-indicator", "title": "Morph Indicator", "section": "Motion", "source": "https://www.tryelements.dev/r/loader-morphing-blob.json", "description": "Trigger one bounded motion cycle or present the equivalent static signal.", "refs": ["loader-morphing-blob"]},
  {"slug": "repository-star", "resource": "elements-repository-star", "title": "Repository Star Action", "section": "GitHub", "source": "https://www.tryelements.dev/r/github-star-button.json", "description": "Open a configured repository and show its caller-supplied star count.", "refs": ["github-star-button"]},
];
