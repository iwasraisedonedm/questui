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
  {"slug": "document-preview", "title": "PDF Document Preview", "section": "Document capabilities", "resource": "elements-document-preview", "source": "https://www.tryelements.dev/r/pdf-viewer.json", "description": "Open, navigate and fit an actual portable document using single, continuous or cover-and-pairs layouts. Built-in uncompressed Courier subset; broader PDFs require an explicit host adapter.", "refs": ["pdf-viewer"]},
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
  {"slug": "sfx-boom", "title": "Boom SFX", "section": "Audio", "resource": "elements-sfx-boom", "source": "https://www.tryelements.dev/r/sfx-boom.json", "description": "An original synthesized boom cue, with a visual envelope and an explicit play control.", "refs": ["sfx-boom"]},
  {"slug": "sfx-drone", "title": "Drone SFX", "section": "Audio", "resource": "elements-sfx-drone", "source": "https://www.tryelements.dev/r/sfx-drone.json", "description": "An original synthesized drone cue, with a visual envelope and an explicit play control.", "refs": ["sfx-drone"]},
  {"slug": "sfx-glitch", "title": "Glitch SFX", "section": "Audio", "resource": "elements-sfx-glitch", "source": "https://www.tryelements.dev/r/sfx-glitch.json", "description": "An original synthesized glitch cue, with a visual envelope and an explicit play control.", "refs": ["sfx-glitch"]},
  {"slug": "sfx-keyboard", "title": "Keyboard SFX", "section": "Audio", "resource": "elements-sfx-keyboard", "source": "https://www.tryelements.dev/r/sfx-keyboard.json", "description": "An original synthesized keyboard cue, with a visual envelope and an explicit play control.", "refs": ["sfx-keyboard"]},
  {"slug": "sfx-magic-reveal", "title": "Magic Reveal SFX", "section": "Audio", "resource": "elements-sfx-magic-reveal", "source": "https://www.tryelements.dev/r/sfx-magic-reveal.json", "description": "An original synthesized magic reveal cue, with a visual envelope and an explicit play control.", "refs": ["sfx-magic-reveal"]},
  {"slug": "sfx-notification", "title": "Notification SFX", "section": "Audio", "resource": "elements-sfx-notification", "source": "https://www.tryelements.dev/r/sfx-notification.json", "description": "An original synthesized notification cue, with a visual envelope and an explicit play control.", "refs": ["sfx-notification"]},
  {"slug": "sfx-pop", "title": "Pop SFX", "section": "Audio", "resource": "elements-sfx-pop", "source": "https://www.tryelements.dev/r/sfx-pop.json", "description": "An original synthesized pop cue, with a visual envelope and an explicit play control.", "refs": ["sfx-pop"]},
  {"slug": "sfx-reverse-whoosh", "title": "Reverse Whoosh SFX", "section": "Audio", "resource": "elements-sfx-reverse-whoosh", "source": "https://www.tryelements.dev/r/sfx-reverse-whoosh.json", "description": "An original synthesized reverse whoosh cue, with a visual envelope and an explicit play control.", "refs": ["sfx-reverse-whoosh"]},
  {"slug": "sfx-riser", "title": "Riser SFX", "section": "Audio", "resource": "elements-sfx-riser", "source": "https://www.tryelements.dev/r/sfx-riser.json", "description": "An original synthesized riser cue, with a visual envelope and an explicit play control.", "refs": ["sfx-riser"]},
  {"slug": "sfx-shutter", "title": "Camera Shutter SFX", "section": "Audio", "resource": "elements-sfx-shutter", "source": "https://www.tryelements.dev/r/sfx-shutter.json", "description": "An original synthesized camera shutter cue, with a visual envelope and an explicit play control.", "refs": ["sfx-shutter"]},
  {"slug": "sfx-swoosh", "title": "Swoosh SFX", "section": "Audio", "resource": "elements-sfx-swoosh", "source": "https://www.tryelements.dev/r/sfx-swoosh.json", "description": "An original synthesized swoosh cue, with a visual envelope and an explicit play control.", "refs": ["sfx-swoosh"]},
  {"slug": "sfx-whoosh", "title": "Whoosh SFX", "section": "Audio", "resource": "elements-sfx-whoosh", "source": "https://www.tryelements.dev/r/sfx-whoosh.json", "description": "An original synthesized whoosh cue, with a visual envelope and an explicit play control.", "refs": ["sfx-whoosh"]},
  {"slug": "sfx-whoosh-alt1", "title": "Whoosh Alt 1 SFX", "section": "Audio", "resource": "elements-sfx-whoosh-alt1", "source": "https://www.tryelements.dev/r/sfx-whoosh-alt1.json", "description": "An original synthesized bright whoosh cue, with a visual envelope and an explicit play control.", "refs": ["sfx-whoosh-alt1"]},
  {"slug": "sfx-whoosh-alt2", "title": "Whoosh Alt 2 SFX", "section": "Audio", "resource": "elements-sfx-whoosh-alt2", "source": "https://www.tryelements.dev/r/sfx-whoosh-alt2.json", "description": "An original synthesized deep whoosh cue, with a visual envelope and an explicit play control.", "refs": ["sfx-whoosh-alt2"]},
  {"slug": "sfx-all", "title": "All SFX Bundle", "section": "Audio", "resource": "elements-sfx-all", "source": "https://www.tryelements.dev/r/sfx-all.json", "description": "Choose and test a set of distinct synthesized cues. Sound only plays on request.", "refs": ["sfx-all"]},
  {"slug": "sfx-cinematic", "title": "Cinematic SFX Bundle", "section": "Audio", "resource": "elements-sfx-cinematic", "source": "https://www.tryelements.dev/r/sfx-cinematic.json", "description": "Choose and test a set of distinct synthesized cues. Sound only plays on request.", "refs": ["sfx-cinematic"]},
  {"slug": "sfx-transitions", "title": "Transition SFX Bundle", "section": "Audio", "resource": "elements-sfx-transitions", "source": "https://www.tryelements.dev/r/sfx-transitions.json", "description": "Choose and test a set of distinct synthesized cues. Sound only plays on request.", "refs": ["sfx-transitions"]},
  {"slug": "tone-engine", "title": "Sound Engine", "section": "Audio", "resource": "elements-tone-engine", "source": "https://www.tryelements.dev/r/sound-engine.json", "description": "Select a synthesized cue, adjust level, and stop or replay without fetching audio.", "refs": ["sound-engine"]},
  {"slug": "cue-contract", "title": "Sound Types", "section": "Audio", "resource": "elements-cue-contract", "source": "https://www.tryelements.dev/r/sound-types.json", "description": "Inspect the typed, serializable cue parameters and confirm their waveform audibly.", "refs": ["sound-types"]},
  {"slug": "sound-action", "title": "Action Sound", "section": "Audio", "resource": "elements-sound-action", "source": "https://www.tryelements.dev/r/use-sound.json", "description": "Attach an original success, error or click cue to an ordinary accessible action.", "refs": ["use-sound"]},
  {"slug": "generate-badge", "title": "Generate Badge", "section": "Media", "resource": "elements-generate-badge", "source": "https://www.tryelements.dev/r/generate-badge.json", "description": "Create a badge from SVG and export PNG or JPEG locally.", "refs": ["generate-badge"]},
  {"slug": "og-image-explorer", "title": "OG Image Explorer", "section": "Media", "resource": "elements-og-image-explorer", "source": "https://www.tryelements.dev/r/og-image-explorer.json", "description": "Audit configured route images with grouping, filtering, and actual load status.", "refs": ["og-image-explorer"]},
  {"slug": "aws-amplify", "title": "AWS Amplify", "section": "Cloud service symbols", "resource": "elements-aws-amplify", "source": "https://www.tryelements.dev/r/aws-amplify.json", "description": "Terminal-native pictogram for frontend delivery. Original geometry, not an official provider logo.", "refs": ["aws-amplify"]},
  {"slug": "aws-api-gateway", "title": "Amazon API Gateway", "section": "Cloud service symbols", "resource": "elements-aws-api-gateway", "source": "https://www.tryelements.dev/r/aws-api-gateway.json", "description": "Terminal-native pictogram for aPI gateway. Original geometry, not an official provider logo.", "refs": ["aws-api-gateway"]},
  {"slug": "aws-appsync", "title": "AWS AppSync", "section": "Cloud service symbols", "resource": "elements-aws-appsync", "source": "https://www.tryelements.dev/r/aws-appsync.json", "description": "Terminal-native pictogram for graphQL synchronization. Original geometry, not an official provider logo.", "refs": ["aws-appsync"]},
  {"slug": "aws-athena", "title": "Amazon Athena", "section": "Cloud service symbols", "resource": "elements-aws-athena", "source": "https://www.tryelements.dev/r/aws-athena.json", "description": "Terminal-native pictogram for query data in place. Original geometry, not an official provider logo.", "refs": ["aws-athena"]},
  {"slug": "aws-bedrock", "title": "Amazon Bedrock", "section": "Cloud service symbols", "resource": "elements-aws-bedrock", "source": "https://www.tryelements.dev/r/aws-bedrock.json", "description": "Terminal-native pictogram for foundation model access. Original geometry, not an official provider logo.", "refs": ["aws-bedrock"]},
  {"slug": "aws-cloudformation", "title": "AWS CloudFormation", "section": "Cloud service symbols", "resource": "elements-aws-cloudformation", "source": "https://www.tryelements.dev/r/aws-cloudformation.json", "description": "Terminal-native pictogram for infrastructure templates. Original geometry, not an official provider logo.", "refs": ["aws-cloudformation"]},
  {"slug": "aws-cloudfront", "title": "Amazon CloudFront", "section": "Cloud service symbols", "resource": "elements-aws-cloudfront", "source": "https://www.tryelements.dev/r/aws-cloudfront.json", "description": "Terminal-native pictogram for content distribution. Original geometry, not an official provider logo.", "refs": ["aws-cloudfront"]},
  {"slug": "aws-cloudwatch", "title": "Amazon CloudWatch", "section": "Cloud service symbols", "resource": "elements-aws-cloudwatch", "source": "https://www.tryelements.dev/r/aws-cloudwatch.json", "description": "Terminal-native pictogram for metrics and alarms. Original geometry, not an official provider logo.", "refs": ["aws-cloudwatch"]},
  {"slug": "aws-codebuild", "title": "AWS CodeBuild", "section": "Cloud service symbols", "resource": "elements-aws-codebuild", "source": "https://www.tryelements.dev/r/aws-codebuild.json", "description": "Terminal-native pictogram for managed builds. Original geometry, not an official provider logo.", "refs": ["aws-codebuild"]},
  {"slug": "aws-codecommit", "title": "AWS CodeCommit", "section": "Cloud service symbols", "resource": "elements-aws-codecommit", "source": "https://www.tryelements.dev/r/aws-codecommit.json", "description": "Terminal-native pictogram for version control. Original geometry, not an official provider logo.", "refs": ["aws-codecommit"]},
  {"slug": "aws-codedeploy", "title": "AWS CodeDeploy", "section": "Cloud service symbols", "resource": "elements-aws-codedeploy", "source": "https://www.tryelements.dev/r/aws-codedeploy.json", "description": "Terminal-native pictogram for application deployment. Original geometry, not an official provider logo.", "refs": ["aws-codedeploy"]},
  {"slug": "aws-codepipeline", "title": "AWS CodePipeline", "section": "Cloud service symbols", "resource": "elements-aws-codepipeline", "source": "https://www.tryelements.dev/r/aws-codepipeline.json", "description": "Terminal-native pictogram for continuous delivery. Original geometry, not an official provider logo.", "refs": ["aws-codepipeline"]},
  {"slug": "aws-cognito", "title": "Amazon Cognito", "section": "Cloud service symbols", "resource": "elements-aws-cognito", "source": "https://www.tryelements.dev/r/aws-cognito.json", "description": "Terminal-native pictogram for user identity. Original geometry, not an official provider logo.", "refs": ["aws-cognito"]},
  {"slug": "aws-dynamodb", "title": "Amazon DynamoDB", "section": "Cloud service symbols", "resource": "elements-aws-dynamodb", "source": "https://www.tryelements.dev/r/aws-dynamodb.json", "description": "Terminal-native pictogram for key-value database. Original geometry, not an official provider logo.", "refs": ["aws-dynamodb"]},
  {"slug": "aws-ec2", "title": "Amazon EC2", "section": "Cloud service symbols", "resource": "elements-aws-ec2", "source": "https://www.tryelements.dev/r/aws-ec2.json", "description": "Terminal-native pictogram for virtual machines. Original geometry, not an official provider logo.", "refs": ["aws-ec2"]},
  {"slug": "aws-ecs", "title": "Amazon ECS", "section": "Cloud service symbols", "resource": "elements-aws-ecs", "source": "https://www.tryelements.dev/r/aws-ecs.json", "description": "Terminal-native pictogram for container orchestration. Original geometry, not an official provider logo.", "refs": ["aws-ecs"]},
  {"slug": "aws-eks", "title": "Amazon EKS", "section": "Cloud service symbols", "resource": "elements-aws-eks", "source": "https://www.tryelements.dev/r/aws-eks.json", "description": "Terminal-native pictogram for kubernetes clusters. Original geometry, not an official provider logo.", "refs": ["aws-eks"]},
  {"slug": "aws-elastic-beanstalk", "title": "AWS Elastic Beanstalk", "section": "Cloud service symbols", "resource": "elements-aws-elastic-beanstalk", "source": "https://www.tryelements.dev/r/aws-elastic-beanstalk.json", "description": "Terminal-native pictogram for application platform. Original geometry, not an official provider logo.", "refs": ["aws-elastic-beanstalk"]},
  {"slug": "aws-eventbridge", "title": "Amazon EventBridge", "section": "Cloud service symbols", "resource": "elements-aws-eventbridge", "source": "https://www.tryelements.dev/r/aws-eventbridge.json", "description": "Terminal-native pictogram for event routing. Original geometry, not an official provider logo.", "refs": ["aws-eventbridge"]},
  {"slug": "aws-fargate", "title": "AWS Fargate", "section": "Cloud service symbols", "resource": "elements-aws-fargate", "source": "https://www.tryelements.dev/r/aws-fargate.json", "description": "Terminal-native pictogram for serverless containers. Original geometry, not an official provider logo.", "refs": ["aws-fargate"]},
  {"slug": "aws-glue", "title": "AWS Glue", "section": "Cloud service symbols", "resource": "elements-aws-glue", "source": "https://www.tryelements.dev/r/aws-glue.json", "description": "Terminal-native pictogram for data integration. Original geometry, not an official provider logo.", "refs": ["aws-glue"]},
  {"slug": "aws-iam", "title": "AWS IAM", "section": "Cloud service symbols", "resource": "elements-aws-iam", "source": "https://www.tryelements.dev/r/aws-iam.json", "description": "Terminal-native pictogram for access management. Original geometry, not an official provider logo.", "refs": ["aws-iam"]},
  {"slug": "aws-kinesis", "title": "Amazon Kinesis", "section": "Cloud service symbols", "resource": "elements-aws-kinesis", "source": "https://www.tryelements.dev/r/aws-kinesis.json", "description": "Terminal-native pictogram for stream processing. Original geometry, not an official provider logo.", "refs": ["aws-kinesis"]},
  {"slug": "aws-kms", "title": "AWS KMS", "section": "Cloud service symbols", "resource": "elements-aws-kms", "source": "https://www.tryelements.dev/r/aws-kms.json", "description": "Terminal-native pictogram for encryption keys. Original geometry, not an official provider logo.", "refs": ["aws-kms"]},
  {"slug": "aws-lambda", "title": "AWS Lambda", "section": "Cloud service symbols", "resource": "elements-aws-lambda", "source": "https://www.tryelements.dev/r/aws-lambda.json", "description": "Terminal-native pictogram for event-driven functions. Original geometry, not an official provider logo.", "refs": ["aws-lambda"]},
  {"slug": "aws-rds", "title": "Amazon RDS", "section": "Cloud service symbols", "resource": "elements-aws-rds", "source": "https://www.tryelements.dev/r/aws-rds.json", "description": "Terminal-native pictogram for managed relational databases. Original geometry, not an official provider logo.", "refs": ["aws-rds"]},
  {"slug": "aws-redshift", "title": "Amazon Redshift", "section": "Cloud service symbols", "resource": "elements-aws-redshift", "source": "https://www.tryelements.dev/r/aws-redshift.json", "description": "Terminal-native pictogram for data warehouse. Original geometry, not an official provider logo.", "refs": ["aws-redshift"]},
  {"slug": "aws-route53", "title": "Amazon Route 53", "section": "Cloud service symbols", "resource": "elements-aws-route53", "source": "https://www.tryelements.dev/r/aws-route53.json", "description": "Terminal-native pictogram for domain name routing. Original geometry, not an official provider logo.", "refs": ["aws-route53"]},
  {"slug": "aws-s3", "title": "Amazon S3", "section": "Cloud service symbols", "resource": "elements-aws-s3", "source": "https://www.tryelements.dev/r/aws-s3.json", "description": "Terminal-native pictogram for object storage. Original geometry, not an official provider logo.", "refs": ["aws-s3"]},
  {"slug": "aws-sagemaker", "title": "Amazon SageMaker", "section": "Cloud service symbols", "resource": "elements-aws-sagemaker", "source": "https://www.tryelements.dev/r/aws-sagemaker.json", "description": "Terminal-native pictogram for model development. Original geometry, not an official provider logo.", "refs": ["aws-sagemaker"]},
  {"slug": "aws-secrets-manager", "title": "AWS Secrets Manager", "section": "Cloud service symbols", "resource": "elements-aws-secrets-manager", "source": "https://www.tryelements.dev/r/aws-secrets-manager.json", "description": "Terminal-native pictogram for secrets lifecycle. Original geometry, not an official provider logo.", "refs": ["aws-secrets-manager"]},
  {"slug": "aws-sns", "title": "Amazon SNS", "section": "Cloud service symbols", "resource": "elements-aws-sns", "source": "https://www.tryelements.dev/r/aws-sns.json", "description": "Terminal-native pictogram for topic distribution. Original geometry, not an official provider logo.", "refs": ["aws-sns"]},
  {"slug": "aws-sqs", "title": "Amazon SQS", "section": "Cloud service symbols", "resource": "elements-aws-sqs", "source": "https://www.tryelements.dev/r/aws-sqs.json", "description": "Terminal-native pictogram for message queues. Original geometry, not an official provider logo.", "refs": ["aws-sqs"]},
  {"slug": "aws-step-functions", "title": "AWS Step Functions", "section": "Cloud service symbols", "resource": "elements-aws-step-functions", "source": "https://www.tryelements.dev/r/aws-step-functions.json", "description": "Terminal-native pictogram for workflow state machines. Original geometry, not an official provider logo.", "refs": ["aws-step-functions"]},
  {"slug": "aws-vpc", "title": "Amazon VPC", "section": "Cloud service symbols", "resource": "elements-aws-vpc", "source": "https://www.tryelements.dev/r/aws-vpc.json", "description": "Terminal-native pictogram for private network boundary. Original geometry, not an official provider logo.", "refs": ["aws-vpc"]},
  {"slug": "aws-analytics", "title": "AWS Analytics", "section": "Cloud service symbols", "resource": "elements-aws-analytics", "source": "https://www.tryelements.dev/r/aws-analytics.json", "description": "Browse 4 distinct terminal service symbols with local filtering and a monochrome mode. No official artwork.", "refs": ["aws-analytics"]},
  {"slug": "aws-compute", "title": "AWS Compute", "section": "Cloud service symbols", "resource": "elements-aws-compute", "source": "https://www.tryelements.dev/r/aws-compute.json", "description": "Browse 4 distinct terminal service symbols with local filtering and a monochrome mode. No official artwork.", "refs": ["aws-compute"]},
  {"slug": "aws-database", "title": "AWS Database", "section": "Cloud service symbols", "resource": "elements-aws-database", "source": "https://www.tryelements.dev/r/aws-database.json", "description": "Browse 2 distinct terminal service symbols with local filtering and a monochrome mode. No official artwork.", "refs": ["aws-database"]},
  {"slug": "aws-devtools", "title": "AWS Developer Tools", "section": "Cloud service symbols", "resource": "elements-aws-devtools", "source": "https://www.tryelements.dev/r/aws-devtools.json", "description": "Browse 6 distinct terminal service symbols with local filtering and a monochrome mode. No official artwork.", "refs": ["aws-devtools"]},
  {"slug": "aws-messaging", "title": "AWS Messaging", "section": "Cloud service symbols", "resource": "elements-aws-messaging", "source": "https://www.tryelements.dev/r/aws-messaging.json", "description": "Browse 3 distinct terminal service symbols with local filtering and a monochrome mode. No official artwork.", "refs": ["aws-messaging"]},
  {"slug": "aws-ml", "title": "AWS Machine Learning", "section": "Cloud service symbols", "resource": "elements-aws-ml", "source": "https://www.tryelements.dev/r/aws-ml.json", "description": "Browse 2 distinct terminal service symbols with local filtering and a monochrome mode. No official artwork.", "refs": ["aws-ml"]},
  {"slug": "aws-monitoring", "title": "AWS Monitoring", "section": "Cloud service symbols", "resource": "elements-aws-monitoring", "source": "https://www.tryelements.dev/r/aws-monitoring.json", "description": "Browse 1 distinct terminal service symbols with local filtering and a monochrome mode. No official artwork.", "refs": ["aws-monitoring"]},
  {"slug": "aws-networking", "title": "AWS Networking", "section": "Cloud service symbols", "resource": "elements-aws-networking", "source": "https://www.tryelements.dev/r/aws-networking.json", "description": "Browse 5 distinct terminal service symbols with local filtering and a monochrome mode. No official artwork.", "refs": ["aws-networking"]},
  {"slug": "aws-security", "title": "AWS Security", "section": "Cloud service symbols", "resource": "elements-aws-security", "source": "https://www.tryelements.dev/r/aws-security.json", "description": "Browse 4 distinct terminal service symbols with local filtering and a monochrome mode. No official artwork.", "refs": ["aws-security"]},
  {"slug": "aws-serverless", "title": "AWS Serverless", "section": "Cloud service symbols", "resource": "elements-aws-serverless", "source": "https://www.tryelements.dev/r/aws-serverless.json", "description": "Browse 3 distinct terminal service symbols with local filtering and a monochrome mode. No official artwork.", "refs": ["aws-serverless"]},
  {"slug": "aws-storage", "title": "AWS Storage", "section": "Cloud service symbols", "resource": "elements-aws-storage", "source": "https://www.tryelements.dev/r/aws-storage.json", "description": "Browse 1 distinct terminal service symbols with local filtering and a monochrome mode. No official artwork.", "refs": ["aws-storage"]},
  {"slug": "aws-all", "title": "AWS All Services", "section": "Cloud service symbols", "resource": "elements-aws-all", "source": "https://www.tryelements.dev/r/aws-all.json", "description": "Browse 35 distinct terminal service symbols with local filtering and a monochrome mode. No official artwork.", "refs": ["aws-all"]},
  {"slug": "hook-auto-format", "title": "Format After Edit", "section": "Host workflow recipes", "resource": "elements-hook-auto-format", "source": "https://www.tryelements.dev/r/hook-auto-format.json", "description": "Choose a local text format and inspect the resulting content.", "refs": ["hook-auto-format"]},
  {"slug": "hook-cat-sounds", "title": "Cat Event Sound", "section": "Host workflow recipes", "resource": "elements-hook-cat-sounds", "source": "https://www.tryelements.dev/r/hook-cat-sounds.json", "description": "Play an original locally synthesized attention chirp; no downloaded audio.", "refs": ["hook-cat-sounds"]},
  {"slug": "hook-context-monitor", "title": "Context Budget Monitor", "section": "Host workflow recipes", "resource": "elements-hook-context-monitor", "source": "https://www.tryelements.dev/r/hook-context-monitor.json", "description": "Enter a remaining budget and observe explicit 40%, 25% and 15% thresholds.", "refs": ["hook-context-monitor"]},
  {"slug": "hook-guard-branch", "title": "Protected Branch Guard", "section": "Host workflow recipes", "resource": "elements-hook-guard-branch", "source": "https://www.tryelements.dev/r/hook-guard-branch.json", "description": "Evaluate an attempted push target against exact protected branch names.", "refs": ["hook-guard-branch"]},
  {"slug": "hook-guard-destructive", "title": "Destructive Action Guard", "section": "Host workflow recipes", "resource": "elements-hook-guard-destructive", "source": "https://www.tryelements.dev/r/hook-guard-destructive.json", "description": "Test an action category. This browser fixture never runs a command.", "refs": ["hook-guard-destructive"]},
  {"slug": "hook-guard-secrets", "title": "Sensitive Path Guard", "section": "Host workflow recipes", "resource": "elements-hook-guard-secrets", "source": "https://www.tryelements.dev/r/hook-guard-secrets.json", "description": "Test a path, without opening files or reading credentials.", "refs": ["hook-guard-secrets"]},
  {"slug": "hook-notify-discord", "title": "Discord Notification Recipe", "section": "Host workflow recipes", "resource": "elements-hook-notify-discord", "source": "https://www.tryelements.dev/r/hook-notify-discord.json", "description": "Generate a Discord-shaped event payload locally. Nothing is sent.", "refs": ["hook-notify-discord"]},
  {"slug": "hook-notify-macos", "title": "macOS Notification Recipe", "section": "Host workflow recipes", "resource": "elements-hook-notify-macos", "source": "https://www.tryelements.dev/r/hook-notify-macos.json", "description": "Prepare a local title and message for the caller\u2019s macOS notification bridge.", "refs": ["hook-notify-macos"]},
  {"slug": "hook-notify-slack", "title": "Slack Notification Recipe", "section": "Host workflow recipes", "resource": "elements-hook-notify-slack", "source": "https://www.tryelements.dev/r/hook-notify-slack.json", "description": "Generate a Slack-shaped event payload locally. Nothing is sent.", "refs": ["hook-notify-slack"]},
  {"slug": "hook-notify-sound", "title": "Event Sound Recipe", "section": "Host workflow recipes", "resource": "elements-hook-notify-sound", "source": "https://www.tryelements.dev/r/hook-notify-sound.json", "description": "Preview short, distinct audio cues for input and completion.", "refs": ["hook-notify-sound"]},
  {"slug": "hook-notify-telegram", "title": "Telegram Notification Recipe", "section": "Host workflow recipes", "resource": "elements-hook-notify-telegram", "source": "https://www.tryelements.dev/r/hook-notify-telegram.json", "description": "Generate a Telegram-shaped event body locally. Nothing is sent.", "refs": ["hook-notify-telegram"]},
  {"slug": "hook-session-summary", "title": "Session Summary Recipe", "section": "Host workflow recipes", "resource": "elements-hook-session-summary", "source": "https://www.tryelements.dev/r/hook-session-summary.json", "description": "Compose a local session summary from the supplied activities.", "refs": ["hook-session-summary"]},
  {"slug": "clerk-oauth-buttons", "title": "Social Sign-in Buttons", "section": "Identity workflows", "resource": "elements-clerk-oauth-buttons", "source": "https://www.tryelements.dev/r/clerk-oauth-buttons.json", "description": "Try labeled providers, square icon-only controls, and horizontal or vertical arrangements.", "refs": ["clerk-oauth-buttons"]},
  {"slug": "clerk-sign-in", "title": "Local Sign-in Flow", "section": "Identity workflows", "resource": "elements-clerk-sign-in", "source": "https://www.tryelements.dev/r/clerk-sign-in.json", "description": "Inspect an email-to-password flow, alternative provider choices and a reset boundary.", "refs": ["clerk-sign-in"]},
  {"slug": "clerk-sign-up", "title": "Local Sign-up Flow", "section": "Identity workflows", "resource": "elements-clerk-sign-up", "source": "https://www.tryelements.dev/r/clerk-sign-up.json", "description": "Step through a sample account, password strength, and six-digit verification.", "refs": ["clerk-sign-up"]},
  {"slug": "clerk-waitlist", "title": "Local Waitlist Flow", "section": "Identity workflows", "resource": "elements-clerk-waitlist", "source": "https://www.tryelements.dev/r/clerk-waitlist.json", "description": "Join a deterministic sample waitlist and inspect the queue position.", "refs": ["clerk-waitlist"]},
  {"slug": "use-ai-avatar", "title": "Avatar Style Workbench", "section": "Identity and request workflows", "resource": "elements-use-ai-avatar", "source": "https://www.tryelements.dev/r/use-ai-avatar.json", "description": "Compare local image styles and export a PNG; an explicit optional host adapter can provide a generated image.", "refs": ["use-ai-avatar"]},
  {"slug": "webhook-tester", "title": "Webhook Request Workbench", "section": "Identity and request workflows", "resource": "elements-webhook-tester", "source": "https://www.tryelements.dev/r/webhook-tester.json", "description": "Prepare method, headers, and JSON, inspect an honest fixture response or connect one explicit same-origin endpoint.", "refs": ["webhook-tester"]},
  {"slug": "npm-logo", "title": "npm Terminal Symbol", "section": "Developer identity symbols", "resource": "elements-npm-logo", "source": "https://www.tryelements.dev/r/npm-logo.json", "description": "Original terminal pictogram for JavaScript package registry. This is not official logo artwork.", "refs": ["npm-logo"]},
  {"slug": "pnpm-logo", "title": "pnpm Terminal Symbol", "section": "Developer identity symbols", "resource": "elements-pnpm-logo", "source": "https://www.tryelements.dev/r/pnpm-logo.json", "description": "Original terminal pictogram for Workspace package manager. This is not official logo artwork.", "refs": ["pnpm-logo"]},
  {"slug": "yarn-logo", "title": "Yarn Terminal Symbol", "section": "Developer identity symbols", "resource": "elements-yarn-logo", "source": "https://www.tryelements.dev/r/yarn-logo.json", "description": "Original terminal pictogram for JavaScript package manager. This is not official logo artwork.", "refs": ["yarn-logo"]},
  {"slug": "bun-logo", "title": "Bun Terminal Symbol", "section": "Developer identity symbols", "resource": "elements-bun-logo", "source": "https://www.tryelements.dev/r/bun-logo.json", "description": "Original terminal pictogram for JavaScript runtime and package manager. This is not official logo artwork.", "refs": ["bun-logo"]},
  {"slug": "bash-logo", "title": "Bash Terminal Symbol", "section": "Developer identity symbols", "resource": "elements-bash-logo", "source": "https://www.tryelements.dev/r/bash-logo.json", "description": "Original terminal pictogram for Command shell. This is not official logo artwork.", "refs": ["bash-logo"]},
  {"slug": "cplusplus-logo", "title": "C++ Terminal Symbol", "section": "Developer identity symbols", "resource": "elements-cplusplus-logo", "source": "https://www.tryelements.dev/r/cplusplus-logo.json", "description": "Original terminal pictogram for Systems language. This is not official logo artwork.", "refs": ["cplusplus-logo"]},
  {"slug": "css-logo", "title": "CSS Terminal Symbol", "section": "Developer identity symbols", "resource": "elements-css-logo", "source": "https://www.tryelements.dev/r/css-logo.json", "description": "Original terminal pictogram for Presentation rules. This is not official logo artwork.", "refs": ["css-logo"]},
  {"slug": "go-logo", "title": "Go Terminal Symbol", "section": "Developer identity symbols", "resource": "elements-go-logo", "source": "https://www.tryelements.dev/r/go-logo.json", "description": "Original terminal pictogram for Concurrent systems language. This is not official logo artwork.", "refs": ["go-logo"]},
  {"slug": "html-logo", "title": "HTML Terminal Symbol", "section": "Developer identity symbols", "resource": "elements-html-logo", "source": "https://www.tryelements.dev/r/html-logo.json", "description": "Original terminal pictogram for Semantic document markup. This is not official logo artwork.", "refs": ["html-logo"]},
  {"slug": "java-logo", "title": "Java Terminal Symbol", "section": "Developer identity symbols", "resource": "elements-java-logo", "source": "https://www.tryelements.dev/r/java-logo.json", "description": "Original terminal pictogram for Virtual-machine language. This is not official logo artwork.", "refs": ["java-logo"]},
  {"slug": "javascript-logo", "title": "JavaScript Terminal Symbol", "section": "Developer identity symbols", "resource": "elements-javascript-logo", "source": "https://www.tryelements.dev/r/javascript-logo.json", "description": "Original terminal pictogram for Browser and server language. This is not official logo artwork.", "refs": ["javascript-logo"]},
  {"slug": "json-logo", "title": "JSON Terminal Symbol", "section": "Developer identity symbols", "resource": "elements-json-logo", "source": "https://www.tryelements.dev/r/json-logo.json", "description": "Original terminal pictogram for Structured interchange format. This is not official logo artwork.", "refs": ["json-logo"]},
  {"slug": "kotlin-logo", "title": "Kotlin Terminal Symbol", "section": "Developer identity symbols", "resource": "elements-kotlin-logo", "source": "https://www.tryelements.dev/r/kotlin-logo.json", "description": "Original terminal pictogram for JVM and multiplatform language. This is not official logo artwork.", "refs": ["kotlin-logo"]},
  {"slug": "python-logo", "title": "Python Terminal Symbol", "section": "Developer identity symbols", "resource": "elements-python-logo", "source": "https://www.tryelements.dev/r/python-logo.json", "description": "Original terminal pictogram for General-purpose scripting language. This is not official logo artwork.", "refs": ["python-logo"]},
  {"slug": "ruby-logo", "title": "Ruby Terminal Symbol", "section": "Developer identity symbols", "resource": "elements-ruby-logo", "source": "https://www.tryelements.dev/r/ruby-logo.json", "description": "Original terminal pictogram for General-purpose dynamic language. This is not official logo artwork.", "refs": ["ruby-logo"]},
  {"slug": "rust-logo", "title": "Rust Terminal Symbol", "section": "Developer identity symbols", "resource": "elements-rust-logo", "source": "https://www.tryelements.dev/r/rust-logo.json", "description": "Original terminal pictogram for Memory-safe systems language. This is not official logo artwork.", "refs": ["rust-logo"]},
  {"slug": "sql-logo", "title": "SQL Terminal Symbol", "section": "Developer identity symbols", "resource": "elements-sql-logo", "source": "https://www.tryelements.dev/r/sql-logo.json", "description": "Original terminal pictogram for Relational query language. This is not official logo artwork.", "refs": ["sql-logo"]},
  {"slug": "swift-logo", "title": "Swift Terminal Symbol", "section": "Developer identity symbols", "resource": "elements-swift-logo", "source": "https://www.tryelements.dev/r/swift-logo.json", "description": "Original terminal pictogram for Compiled application language. This is not official logo artwork.", "refs": ["swift-logo"]},
  {"slug": "typescript-logo", "title": "TypeScript Terminal Symbol", "section": "Developer identity symbols", "resource": "elements-typescript-logo", "source": "https://www.tryelements.dev/r/typescript-logo.json", "description": "Original terminal pictogram for Typed JavaScript language. This is not official logo artwork.", "refs": ["typescript-logo"]},
  {"slug": "package-managers", "title": "Package Manager Symbol Index", "section": "Developer identity symbols", "resource": "elements-package-managers", "source": "https://www.tryelements.dev/r/package-managers.json", "description": "An original searchable terminal symbol collection with a monochrome option.", "refs": ["package-managers"]},
  {"slug": "programming-languages", "title": "Programming Language Symbol Index", "section": "Developer identity symbols", "resource": "elements-programming-languages", "source": "https://www.tryelements.dev/r/programming-languages.json", "description": "An original searchable terminal symbol collection with a monochrome option.", "refs": ["programming-languages"]},
  {"slug": "pdf-utils", "title": "PDF Utility Workbench", "section": "Document capabilities", "resource": "elements-pdf-utils", "source": "https://www.tryelements.dev/r/pdf-utils.json", "description": "Inspect metadata, search actual text, generate PNGs and export valid PDF page ranges. Built-in uncompressed Courier subset; broader PDFs require an explicit host adapter.", "refs": ["pdf-utils"]},
  {"slug": "ably-logo", "title": "Ably Terminal Symbol", "section": "Infrastructure and tooling symbols", "resource": "elements-ably-logo", "source": "https://www.tryelements.dev/r/ably-logo.json", "description": "Original terminal pictogram for Realtime event delivery. This is not official logo artwork.", "refs": ["ably-logo"]},
  {"slug": "aws-logo", "title": "AWS Terminal Symbol", "section": "Infrastructure and tooling symbols", "resource": "elements-aws-logo", "source": "https://www.tryelements.dev/r/aws-logo.json", "description": "Original terminal pictogram for Cloud infrastructure layers. This is not official logo artwork.", "refs": ["aws-logo"]},
  {"slug": "cloudflare-logo", "title": "Cloudflare Terminal Symbol", "section": "Infrastructure and tooling symbols", "resource": "elements-cloudflare-logo", "source": "https://www.tryelements.dev/r/cloudflare-logo.json", "description": "Original terminal pictogram for Edge network and request routing. This is not official logo artwork.", "refs": ["cloudflare-logo"]},
  {"slug": "cloudinary-logo", "title": "Cloudinary Terminal Symbol", "section": "Infrastructure and tooling symbols", "resource": "elements-cloudinary-logo", "source": "https://www.tryelements.dev/r/cloudinary-logo.json", "description": "Original terminal pictogram for Media transformation pipeline. This is not official logo artwork.", "refs": ["cloudinary-logo"]},
  {"slug": "docker-logo", "title": "Docker Terminal Symbol", "section": "Infrastructure and tooling symbols", "resource": "elements-docker-logo", "source": "https://www.tryelements.dev/r/docker-logo.json", "description": "Original terminal pictogram for Isolated application containers. This is not official logo artwork.", "refs": ["docker-logo"]},
  {"slug": "flyio-logo", "title": "Fly.io Terminal Symbol", "section": "Infrastructure and tooling symbols", "resource": "elements-flyio-logo", "source": "https://www.tryelements.dev/r/flyio-logo.json", "description": "Original terminal pictogram for Region-to-region application hosting. This is not official logo artwork.", "refs": ["flyio-logo"]},
  {"slug": "modal-logo", "title": "Modal Terminal Symbol", "section": "Infrastructure and tooling symbols", "resource": "elements-modal-logo", "source": "https://www.tryelements.dev/r/modal-logo.json", "description": "Original terminal pictogram for On-demand compute workers. This is not official logo artwork.", "refs": ["modal-logo"]},
  {"slug": "render-logo", "title": "Render Terminal Symbol", "section": "Infrastructure and tooling symbols", "resource": "elements-render-logo", "source": "https://www.tryelements.dev/r/render-logo.json", "description": "Original terminal pictogram for Build and service deployment. This is not official logo artwork.", "refs": ["render-logo"]},
  {"slug": "railway-logo", "title": "Railway Terminal Symbol", "section": "Infrastructure and tooling symbols", "resource": "elements-railway-logo", "source": "https://www.tryelements.dev/r/railway-logo.json", "description": "Original terminal pictogram for Multi-service delivery track. This is not official logo artwork.", "refs": ["railway-logo"]},
  {"slug": "vercel-logo", "title": "Vercel Terminal Symbol", "section": "Infrastructure and tooling symbols", "resource": "elements-vercel-logo", "source": "https://www.tryelements.dev/r/vercel-logo.json", "description": "Original terminal pictogram for Web application release. This is not official logo artwork.", "refs": ["vercel-logo"]},
  {"slug": "terraform-logo", "title": "Terraform Terminal Symbol", "section": "Infrastructure and tooling symbols", "resource": "elements-terraform-logo", "source": "https://www.tryelements.dev/r/terraform-logo.json", "description": "Original terminal pictogram for Declarative infrastructure modules. This is not official logo artwork.", "refs": ["terraform-logo"]},
  {"slug": "upstash-logo", "title": "Upstash Terminal Symbol", "section": "Infrastructure and tooling symbols", "resource": "elements-upstash-logo", "source": "https://www.tryelements.dev/r/upstash-logo.json", "description": "Original terminal pictogram for Managed low-latency storage. This is not official logo artwork.", "refs": ["upstash-logo"]},
  {"slug": "postgresql-logo", "title": "PostgreSQL Terminal Symbol", "section": "Infrastructure and tooling symbols", "resource": "elements-postgresql-logo", "source": "https://www.tryelements.dev/r/postgresql-logo.json", "description": "Original terminal pictogram for Relational database and query table. This is not official logo artwork.", "refs": ["postgresql-logo"]},
  {"slug": "mongodb-logo", "title": "MongoDB Terminal Symbol", "section": "Infrastructure and tooling symbols", "resource": "elements-mongodb-logo", "source": "https://www.tryelements.dev/r/mongodb-logo.json", "description": "Original terminal pictogram for Document store with indexed fields. This is not official logo artwork.", "refs": ["mongodb-logo"]},
  {"slug": "redis-logo", "title": "Redis Terminal Symbol", "section": "Infrastructure and tooling symbols", "resource": "elements-redis-logo", "source": "https://www.tryelements.dev/r/redis-logo.json", "description": "Original terminal pictogram for Cache keyed by expiration. This is not official logo artwork.", "refs": ["redis-logo"]},
  {"slug": "neon-logo", "title": "Neon Terminal Symbol", "section": "Infrastructure and tooling symbols", "resource": "elements-neon-logo", "source": "https://www.tryelements.dev/r/neon-logo.json", "description": "Original terminal pictogram for Branchable database environment. This is not official logo artwork.", "refs": ["neon-logo"]},
  {"slug": "supabase-logo", "title": "Supabase Terminal Symbol", "section": "Infrastructure and tooling symbols", "resource": "elements-supabase-logo", "source": "https://www.tryelements.dev/r/supabase-logo.json", "description": "Original terminal pictogram for Application data and identity service. This is not official logo artwork.", "refs": ["supabase-logo"]},
  {"slug": "biome-logo", "title": "Biome Terminal Symbol", "section": "Infrastructure and tooling symbols", "resource": "elements-biome-logo", "source": "https://www.tryelements.dev/r/biome-logo.json", "description": "Original terminal pictogram for Code formatter and lint checks. This is not official logo artwork.", "refs": ["biome-logo"]},
  {"slug": "vite-logo", "title": "Vite Terminal Symbol", "section": "Infrastructure and tooling symbols", "resource": "elements-vite-logo", "source": "https://www.tryelements.dev/r/vite-logo.json", "description": "Original terminal pictogram for Frontend development feedback. This is not official logo artwork.", "refs": ["vite-logo"]},
  {"slug": "storybook-logo", "title": "Storybook Terminal Symbol", "section": "Infrastructure and tooling symbols", "resource": "elements-storybook-logo", "source": "https://www.tryelements.dev/r/storybook-logo.json", "description": "Original terminal pictogram for Interactive component specimens. This is not official logo artwork.", "refs": ["storybook-logo"]},
  {"slug": "figma-logo", "title": "Figma Terminal Symbol", "section": "Infrastructure and tooling symbols", "resource": "elements-figma-logo", "source": "https://www.tryelements.dev/r/figma-logo.json", "description": "Original terminal pictogram for Shared interface layout and design. This is not official logo artwork.", "refs": ["figma-logo"]},
  {"slug": "github-logo", "title": "GitHub Terminal Symbol", "section": "Infrastructure and tooling symbols", "resource": "elements-github-logo", "source": "https://www.tryelements.dev/r/github-logo.json", "description": "Original terminal pictogram for Source repository and review. This is not official logo artwork.", "refs": ["github-logo"]},
  {"slug": "gitlab-logo", "title": "GitLab Terminal Symbol", "section": "Infrastructure and tooling symbols", "resource": "elements-gitlab-logo", "source": "https://www.tryelements.dev/r/gitlab-logo.json", "description": "Original terminal pictogram for Integrated pipeline and source review. This is not official logo artwork.", "refs": ["gitlab-logo"]},
  {"slug": "sentry-logo", "title": "Sentry Terminal Symbol", "section": "Infrastructure and tooling symbols", "resource": "elements-sentry-logo", "source": "https://www.tryelements.dev/r/sentry-logo.json", "description": "Original terminal pictogram for Exceptions and error tracing. This is not official logo artwork.", "refs": ["sentry-logo"]},
  {"slug": "cloud-infrastructure", "title": "Cloud Infrastructure Symbol Index", "section": "Infrastructure and tooling symbols", "resource": "elements-cloud-infrastructure", "source": "https://www.tryelements.dev/r/cloud-infrastructure.json", "description": "An original searchable terminal symbol collection with a monochrome option.", "refs": ["cloud-infrastructure"]},
  {"slug": "developer-tools", "title": "Developer Tooling Symbol Index", "section": "Infrastructure and tooling symbols", "resource": "elements-developer-tools", "source": "https://www.tryelements.dev/r/developer-tools.json", "description": "An original searchable terminal symbol collection with a monochrome option.", "refs": ["developer-tools"]},
];
