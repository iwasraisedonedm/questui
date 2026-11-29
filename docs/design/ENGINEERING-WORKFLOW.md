# TUI design engineering and standalone import

The engineering workflow defaults to **implement**, with scoped research, contract, extract, generate, components, widgets, migrate, audit, repair and verify modes. Use the maintained [13-phase matrix](../../skills/tui-design-engineering/references/workflow.md) and [provider protocol](../../skills/tui-design-engineering/references/provider.md). The plugin and standalone skill use the same matrix; canonical source takes precedence over the legacy starter.

## Reproduce the complete fixture

From the provider checkout, run:

    node scripts/verify-engineering-workflow.mjs

The fixture runs outside the workspace and uses pinned Astro and Tailwind versions already available to the local pnpm store, the exact packaged TUI provider artifact, Python 3, unzip and Playwright Chromium. It starts from an existing two-route service desk, migrates its presentation, verifies filtering and empty/unavailable states, and exercises a deliberately limited standalone fallback with no modular plugin or provider resolver call. Its documented business data, filter source and routes stay intact. It does not use production data, endpoints or deployed SSR. A cache miss means the fixture cannot run offline until those exact dependencies are provisioned; it must not fall back to mutable upgrades.

## Build and import the standalone skill

From a Git checkout with the pinned provider history available:

    python3 scripts/package-tui-skill.py --out /tmp/tui-design-engineering-3.1.1.zip

The ZIP contains a single tui-design-engineering folder, its UI metadata, scripts, references, template, and limited offline source. assets/PROVENANCE.json names the fallback commit and hashes each input. Keep the archive intact for standalone import. Use the ChatGPT Skills upload interface if available; standalone import is separate from enabling the private modular plugin. For local Codex, extract the single top-level folder into your configured Codex skills directory, normally ~/.codex/skills, and invoke $tui-design-engineering. Do not overwrite an existing installation without comparing and preserving it.

Prefer a verified canonical commit for new authoring. The archive has limited frame/token support with no complete offline catalog; it does not install Astro, Tailwind or a browser. A missing provider component remains missing.

## Rollback and evidence limits

- Git: revert the closeout PR if needed. Existing library exports, behavior and distribution are unchanged.
- Target: restore the reviewed pre-migration source; for a managed registry installation use its existing rollback workflow.
- Private plugin: preserve the current release and use its saved prior release/archive as the rollback reference. Check identity, manifest, audience, and scope before requesting any restoration. No npm tag, hosted CI, public listing or audience change is implied.
- Standalone: retain the prior archive or folder if replacing one. Offline rendering covers the limited reference frame recipe, not the component library. Browser evidence is targeted; real devices, assistive technology and deployed SSR are not certified.

## Track reconciliation

| Track | Evidence and open scope |
|---|---|
| A: reference, tokens, frames | The [contract](../../design/DESIGN.md), [token reference](../../designtoken.md), and focused frame checks are usable. The [new measured reference evidence](../references/TUI-DESIGN-BENCHMARK.md), 2025.10 exchange schema check and rendered frame checks close source-side reference and token sign-off. The private v3.1.2 release registers this reference guidance. |
| B: advanced components | All 64 B capability IDs have a checked source/preview reference in TASK.md. This is not a claim that each capability has a separate export or complete catalog-wide accessibility coverage. |
| C: widgets | All 20 C capability IDs have a checked reference in TASK.md. Rendered examples use caller-owned snapshots rather than production feeds. |
| D: installation and migration | The documented [consumer workflow](../components/CONSUMER-WORKFLOW.md) remains the supported source installation route; this fixture also verifies migration with the packed artifact. |
| E: plugin, design audit, integrated engineering | The owner-only TUI Design Architect v3.1.1 release shares the repository workflow and retains existing integrations. The v3.1.1 readback confirmed the canonical workflow; the resolver passed pinned exact, acronym, composition, missing and unavailable cases. Private v3.1.2 updates only the reference guidance and manifests. |
| F: standalone | TUI Design Engineering v3.1.1 packages the current pinned frame recipe and token manifest with source provenance. Earlier v3.1.0 workflow evidence remains historical. Standalone installation is separate from the private plugin. |

See TASK.md for individual sign-off and the package release record for npm and Git tag status. Earlier batch results remain historical. No hosted CI or deployment changes were made. The exact previous plugin releases and project baselines remain available as rollback references.

### Registered private plugin guidance

[TUI Design Architect v3.1.3](https://chatgpt.com/plugins/Plugin_15ec2f1e4b00819188643c04c9951e09) aligns its limited offline frame recipe, starter and tokens with the repository contract. The 13 changed paths matched the submitted bytes; the 90-path inventory and private audience remained intact. Standalone v3.1.1 and the plugin fallback passed targeted offline Astro/Chromium geometry, RTL, narrow layout, forced colors and untitled-frame checks. This is offline fixture evidence, not a new ChatGPT host interaction or a full library test.

#### Historical v3.1.2 evidence

[TUI Design Architect v3.1.2](https://chatgpt.com/plugins/Plugin_15ec2f1e4b00819188643c04c9951e09), release `pluginrel_6b099e02d6508191a79a1e4b76977ce4`, is registered in the same private workspace. Both manifests and both updated skills matched the submitted sources on readback. The 90 archive paths were preserved, with all unaffected file sizes unchanged. No audience or integration settings were changed.

The reference-research skill links the [canonical benchmark at its exact source commit](https://github.com/iwasraisedonedm/tui-components/blob/8b170555339c26cd202b16d2a0c899d9ffc55f48/docs/references/TUI-DESIGN-BENCHMARK.md); the orchestrator directs agents to that procedure. The WebTUI and Tuimorphic specimens are offline browser replays, not imported upstream assets or live runtime coverage. The guidance preserves explicit owner requirements first, the canonical contract second, and visual references as inspiration. It reports unavailable evidence rather than substituting mutable sources. This verifies the registered package contents, not a new standalone ZIP or a fresh host interaction.
