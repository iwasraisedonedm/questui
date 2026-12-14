# Design tokens — quesTUI

Generated from packages/ui/src/design-tokens.json. Do not edit token tables by hand. Normative identity: [CONCEPT.md](CONCEPT.md); implementation: [design/DESIGN.md](design/DESIGN.md); governance and benchmarking: [design/TOKENS.md](design/TOKENS.md); verification: [design/CONFORMANCE.md](design/CONFORMANCE.md).

## Identity

Compact monospace terminal UI; 12–14px chrome, square single-line frames, an opt-in 6 / 1.5 / 1 workbench hierarchy, shared seams, restrained semantic colors, native semantics, no default shadows or rounded containers. Font pairing is mono-only by default; optional system sans for long-form prose outside cell-aligned regions.

## Primitive → semantic → component

| Token | Value / alias | Resolved |
|---|---|---|
| geometry.radius | 0px | 0px |
| geometry.border | 1px | 1px |
| geometry.emphasis | 2px | 2px |
| space.0 | 0px | 0px |
| space.1 | .25rem | .25rem |
| space.2 | .5rem | .5rem |
| space.3 | .75rem | .75rem |
| space.4 | 1rem | 1rem |
| space.5 | 1.25rem | 1.25rem |
| space.6 | 1.5rem | 1.5rem |
| space.8 | 2rem | 2rem |
| space.12 | 3rem | 3rem |
| type.xs | .75rem | .75rem |
| type.sm | .875rem | .875rem |
| type.base | 1rem | 1rem |
| type.lg | 1.125rem | 1.125rem |
| type.xl | 1.25rem | 1.25rem |
| type.2xl | 1.5rem | 1.5rem |
| type.3xl | 1.875rem | 1.875rem |
| type.4xl | 2.25rem | 2.25rem |
| rhythm.tight | 1.25 | 1.25 |
| rhythm.normal | 1.5 | 1.5 |
| rhythm.prose | 1.75 | 1.75 |
| control.sm | 2rem | 2rem |
| control.md | 2.5rem | 2.5rem |
| control.lg | 3rem | 3rem |
| motion.fast | 100ms | 100ms |
| motion.normal | 160ms | 160ms |
| motion.slow | 240ms | 240ms |
| motion.ease | cubic-bezier(.2,0,0,1) | cubic-bezier(.2,0,0,1) |
| primitive.font.mono | SFMono-Regular,Consolas,Liberation Mono,monospace | SFMono-Regular,Consolas,Liberation Mono,monospace |
| primitive.font.prose | system-ui,sans-serif | system-ui,sans-serif |
| primitive.weight.regular | 400 | 400 |
| primitive.weight.medium | 500 | 500 |
| primitive.weight.semibold | 600 | 600 |
| primitive.weight.bold | 700 | 700 |
| primitive.tracking.normal | 0em | 0em |
| primitive.tracking.label | .025em | .025em |
| primitive.breakpoint.sm | 40rem | 40rem |
| primitive.breakpoint.md | 48rem | 48rem |
| primitive.breakpoint.lg | 64rem | 64rem |
| primitive.breakpoint.xl | 80rem | 80rem |
| primitive.breakpoint.2xl | 96rem | 96rem |
| primitive.breakpoint.widget | 52rem | 52rem |
| primitive.shadow.none | none | none |
| primitive.stroke.double | 3px | 3px |
| primitive.stroke.workspace | 6px | 6px |
| primitive.stroke.region | 1.5px | 1.5px |
| primitive.stroke.workspaceRail | 2px | 2px |
| primitive.stroke.workspaceGap | 2px | 2px |
| primitive.motion.instant | 0ms | 0ms |
| primitive.cell.inline | 1ch | 1ch |
| primitive.cell.block | 1lh | 1lh |
| primitive.cell.fallback | 1.5em | 1.5em |
| primitive.stack.base | 0 | 0 |
| primitive.stack.sticky | 10 | 10 |
| primitive.stack.popover | 30 | 30 |
| primitive.stack.modal | 40 | 40 |
| primitive.stack.notification | 50 | 50 |
| primitive.focus.offset | 2px | 2px |
| primitive.opacity.disabled | 0.55 | 0.55 |
| semantic.type.metadata.size | {type.xs} | .75rem |
| semantic.type.metadata.weight | {primitive.weight.regular} | 400 |
| semantic.type.metadata.lineHeight | {rhythm.normal} | 1.5 |
| semantic.type.metadata.tracking | {primitive.tracking.normal} | 0em |
| semantic.type.chrome.size | {type.sm} | .875rem |
| semantic.type.chrome.weight | {primitive.weight.regular} | 400 |
| semantic.type.chrome.lineHeight | {rhythm.normal} | 1.5 |
| semantic.type.chrome.tracking | {primitive.tracking.normal} | 0em |
| semantic.type.label.size | {type.xs} | .75rem |
| semantic.type.label.weight | {primitive.weight.semibold} | 600 |
| semantic.type.label.lineHeight | {rhythm.tight} | 1.25 |
| semantic.type.label.tracking | {primitive.tracking.label} | .025em |
| semantic.type.heading.size | {type.sm} | .875rem |
| semantic.type.heading.weight | {primitive.weight.semibold} | 600 |
| semantic.type.heading.lineHeight | {rhythm.tight} | 1.25 |
| semantic.type.heading.tracking | {primitive.tracking.normal} | 0em |
| semantic.type.body.size | {type.base} | 1rem |
| semantic.type.body.weight | {primitive.weight.regular} | 400 |
| semantic.type.body.lineHeight | {rhythm.prose} | 1.75 |
| semantic.type.body.tracking | {primitive.tracking.normal} | 0em |
| semantic.type.page.size | {type.xl} | 1.25rem |
| semantic.type.page.weight | {primitive.weight.bold} | 700 |
| semantic.type.page.lineHeight | {rhythm.tight} | 1.25 |
| semantic.type.page.tracking | {primitive.tracking.normal} | 0em |
| semantic.radius.surface | {geometry.radius} | 0px |
| semantic.border.normal | {geometry.border} | 1px |
| semantic.border.focus | {geometry.emphasis} | 2px |
| semantic.border.double | {primitive.stroke.double} | 3px |
| semantic.border.workspace | {primitive.stroke.workspace} | 6px |
| semantic.border.workspaceRail | {primitive.stroke.workspaceRail} | 2px |
| semantic.border.workspaceGap | {primitive.stroke.workspaceGap} | 2px |
| semantic.border.region | {primitive.stroke.region} | 1.5px |
| semantic.shadow.surface | {primitive.shadow.none} | none |
| semantic.motion.feedback | {motion.fast} | 100ms |
| semantic.motion.transition | {motion.normal} | 160ms |
| semantic.motion.disclosure | {motion.slow} | 240ms |
| semantic.motion.reduced | {primitive.motion.instant} | 0ms |
| semantic.stack.navigation | {primitive.stack.sticky} | 10 |
| semantic.stack.floating | {primitive.stack.popover} | 30 |
| semantic.stack.dialog | {primitive.stack.modal} | 40 |
| semantic.stack.notification | {primitive.stack.notification} | 50 |
| semantic.focus.offset | {primitive.focus.offset} | 2px |
| semantic.state.disabledOpacity | {primitive.opacity.disabled} | 0.55 |
| component.widget.headerSize | {semantic.type.heading.size} | .875rem |
| component.widget.headerWeight | {semantic.type.heading.weight} | 600 |
| component.widget.headerLeading | {semantic.type.heading.lineHeight} | 1.25 |
| component.widget.footerSize | {semantic.type.metadata.size} | .75rem |
| component.widget.radius | {semantic.radius.surface} | 0px |
| component.widget.stroke | {semantic.border.normal} | 1px |
| component.widget.bodySize | {semantic.type.chrome.size} | .875rem |
| component.widget.bodyLeading | {semantic.type.chrome.lineHeight} | 1.5 |
| component.widget.footerLeading | {semantic.type.metadata.lineHeight} | 1.5 |
| component.control.labelSize | {semantic.type.label.size} | .75rem |
| component.control.labelWeight | {semantic.type.label.weight} | 600 |
| component.control.labelLeading | {semantic.type.label.lineHeight} | 1.25 |
| component.control.focusStroke | {semantic.border.focus} | 2px |
| component.control.focusOffset | {semantic.focus.offset} | 2px |
| component.control.disabledOpacity | {semantic.state.disabledOpacity} | 0.55 |

## Density

| Preset | Gap | Padding | Control minimum |
|---|---|---|---|
| compact | .5rem | .5rem | 2rem |
| standard | .75rem | .75rem | 2.5rem |
| comfortable | 1rem | 1rem | 3rem |

## Palettes

Default: `nord`.

| Theme | bg | panel | raised | line | control-line | fg | muted | accent | accent-strong | danger | warning | success |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| dark | #0d1110 | #121a17 | #19231f | #31433a | #5f6f66 | #e4eee8 | #91a69a | #5cdb9c | #102c20 | #ff8e8e | #f3c96b | #77e3aa |
| light | #f5f7f2 | #ffffff | #e9efe9 | #b9c8ba | #7e8c80 | #16231a | #526958 | #176c42 | #d6f1df | #a12f37 | #805800 | #176c42 |
| amber | #17120b | #20190e | #2b2111 | #554322 | #7b6a49 | #f2e4c5 | #b4a17c | #ffc857 | #3b2b0d | #ff9990 | #ffc857 | #a7d98b |
| catppuccin | #1e1e2e | #181825 | #313244 | #45475a | #777b92 | #cdd6f4 | #a6adc8 | #cba6f7 | #313244 | #f38ba8 | #f9e2af | #a6e3a1 |
| everforest | #2d353b | #343f44 | #3d484d | #475258 | #949285 | #d3c6aa | #acb6ae | #a7c080 | #3c4841 | #eca0a1 | #dbbc7f | #a7c080 |
| gruvbox | #282828 | #3c3836 | #504945 | #665c54 | #a3967f | #ebdbb2 | #c2b8a9 | #fabd2f | #504945 | #fda196 | #fea55b | #bdc027 |
| nord | #2e3440 | #3b4252 | #434c5e | #4c566a | #9299a6 | #eceff4 | #d8dee9 | #8fc4d3 | #3b4252 | #dfb0b4 | #ebcb8b | #abc395 |
| osmium | #14131e | #1f1d2d | #242336 | #353553 | #686d8a | #c8d5f1 | #949bb9 | #9abfe8 | #303849 | #e65c7d | #e9d39c | #c9de96 |
| vitesse | #121212 | #222 | #2f363d | #393a34 | #807f76 | #dbd7ca | #a6abae | #77a2c7 | #2f363d | #d28a8a | #e6cc77 | #60ac8b |
| tokyo-night-dark | #1a1b26 | #212332 | #292e42 | #454b67 | #7781a6 | #c0caf5 | #a9b1d6 | #7aa2f7 | #293754 | #f7768e | #e0af68 | #9ece6a |
| tokyo-night-light | #e1e2e7 | #eff0f5 | #d5d6df | #aeb3c8 | #687391 | #24283b | #4c587c | #274d9f | #cbd7f5 | #9f2048 | #715019 | #3e632d |
| tokyo-night-moon | #222436 | #1e2030 | #2f334d | #545c7e | #828bb8 | #c8d3f5 | #aeb8de | #82aaff | #2f334d | #ff757f | #ffc777 | #c3e88d |
| tokyo-night-storm | #24283b | #1f2335 | #292e42 | #545c7e | #7781a6 | #c0caf5 | #a9b1d6 | #7aa2f7 | #292e42 | #f7768e | #e0af68 | #9ece6a |
| catppuccin-latte | #eff1f5 | #e6e9ef | #dce0e8 | #acb0be | #75798e | #4c4f69 | #5c5f77 | #653393 | #dce0e8 | #a20b2d | #77500c | #296321 |
| catppuccin-frappe | #303446 | #292c3c | #414559 | #626880 | #949cbb | #c6d0f5 | #b5bfe2 | #d6acee | #414559 | #f5a0a1 | #e5c890 | #a6d189 |
| catppuccin-macchiato | #24273a | #1e2030 | #363a4f | #5b6078 | #939ab7 | #cad3f5 | #b8c0e0 | #c6a0f6 | #363a4f | #ed8796 | #eed49f | #a6da95 |
| rose-pine | #191724 | #1f1d2e | #26233a | #403d52 | #908caa | #e0def4 | #908caa | #c4a7e7 | #26233a | #eb6f92 | #f6c177 | #9ccfd8 |
| rose-pine-moon | #232136 | #2a273f | #393552 | #44415a | #908caa | #e0def4 | #a29ebc | #c4a7e7 | #393552 | #f487a6 | #f6c177 | #9ccfd8 |
| rose-pine-dawn | #faf4ed | #fffaf3 | #f2e9e1 | #cecacd | #797593 | #464261 | #625c77 | #654e83 | #f2e9e1 | #973e59 | #79510d | #286983 |
| catppuccin-mocha | #1e1e2e | #181825 | #313244 | #45475a | #777b92 | #cdd6f4 | #a6adc8 | #cba6f7 | #313244 | #f38ba8 | #f9e2af | #a6e3a1 |
| nord-light | #eceff4 | #e5e9f0 | #d8dee9 | #b8c2d1 | #68778c | #2e3440 | #4c566a | #3b5f84 | #d8dee9 | #963e4a | #765600 | #3e6848 |
| arc-dark | #383c4a | #414552 | #4b5162 | #555d6e | #a7aeba | #f1f2f4 | #c7ccd5 | #a2c8f7 | #414552 | #ffb4b4 | #efc779 | #a2d9ac |
| arc-light | #f4f5f7 | #e8ebf0 | #ffffff | #c5cbd4 | #687487 | #383c4a | #565f70 | #2b64a5 | #dce9f6 | #a63446 | #795300 | #2b6542 |
| everforest-light | #fdf6e3 | #f4f0d9 | #e6e2cc | #d3c6aa | #647364 | #515f66 | #465b59 | #4d6500 | #e6e2cc | #a33a38 | #765400 | #506d2f |
| gruvbox-light | #fbf1c7 | #f2e5bc | #ebdbb2 | #d5c4a1 | #766b5f | #3c3836 | #504945 | #076678 | #ebdbb2 | #9d0006 | #805000 | #536800 |

## Component grammar

Frame → header → body → optional footer. Use shared tui-widget recipes; connected regions own one seam. State changes preserve geometry. Use native focus, selected, pressed, disabled and invalid semantics; text or marks accompany color. Controls inherit density; fixed-cell chrome uses ch/lh and reflows when needed.

## Exchange and generation

Run pnpm tokens:generate after editing the manifest; pnpm tokens:check rejects drift. The DTCG export covers portable typed values; CSS-specific tokens excluded: primitive.tracking.normal, primitive.tracking.label, primitive.shadow.none, primitive.cell.inline, primitive.cell.block, primitive.cell.fallback, semantic.type.metadata.tracking, semantic.type.chrome.tracking, semantic.type.label.tracking, semantic.type.heading.tracking, semantic.type.body.tracking, semantic.type.page.tracking, semantic.shadow.surface. External DTCG validator and runtime verification are separate checks.

