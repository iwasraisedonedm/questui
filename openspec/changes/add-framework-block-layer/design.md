# Design

Keep the foundation in packages/ui. The block source layer composes verified named components and canonical selectors, with no new stylesheet or token maps. Destination navigation, queues, records, measures and history share a frame but keep distinct data inputs and behavior.

One catalog owns names, type/category, labels and descriptions. Astro prerenders discovery and preview pages from it. The registry compiler converts only the known source references to existing local component targets, includes the complete dependency closure, and generates a thin typed named entry per task. Existing local installer checks, dry run, explicit apply, collision checks and rollback remain the only write path. User selectors must resolve to recognized names.

Fixture data belongs to docs, not installed blocks. Installation omitting data shows deliberate empty states. Caller owns authentication, sending, persistence, backend results, routes, formatting and permissions. Revert the change or use installer rollback; do not publish as part of this change.
