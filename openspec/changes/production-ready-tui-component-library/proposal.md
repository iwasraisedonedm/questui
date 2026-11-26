# Proposal

## Why

At roadmap kickoff, the library had a broad set of 45 Astro components and nine themes, but the project needed a clear end-state example and a staged path from component collection to a cohesive, production-ready old-school TUI system. This change maps that end state and the work required to reach it, keeping the library grounded in WebTUI and Tuimorphic while improving how its primitives, interactions, APIs, and contributor practices fit together.

The source-backed coverage review also needed to distinguish the 45 kickoff exports from missing reusable patterns in the target references. The intended component set is complete against the selected WebTUI and Tuimorphic references, while broader terminal-interface ideas stay visible in an evidence-review backlog.

## What Changes

- Define a complete reference application that demonstrates the library as a coherent terminal-style interface, including its visual language, composition, component states, keyboard use, and theme behavior.
- Establish durable requirements for the reference application, component authoring and extension, and production package quality.
- Maintain a component coverage map that links existing exports, accepted reference-backed additions, and future candidates to evidence, decisions, and phase checklists.
- Design a phased roadmap that audits the current implementation, strengthens the component system and interactions, delivers the reference application, improves contributor workflows, and verifies release readiness.
- Give every phase an ordered checklist, dependencies, deliverables, and exit criteria so implementation can proceed phase by phase through OpenSpec.
- Preserve the project's narrow TUI/ASCII identity and existing Astro-native approach; do not expand into a general-purpose UI kit or add components without evidence from the target experience.

## Capabilities

### New Capabilities

- `terminal-reference-application`: A complete, documented old-school terminal interface that demonstrates the library's components, themes, and interactions in realistic compositions.
- `component-authoring`: Consistent component contracts and extension guidance that let maintainers and contributors add or refine components without fragmenting the library's conventions.
- `package-quality`: Verifiable expectations for consumer installation, documented APIs, accessible interactions, compatibility, and release readiness of the Astro package.
- `component-library-coverage`: A source-backed inventory that keeps the public component set, API documentation, examples, visual catalog, and OpenSpec implementation phases aligned.

### Modified Capabilities

None. Existing registry and package-documentation requirements remain unchanged; this change adds a source-backed component coverage capability around the current library and its staged expansion.

## Impact

Planning artifacts will define future work across `packages/ui`, `apps/docs`, package metadata and build output, contributor documentation, and project verification. The roadmap does not itself change runtime behavior or publish a package. Implementation will follow the ordered phase checklists in this change.
