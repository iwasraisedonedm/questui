# Terminal Illustration Atlas

The [static atlas](/illustrations/) maps all 264 public reference cards in the [Shadcn Studio illustration index](https://shadcnstudio.com/illustrations) to our own Astro illustrations or to an existing TUI recipe. The source is a reference for composition, not a dependency: no vendor code, logos, images, premium assets, motion runtime or imported themes. Different motion triggers or speeds that share a composition map to the same static plate.

| Reference family | Cards | Installable TUI starter |
| --- | ---: | --- |
| [Beam](https://shadcnstudio.com/illustrations/beam) | 53 | `block/illustration-beam`: orthogonal signal routes |
| [Orbit](https://shadcnstudio.com/illustrations/orbit) | 30 | `block/illustration-orbit`: square routing tracks |
| [Chat](https://shadcnstudio.com/illustrations/chat) | 23 | `block/illustration-chat`: transcript and prompt plates |
| [Marquee](https://shadcnstudio.com/illustrations/marquee) | 23 | `block/illustration-marquee`: still strips, swatches and pixel contact sheets |
| [Card stack](https://shadcnstudio.com/illustrations/card-stack) | 18 | `block/illustration-card-stack`: indexed document stacks |
| [Ripple](https://shadcnstudio.com/illustrations/ripple-effect) | 11 | `block/illustration-ripple-effect`: square ripples and signal traces |
| [Text animation](https://shadcnstudio.com/illustrations/text-animation) | 31 | `block/illustration-text-animation`: static type registers |
| [Miscellaneous](https://shadcnstudio.com/illustrations/miscellaneous) | 75 | `block/illustration-miscellaneous`: instrument plates and pointers to existing patterns |

## Use an illustration

1. Open a family in the atlas and pick a plate. **View scene data** gives the exact original recipe for that specimen.
2. Run `pnpm tui add block/illustration-beam --target <project> --registry apps/docs/dist/r --diff` from the provider checkout. Substitute the desired family and repeat with `--apply` to install.
3. Import the generated Astro wrapper, pass the scene data and give it a contextual title and description. The default specimen is a starter, not a representation of connected systems or live data.

```astro
---
import Illustration from '../components/tui/blocks/illustration-beam.astro';
---
<Illustration
  title="Document publishing"
  description="The source passes through an export step and produces PDF, DOC and text."
  scene={{ kind: 'flow', layout: 'split', labels: ['Source', 'Export', 'PDF', 'DOC', 'TXT'] }}
/>
```

Decorative figures beside equivalent text can use `decorative`; this removes the entire figure from the accessibility tree. For a meaningful figure, its caption and equivalent text remain available, even with `caption={false}`. Keep essential explanations in the description or adjacent DOM, not in the drawing. Never use an illustration instead of a form, chart with exact data, or control. Chat, file and control specimens are static; use the real catalog components for active behavior.

## Visual constraints

Review in Tokyo Night Night and Day. The shared Box owns the 1px illustration edge; the gallery uses the canonical 6 / 1.5 / 1 shell. Diagrams use straight orthogonal rails, square marks, quiet surfaces, compact mono and the existing accent, control-line, background and raised roles. Display media is original pixel geometry; color is not the only means of interpreting a meaningful figure. No new tokens or palettes.

The illustrations require no script, animation, external media or hover to reveal their content. The next motion decision is separate: start with static fallbacks, use existing Tailwind utilities for ordinary state changes where they fit, and only evaluate scoped CSS keyframes for a named sequence that helps explain a flow. Keep any opt-in motion nonessential and honor reduced motion.
