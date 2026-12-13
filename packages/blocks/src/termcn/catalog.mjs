export const termcnRecipes = [
  {
    slug: 'ai-session',
    resource: 'termcn-ai-session',
    title: 'AI Session Workbench',
    section: 'New composition',
    description:
      'Native chat, model selection, bounded streaming, diff review, tool approval and token readouts with local data.',
    source: 'https://www.termcn.dev/llms.txt',
  },
  {
    slug: 'wall-clock',
    resource: 'termcn-wall-clock',
    title: 'Wall Clock',
    section: 'Standalone patterns',
    description: 'Live browser clock with explicit time-zone selection and a static fallback.',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/clock-demo.tsx',
  },
  {
    slug: 'recoverable-read',
    resource: 'termcn-recoverable-read',
    title: 'Recoverable Read',
    section: 'Standalone patterns',
    description: 'Two-attempt local fixture read with an explicit retry, result, and reset.',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/error-retry-demo.tsx',
  },
  {
    slug: 'accessibility',
    resource: 'termcn-accessibility',
    title: 'Accessible Action',
    section: 'Native browser patterns',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/registry/bases/ink/lib/accessibility.ts',
    description: 'Use visible labels, native disabled state, and a named status.',
  },
  {
    slug: 'interaction',
    resource: 'termcn-interaction',
    title: 'Scoped Interaction',
    section: 'Native browser patterns',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/public/r/ink/interaction.json',
    description: 'Activate a focused action; other controls keep their native shortcut behavior.',
  },
  {
    slug: 'motion-provider',
    resource: 'termcn-motion-provider',
    title: 'Scoped Motion Preference',
    section: 'Native browser patterns',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/registry/bases/ink/providers/motion-provider.tsx',
    description: 'Choose system or off for this surface without changing the page preference.',
  },
  {
    slug: 'terminal-style',
    resource: 'termcn-terminal-style',
    title: 'Terminal Style',
    section: 'Native browser patterns',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/registry/bases/ink/lib/terminal-style.ts',
    description: 'Choose a semantic style without changing or removing the underlying message.',
  },
  {
    slug: 'terminal-symbols',
    resource: 'termcn-terminal-symbols',
    title: 'Semantic Symbols',
    section: 'Native browser patterns',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/registry/bases/ink/lib/terminal-symbols.ts',
    description: 'Pair caller-provided status marks with visible text.',
  },
  {
    slug: 'terminal-text',
    resource: 'termcn-terminal-text',
    title: 'Terminal Text Flow',
    section: 'Native browser patterns',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/registry/bases/ink/lib/terminal-text.ts',
    description: 'Switch whitespace modes and preserve readable text at narrow widths.',
  },
  {
    slug: 'types',
    resource: 'termcn-types',
    title: 'Typed Status Row',
    section: 'Native browser patterns',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/registry/bases/ink/ui/types.ts',
    description: 'Supply typed records and use browser-native meter semantics.',
  },
  {
    slug: 'unicode-provider',
    resource: 'termcn-unicode-provider',
    title: 'Local Character Set',
    section: 'Native browser patterns',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/registry/bases/ink/providers/unicode-provider.tsx',
    description: 'Scope character style to one component and keep adjacent content unchanged.',
  },
  {
    slug: 'use-animation',
    resource: 'termcn-use-animation',
    title: 'Steppable Sequence',
    section: 'Native browser patterns',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/registry/bases/ink/hooks/use-animation.ts',
    description: 'Inspect individual frames without a global timer or autoplay.',
  },
  {
    slug: 'use-focus',
    resource: 'termcn-use-focus',
    title: 'Focus Handoff',
    section: 'Native browser patterns',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/registry/bases/ink/hooks/use-focus.ts',
    description: 'Inspect a named modal and return focus to its invoking button.',
  },
  {
    slug: 'use-input',
    resource: 'termcn-use-input',
    title: 'Native Input Handling',
    section: 'Native browser patterns',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/registry/bases/ink/hooks/use-input.ts',
    description: 'Submit locally with Enter; typing and composition stay native.',
  },
  {
    slug: 'use-motion',
    resource: 'termcn-use-motion',
    title: 'Motion Preference Monitor',
    section: 'Native browser patterns',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/registry/bases/ink/hooks/use-motion.ts',
    description: 'Read the current browser motion preference and update on change.',
  },
  {
    slug: 'use-unicode',
    resource: 'termcn-use-unicode',
    title: 'Unicode Text Inspector',
    section: 'Native browser patterns',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/registry/bases/ink/hooks/use-unicode.ts',
    description: 'Count graphemes independently from code points, including combining marks.',
  },
  {
    slug: 'gradient-atlas',
    title: 'Gradient Text: Atlas',
    section: 'Visual examples',
    resource: 'termcn-gradient-atlas',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/gradient-atlas.tsx',
    description:
      'The existing Atlas gradient specimen with configurable semantic color roles and readable fallback text.',
  },
  {
    slug: 'gradient-cristal',
    title: 'Gradient Text: Cristal',
    section: 'Visual examples',
    resource: 'termcn-gradient-cristal',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/gradient-cristal.tsx',
    description:
      'The existing Cristal gradient specimen with configurable semantic color roles and readable fallback text.',
  },
  {
    slug: 'gradient-fruit',
    title: 'Gradient Text: Fruit',
    section: 'Visual examples',
    resource: 'termcn-gradient-fruit',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/gradient-fruit.tsx',
    description:
      'The existing Fruit gradient specimen with configurable semantic color roles and readable fallback text.',
  },
  {
    slug: 'gradient-instagram',
    title: 'Gradient Text: Instagram',
    section: 'Visual examples',
    resource: 'termcn-gradient-instagram',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/gradient-instagram.tsx',
    description:
      'The existing Instagram gradient specimen with configurable semantic color roles and readable fallback text.',
  },
  {
    slug: 'gradient-mind',
    title: 'Gradient Text: Mind',
    section: 'Visual examples',
    resource: 'termcn-gradient-mind',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/gradient-mind.tsx',
    description:
      'The existing Mind gradient specimen with configurable semantic color roles and readable fallback text.',
  },
  {
    slug: 'gradient-morning',
    title: 'Gradient Text: Morning',
    section: 'Visual examples',
    resource: 'termcn-gradient-morning',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/gradient-morning.tsx',
    description:
      'The existing Morning gradient specimen with configurable semantic color roles and readable fallback text.',
  },
  {
    slug: 'gradient-passion',
    title: 'Gradient Text: Passion',
    section: 'Visual examples',
    resource: 'termcn-gradient-passion',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/gradient-passion.tsx',
    description:
      'The existing Passion gradient specimen with configurable semantic color roles and readable fallback text.',
  },
  {
    slug: 'gradient-pastel',
    title: 'Gradient Text: Pastel',
    section: 'Visual examples',
    resource: 'termcn-gradient-pastel',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/gradient-pastel.tsx',
    description:
      'The existing Pastel gradient specimen with configurable semantic color roles and readable fallback text.',
  },
  {
    slug: 'gradient-rainbow',
    title: 'Gradient Text: Rainbow',
    section: 'Visual examples',
    resource: 'termcn-gradient-rainbow',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/gradient-rainbow.tsx',
    description:
      'The existing Rainbow gradient specimen with configurable semantic color roles and readable fallback text.',
  },
  {
    slug: 'gradient-retro',
    title: 'Gradient Text: Retro',
    section: 'Visual examples',
    resource: 'termcn-gradient-retro',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/gradient-retro.tsx',
    description:
      'The existing Retro gradient specimen with configurable semantic color roles and readable fallback text.',
  },
  {
    slug: 'gradient-summer',
    title: 'Gradient Text: Summer',
    section: 'Visual examples',
    resource: 'termcn-gradient-summer',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/gradient-summer.tsx',
    description:
      'The existing Summer gradient specimen with configurable semantic color roles and readable fallback text.',
  },
  {
    slug: 'gradient-teen',
    title: 'Gradient Text: Teen',
    section: 'Visual examples',
    resource: 'termcn-gradient-teen',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/gradient-teen.tsx',
    description:
      'The existing Teen gradient specimen with configurable semantic color roles and readable fallback text.',
  },
  {
    slug: 'gradient-vice',
    title: 'Gradient Text: Vice',
    section: 'Visual examples',
    resource: 'termcn-gradient-vice',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/gradient-vice.tsx',
    description:
      'The existing Vice gradient specimen with configurable semantic color roles and readable fallback text.',
  },
  {
    slug: 'theme-amoled',
    title: 'Palette: Amoled',
    section: 'Theme palettes',
    resource: 'termcn-theme-amoled',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/public/r/ink/theme-amoled.json',
    description:
      'Semantic browser palette inspired by Amoled, with readable state and control colors and no terminal runtime.',
  },
  {
    slug: 'theme-aura',
    title: 'Palette: Aura',
    section: 'Theme palettes',
    resource: 'termcn-theme-aura',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/public/r/ink/theme-aura.json',
    description:
      'Semantic browser palette inspired by Aura, with readable state and control colors and no terminal runtime.',
  },
  {
    slug: 'theme-ayu',
    title: 'Palette: Ayu',
    section: 'Theme palettes',
    resource: 'termcn-theme-ayu',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/public/r/ink/theme-ayu.json',
    description:
      'Semantic browser palette inspired by Ayu, with readable state and control colors and no terminal runtime.',
  },
  {
    slug: 'theme-carbonfox',
    title: 'Palette: Carbonfox',
    section: 'Theme palettes',
    resource: 'termcn-theme-carbonfox',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/public/r/ink/theme-carbonfox.json',
    description:
      'Semantic browser palette inspired by Carbonfox, with readable state and control colors and no terminal runtime.',
  },
  {
    slug: 'theme-catppuccin',
    title: 'Palette: Catppuccin',
    section: 'Theme palettes',
    resource: 'termcn-theme-catppuccin',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/public/r/ink/theme-catppuccin.json',
    description:
      'Semantic browser palette inspired by Catppuccin, with readable state and control colors and no terminal runtime.',
  },
  {
    slug: 'theme-catppuccin-frappe',
    title: 'Palette: Catppuccin Frappe',
    section: 'Theme palettes',
    resource: 'termcn-theme-catppuccin-frappe',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/public/r/ink/theme-catppuccin-frappe.json',
    description:
      'Semantic browser palette inspired by Catppuccin Frappe, with readable state and control colors and no terminal runtime.',
  },
  {
    slug: 'theme-catppuccin-macchiato',
    title: 'Palette: Catppuccin Macchiato',
    section: 'Theme palettes',
    resource: 'termcn-theme-catppuccin-macchiato',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/public/r/ink/theme-catppuccin-macchiato.json',
    description:
      'Semantic browser palette inspired by Catppuccin Macchiato, with readable state and control colors and no terminal runtime.',
  },
  {
    slug: 'theme-cobalt2',
    title: 'Palette: Cobalt2',
    section: 'Theme palettes',
    resource: 'termcn-theme-cobalt2',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/public/r/ink/theme-cobalt2.json',
    description:
      'Semantic browser palette inspired by Cobalt2, with readable state and control colors and no terminal runtime.',
  },
  {
    slug: 'theme-cursor',
    title: 'Palette: Cursor',
    section: 'Theme palettes',
    resource: 'termcn-theme-cursor',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/public/r/ink/theme-cursor.json',
    description:
      'Semantic browser palette inspired by Cursor, with readable state and control colors and no terminal runtime.',
  },
  {
    slug: 'theme-default',
    title: 'Palette: Default',
    section: 'Theme palettes',
    resource: 'termcn-theme-default',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/public/r/ink/theme-default.json',
    description:
      'Semantic browser palette inspired by Default, with readable state and control colors and no terminal runtime.',
  },
  {
    slug: 'theme-dracula',
    title: 'Palette: Dracula',
    section: 'Theme palettes',
    resource: 'termcn-theme-dracula',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/public/r/ink/theme-dracula.json',
    description:
      'Semantic browser palette inspired by Dracula, with readable state and control colors and no terminal runtime.',
  },
  {
    slug: 'theme-everforest',
    title: 'Palette: Everforest',
    section: 'Theme palettes',
    resource: 'termcn-theme-everforest',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/public/r/ink/theme-everforest.json',
    description:
      'Semantic browser palette inspired by Everforest, with readable state and control colors and no terminal runtime.',
  },
  {
    slug: 'theme-flexoki',
    title: 'Palette: Flexoki',
    section: 'Theme palettes',
    resource: 'termcn-theme-flexoki',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/public/r/ink/theme-flexoki.json',
    description:
      'Semantic browser palette inspired by Flexoki, with readable state and control colors and no terminal runtime.',
  },
  {
    slug: 'theme-github',
    title: 'Palette: Github',
    section: 'Theme palettes',
    resource: 'termcn-theme-github',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/public/r/ink/theme-github.json',
    description:
      'Semantic browser palette inspired by Github, with readable state and control colors and no terminal runtime.',
  },
  {
    slug: 'theme-gruvbox',
    title: 'Palette: Gruvbox',
    section: 'Theme palettes',
    resource: 'termcn-theme-gruvbox',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/public/r/ink/theme-gruvbox.json',
    description:
      'Semantic browser palette inspired by Gruvbox, with readable state and control colors and no terminal runtime.',
  },
  {
    slug: 'theme-high-contrast',
    title: 'Palette: High Contrast',
    section: 'Theme palettes',
    resource: 'termcn-theme-high-contrast',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/public/r/ink/theme-high-contrast.json',
    description:
      'Semantic browser palette inspired by High Contrast, with readable state and control colors and no terminal runtime.',
  },
  {
    slug: 'theme-high-contrast-light',
    title: 'Palette: High Contrast Light',
    section: 'Theme palettes',
    resource: 'termcn-theme-high-contrast-light',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/public/r/ink/theme-high-contrast-light.json',
    description:
      'Semantic browser palette inspired by High Contrast Light, with readable state and control colors and no terminal runtime.',
  },
  {
    slug: 'theme-kanagawa',
    title: 'Palette: Kanagawa',
    section: 'Theme palettes',
    resource: 'termcn-theme-kanagawa',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/public/r/ink/theme-kanagawa.json',
    description:
      'Semantic browser palette inspired by Kanagawa, with readable state and control colors and no terminal runtime.',
  },
  {
    slug: 'theme-lucent-orng',
    title: 'Palette: Lucent Orng',
    section: 'Theme palettes',
    resource: 'termcn-theme-lucent-orng',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/public/r/ink/theme-lucent-orng.json',
    description:
      'Semantic browser palette inspired by Lucent Orng, with readable state and control colors and no terminal runtime.',
  },
  {
    slug: 'theme-material',
    title: 'Palette: Material',
    section: 'Theme palettes',
    resource: 'termcn-theme-material',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/public/r/ink/theme-material.json',
    description:
      'Semantic browser palette inspired by Material, with readable state and control colors and no terminal runtime.',
  },
  {
    slug: 'theme-matrix',
    title: 'Palette: Matrix',
    section: 'Theme palettes',
    resource: 'termcn-theme-matrix',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/public/r/ink/theme-matrix.json',
    description:
      'Semantic browser palette inspired by Matrix, with readable state and control colors and no terminal runtime.',
  },
  {
    slug: 'theme-mercury',
    title: 'Palette: Mercury',
    section: 'Theme palettes',
    resource: 'termcn-theme-mercury',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/public/r/ink/theme-mercury.json',
    description:
      'Semantic browser palette inspired by Mercury, with readable state and control colors and no terminal runtime.',
  },
  {
    slug: 'theme-monokai',
    title: 'Palette: Monokai',
    section: 'Theme palettes',
    resource: 'termcn-theme-monokai',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/public/r/ink/theme-monokai.json',
    description:
      'Semantic browser palette inspired by Monokai, with readable state and control colors and no terminal runtime.',
  },
  {
    slug: 'theme-nightowl',
    title: 'Palette: Nightowl',
    section: 'Theme palettes',
    resource: 'termcn-theme-nightowl',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/public/r/ink/theme-nightowl.json',
    description:
      'Semantic browser palette inspired by Nightowl, with readable state and control colors and no terminal runtime.',
  },
  {
    slug: 'theme-nord',
    title: 'Palette: Nord',
    section: 'Theme palettes',
    resource: 'termcn-theme-nord',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/public/r/ink/theme-nord.json',
    description:
      'Semantic browser palette inspired by Nord, with readable state and control colors and no terminal runtime.',
  },
  {
    slug: 'theme-oc-2',
    title: 'Palette: Oc 2',
    section: 'Theme palettes',
    resource: 'termcn-theme-oc-2',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/public/r/ink/theme-oc-2.json',
    description:
      'Semantic browser palette inspired by Oc 2, with readable state and control colors and no terminal runtime.',
  },
  {
    slug: 'theme-one-dark',
    title: 'Palette: One Dark',
    section: 'Theme palettes',
    resource: 'termcn-theme-one-dark',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/public/r/ink/theme-one-dark.json',
    description:
      'Semantic browser palette inspired by One Dark, with readable state and control colors and no terminal runtime.',
  },
  {
    slug: 'theme-onedarkpro',
    title: 'Palette: Onedarkpro',
    section: 'Theme palettes',
    resource: 'termcn-theme-onedarkpro',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/public/r/ink/theme-onedarkpro.json',
    description:
      'Semantic browser palette inspired by Onedarkpro, with readable state and control colors and no terminal runtime.',
  },
  {
    slug: 'theme-opencode',
    title: 'Palette: Opencode',
    section: 'Theme palettes',
    resource: 'termcn-theme-opencode',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/public/r/ink/theme-opencode.json',
    description:
      'Semantic browser palette inspired by Opencode, with readable state and control colors and no terminal runtime.',
  },
  {
    slug: 'theme-orng',
    title: 'Palette: Orng',
    section: 'Theme palettes',
    resource: 'termcn-theme-orng',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/public/r/ink/theme-orng.json',
    description:
      'Semantic browser palette inspired by Orng, with readable state and control colors and no terminal runtime.',
  },
  {
    slug: 'theme-osaka-jade',
    title: 'Palette: Osaka Jade',
    section: 'Theme palettes',
    resource: 'termcn-theme-osaka-jade',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/public/r/ink/theme-osaka-jade.json',
    description:
      'Semantic browser palette inspired by Osaka Jade, with readable state and control colors and no terminal runtime.',
  },
  {
    slug: 'theme-palenight',
    title: 'Palette: Palenight',
    section: 'Theme palettes',
    resource: 'termcn-theme-palenight',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/public/r/ink/theme-palenight.json',
    description:
      'Semantic browser palette inspired by Palenight, with readable state and control colors and no terminal runtime.',
  },
  {
    slug: 'theme-rosepine',
    title: 'Palette: Rosepine',
    section: 'Theme palettes',
    resource: 'termcn-theme-rosepine',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/public/r/ink/theme-rosepine.json',
    description:
      'Semantic browser palette inspired by Rosepine, with readable state and control colors and no terminal runtime.',
  },
  {
    slug: 'theme-shadesofpurple',
    title: 'Palette: Shadesofpurple',
    section: 'Theme palettes',
    resource: 'termcn-theme-shadesofpurple',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/public/r/ink/theme-shadesofpurple.json',
    description:
      'Semantic browser palette inspired by Shadesofpurple, with readable state and control colors and no terminal runtime.',
  },
  {
    slug: 'theme-solarized',
    title: 'Palette: Solarized',
    section: 'Theme palettes',
    resource: 'termcn-theme-solarized',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/public/r/ink/theme-solarized.json',
    description:
      'Semantic browser palette inspired by Solarized, with readable state and control colors and no terminal runtime.',
  },
  {
    slug: 'theme-synthwave84',
    title: 'Palette: Synthwave84',
    section: 'Theme palettes',
    resource: 'termcn-theme-synthwave84',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/public/r/ink/theme-synthwave84.json',
    description:
      'Semantic browser palette inspired by Synthwave84, with readable state and control colors and no terminal runtime.',
  },
  {
    slug: 'theme-tokyo-night',
    title: 'Palette: Tokyo Night',
    section: 'Theme palettes',
    resource: 'termcn-theme-tokyo-night',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/public/r/ink/theme-tokyo-night.json',
    description:
      'Semantic browser palette inspired by Tokyo Night, with readable state and control colors and no terminal runtime.',
  },
  {
    slug: 'theme-vercel',
    title: 'Palette: Vercel',
    section: 'Theme palettes',
    resource: 'termcn-theme-vercel',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/public/r/ink/theme-vercel.json',
    description:
      'Semantic browser palette inspired by Vercel, with readable state and control colors and no terminal runtime.',
  },
  {
    slug: 'theme-vesper',
    title: 'Palette: Vesper',
    section: 'Theme palettes',
    resource: 'termcn-theme-vesper',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/public/r/ink/theme-vesper.json',
    description:
      'Semantic browser palette inspired by Vesper, with readable state and control colors and no terminal runtime.',
  },
  {
    slug: 'theme-zenburn',
    title: 'Palette: Zenburn',
    section: 'Theme palettes',
    resource: 'termcn-theme-zenburn',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/public/r/ink/theme-zenburn.json',
    description:
      'Semantic browser palette inspired by Zenburn, with readable state and control colors and no terminal runtime.',
  },
  {
    slug: 'theme-provider',
    title: 'Theme Provider',
    section: 'Theme palettes',
    resource: 'termcn-theme-provider',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/public/r/ink/theme-provider.json',
    description: 'Apply an explicit palette to the sample content and leave sibling regions untouched.',
  },
  {
    slug: 'use-theme',
    title: 'Read Active Theme',
    section: 'Theme palettes',
    resource: 'termcn-use-theme',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/public/r/ink/use-theme.json',
    description: 'Read back the actual scoped palette and refresh when its state changes.',
  },
  {
    slug: 'alert-custom',
    title: 'Alert with Custom Accent',
    section: 'Feedback examples',
    resource: 'termcn-alert-custom',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/alert-custom.tsx',
    description: 'Source notice. The read-only fixture is ready for inspection.',
  },
  {
    slug: 'alert-error',
    title: 'Error Alert',
    section: 'Feedback examples',
    resource: 'termcn-alert-error',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/alert-error.tsx',
    description: 'Export unavailable. Retry after the manifest is available.',
  },
  {
    slug: 'alert-no-border',
    title: 'Alert without Border',
    section: 'Feedback examples',
    resource: 'termcn-alert-no-border',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/alert-no-border.tsx',
    description: 'Session information. The read-only fixture is ready for inspection.',
  },
  {
    slug: 'alert-warning',
    title: 'Warning Alert',
    section: 'Feedback examples',
    resource: 'termcn-alert-warning',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/alert-warning.tsx',
    description: 'Review needed. One record is still awaiting confirmation.',
  },
  {
    slug: 'badge-basic',
    title: 'Basic Badges',
    section: 'Feedback examples',
    resource: 'termcn-badge-basic',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/badge-basic.tsx',
    description: 'Compact status labels with explicit text.',
  },
  {
    slug: 'badge-bold',
    title: 'Bold Badge',
    section: 'Feedback examples',
    resource: 'termcn-badge-bold',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/badge-bold.tsx',
    description: 'Compact status labels with explicit text.',
  },
  {
    slug: 'badge-custom-border',
    title: 'Badge with Custom Border',
    section: 'Feedback examples',
    resource: 'termcn-badge-custom-border',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/badge-custom-border.tsx',
    description: 'Compact status labels with explicit text.',
  },
  {
    slug: 'banner-error',
    title: 'Error Banner',
    section: 'Feedback examples',
    resource: 'termcn-banner-error',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/banner-error.tsx',
    description: 'Connection unavailable. Use the captured report until the connection returns.',
  },
  {
    slug: 'banner-success',
    title: 'Success Banner',
    section: 'Feedback examples',
    resource: 'termcn-banner-success',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/banner-success.tsx',
    description: 'Report prepared. The local comparison has all required records.',
  },
  {
    slug: 'big-text-shade',
    title: 'Shaded Big Text',
    section: 'Style examples',
    resource: 'termcn-big-text-shade',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/big-text-shade.tsx',
    description: 'The word SIGNAL drawn on an original square glyph grid.',
  },
  {
    slug: 'big-text-simple',
    title: 'Big Text',
    section: 'Style examples',
    resource: 'termcn-big-text-simple',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/big-text-simple.tsx',
    description: 'The word SIGNAL drawn on an original square glyph grid.',
  },
  {
    slug: 'big-text-slim',
    title: 'Slim Big Text',
    section: 'Style examples',
    resource: 'termcn-big-text-slim',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/big-text-slim.tsx',
    description: 'The word SIGNAL drawn on an original square glyph grid.',
  },
  {
    slug: 'code-multiline',
    title: 'Multiline Code',
    section: 'Style examples',
    resource: 'termcn-code-multiline',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/code-multiline.tsx',
    description: 'Read or copy a three-line local terminal capture.',
  },
  {
    slug: 'divider-custom',
    title: 'Custom Dividers',
    section: 'Style examples',
    resource: 'termcn-divider-custom',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/divider-custom.tsx',
    description: 'Separate named stages with two distinct divider treatments.',
  },
  {
    slug: 'multi-progress-compact',
    title: 'Compact Multi-Progress',
    section: 'Style examples',
    resource: 'termcn-multi-progress-compact',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/multi-progress-compact.tsx',
    description: 'Compare completed, measured, and indeterminate tasks.',
  },
  {
    slug: 'progress-bar-custom',
    title: 'Custom Progress Bar',
    section: 'Style examples',
    resource: 'termcn-progress-bar-custom',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/progress-bar-custom.tsx',
    description: 'The filled portion follows the displayed numerator and total.',
  },
  {
    slug: 'progress-circle-sizes',
    title: 'Progress Circle Sizes',
    section: 'Style examples',
    resource: 'termcn-progress-circle-sizes',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/progress-circle-sizes.tsx',
    description: 'Read the same measured progress at three actual sizes.',
  },
  {
    slug: 'skeleton-static',
    title: 'Static Skeleton',
    section: 'Style examples',
    resource: 'termcn-skeleton-static',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/skeleton-static.tsx',
    description: 'A nonanimated, shaped placeholder holds space while records are pending.',
  },
  {
    slug: 'spinner-styles',
    title: 'Spinner Styles',
    section: 'Style examples',
    resource: 'termcn-spinner-styles',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/spinner-styles.tsx',
    description: 'Seven distinct terminal indicators with readable labels and a reduced-motion alternative.',
  },
  {
    slug: 'status-message-variants',
    title: 'Status Message Variants',
    section: 'Style examples',
    resource: 'termcn-status-message-variants',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/status-message-variants.tsx',
    description: 'Status words and symbols carry the meaning independently of color.',
  },
  {
    slug: 'tag-outline-demo',
    title: 'Outline Tags',
    section: 'Style examples',
    resource: 'termcn-tag-outline-demo',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/tag-outline-demo.tsx',
    description: 'Two ordinary inline labels with square unfilled treatments.',
  },
  {
    slug: 'theme-showcase',
    title: 'Theme Showcase',
    section: 'Style examples',
    resource: 'termcn-theme-showcase',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/theme-showcase.tsx',
    description: 'Compare identical fixture states inside independent light and dark scopes.',
  },
  {
    slug: 'dither-area-chart-variants',
    title: 'Dither Area Chart Variants',
    section: 'Dither chart examples',
    resource: 'termcn-dither-area-chart-variants',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/dither-area-chart-variants.tsx',
    description: 'Compare dotted, hatched, solid and graduated dither fills using one series.',
  },
  {
    slug: 'dither-area-chart-stacking',
    title: 'Dither Area Chart Stacking',
    section: 'Dither chart examples',
    resource: 'termcn-dither-area-chart-stacking',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/dither-area-chart-stacking.tsx',
    description: 'Compare absolute stacks and percentage normalization.',
  },
  {
    slug: 'dither-bar-chart-variants',
    title: 'Dither Bar Chart Variants',
    section: 'Dither chart examples',
    resource: 'termcn-dither-bar-chart-variants',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/dither-bar-chart-variants.tsx',
    description: 'Four fill treatments on the same recorded deployment counts.',
  },
  {
    slug: 'dither-bar-chart-stacking',
    title: 'Dither Bar Chart Stacking',
    section: 'Dither chart examples',
    resource: 'termcn-dither-bar-chart-stacking',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/dither-bar-chart-stacking.tsx',
    description: 'Compare volume stacks against fixed 100 percent totals.',
  },
  {
    slug: 'dither-line-chart-variants',
    title: 'Dither Line Chart Variants',
    section: 'Dither chart examples',
    resource: 'termcn-dither-line-chart-variants',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/dither-line-chart-variants.tsx',
    description: 'Compare solid and dashed lines with a shared keyboard sample control.',
  },
  {
    slug: 'dither-pie-chart-variants',
    title: 'Dither Pie Chart Variants',
    section: 'Dither chart examples',
    resource: 'termcn-dither-pie-chart-variants',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/dither-pie-chart-variants.tsx',
    description: 'Four fill treatments preserve identical proportional channel shares.',
  },
  {
    slug: 'dither-radar-chart-variants',
    title: 'Dither Radar Chart Variants',
    section: 'Dither chart examples',
    resource: 'termcn-dither-radar-chart-variants',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/dither-radar-chart-variants.tsx',
    description: 'Four pattern treatments preserve the real six-axis geometry.',
  },
  {
    slug: 'dither-sparkline-variants',
    title: 'Dither Sparkline Variants',
    section: 'Dither chart examples',
    resource: 'termcn-dither-sparkline-variants',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/dither-sparkline-variants.tsx',
    description: 'Axis-free compact trends with four exact pattern treatments.',
  },
  {
    slug: 'confirm-demo',
    title: 'Confirmation Prompt',
    section: 'Control examples',
    resource: 'termcn-confirm-demo',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/confirm-demo.tsx',
    description: 'Confirm or cancel a temporary change to the local fixture.',
  },
  {
    slug: 'error-boundary-demo',
    title: 'Recoverable Error Boundary',
    section: 'Control examples',
    resource: 'termcn-error-boundary-demo',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/error-boundary-demo.tsx',
    description: 'An invalid sample is isolated so the surrounding controls remain available.',
  },
  {
    slug: 'link-show-href',
    title: 'Link with Destination',
    section: 'Control examples',
    resource: 'termcn-link-show-href',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/link-show-href.tsx',
    description: 'The link has both a readable title and its literal destination.',
  },
  {
    slug: 'markdown-demo',
    title: 'Rendered Markdown',
    section: 'Control examples',
    resource: 'termcn-markdown-demo',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/markdown-demo.tsx',
    description: 'Inspect the semantic HTML of a local Markdown sample beside its exact source.',
  },
  {
    slug: 'markdown-streaming-demo',
    title: 'Streaming Markdown',
    section: 'Control examples',
    resource: 'termcn-markdown-streaming-demo',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/markdown-streaming-demo.tsx',
    description: 'Start and reset the incremental reveal of a local sample.',
  },
  {
    slug: 'scroll-view-scrollbar',
    title: 'Scrollable Terminal Pane',
    section: 'Control examples',
    resource: 'termcn-scroll-view-scrollbar',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/scroll-view-scrollbar.tsx',
    description: 'Scroll a bounded native region using its scrollbar or the keyboard.',
  },
  {
    slug: 'table-selectable',
    title: 'Selectable Table',
    section: 'Control examples',
    resource: 'termcn-table-selectable',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/table-selectable.tsx',
    description: 'Select one or more rows; the header checkbox represents the mixed state.',
  },
  {
    slug: 'table-sortable',
    title: 'Sortable Table',
    section: 'Control examples',
    resource: 'termcn-table-sortable',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/table-sortable.tsx',
    description: 'Sort by source name or numeric record count with a native table.',
  },
  {
    slug: 'text-input-cursor',
    title: 'Text Input Cursor',
    section: 'Control examples',
    resource: 'termcn-text-input-cursor',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/text-input-cursor.tsx',
    description: 'A native editing field with a themed caret.',
  },
  {
    slug: 'text-input-label',
    title: 'Labeled Text Input',
    section: 'Control examples',
    resource: 'termcn-text-input-label',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/text-input-label.tsx',
    description: 'A visible label remains associated with the field.',
  },
  {
    slug: 'text-input-placeholder',
    title: 'Text Input Placeholder',
    section: 'Control examples',
    resource: 'termcn-text-input-placeholder',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/text-input-placeholder.tsx',
    description: 'The placeholder is a hint, not the accessible label.',
  },
  {
    slug: 'toast-error',
    title: 'Error Toast',
    section: 'Control examples',
    resource: 'termcn-toast-error',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/toast-error.tsx',
    description: 'A simulated failed export announces a dismissible local error.',
  },
  {
    slug: 'dither-area-chart-demo',
    title: 'Dither Area Chart',
    section: 'Dither chart examples',
    resource: 'termcn-dither-area-chart-demo',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/dither-area-chart-demo.tsx',
    description: 'A single area plot uses a screen-density dither fill and exposes its exact sample values.',
  },
  {
    slug: 'dither-bar-chart-demo',
    title: 'Dither Bar Chart',
    section: 'Dither chart examples',
    resource: 'termcn-dither-bar-chart-demo',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/dither-bar-chart-demo.tsx',
    description: 'Compare individual deployment counts using six separately drawn dithered columns.',
  },
  {
    slug: 'dither-line-chart-demo',
    title: 'Dither Line Chart',
    section: 'Dither chart examples',
    resource: 'termcn-dither-line-chart-demo',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/dither-line-chart-demo.tsx',
    description: 'Inspect points on a terminal trend using the keyboard-controlled sample reader.',
  },
  {
    slug: 'dither-pie-chart-demo',
    title: 'Dither Pie Chart',
    section: 'Dither chart examples',
    resource: 'termcn-dither-pie-chart-demo',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/dither-pie-chart-demo.tsx',
    description: 'Read four actual channel shares in hatched pie sectors.',
  },
  {
    slug: 'dither-radar-chart-demo',
    title: 'Dither Radar Chart',
    section: 'Dither chart examples',
    resource: 'termcn-dither-radar-chart-demo',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/dither-radar-chart-demo.tsx',
    description: 'Read six measured scores on a Hatched terminal radar with real geometric scaling.',
  },
  {
    slug: 'dither-sparkline-demo',
    title: 'Dither Sparkline',
    section: 'Dither chart examples',
    resource: 'termcn-dither-sparkline-demo',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/dither-sparkline-demo.tsx',
    description: 'A dotted compact series removes large chart axes while keeping exact values available.',
  },
  {
    slug: 'stopwatch-demo',
    title: 'Stopwatch',
    section: 'Control examples',
    resource: 'termcn-stopwatch-demo',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/stopwatch-demo.tsx',
    description: 'Start, pause, reset and record laps with a local elapsed-time counter.',
  },
  {
    slug: 'timer-demo',
    title: 'Countdown Timer',
    section: 'Control examples',
    resource: 'termcn-timer-demo',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/timer-demo.tsx',
    description: 'Start or pause a countdown tied to elapsed time. Reset restores the original duration.',
  },
  {
    slug: 'dialog-demo',
    title: 'Non-modal Dialog',
    description: 'Open a non-modal inspector while the rest of the demo remains available.',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/dialog-demo.tsx',
    section: 'Control examples',
    resource: 'termcn-dialog-demo',
  },
  {
    slug: 'modal-demo',
    title: 'Modal Dialog',
    description: 'Open a modal confirmation with contained focus and an explicit resolution.',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/modal-demo.tsx',
    section: 'Control examples',
    resource: 'termcn-modal-demo',
  },
  {
    slug: 'form-demo',
    title: 'Terminal Form',
    description: 'Fill a real description and choose a destination. Submit shows a local summary only.',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/form-demo.tsx',
    section: 'Control examples',
    resource: 'termcn-form-demo',
  },
  {
    slug: 'form-field-demo',
    title: 'Labeled Form Field',
    description: 'A visible label, a persistent hint and field-specific error are programmatically connected.',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/form-field-demo.tsx',
    section: 'Control examples',
    resource: 'termcn-form-field-demo',
  },
  {
    slug: 'multi-select-demo',
    title: 'Native Multi-select',
    description: 'Select multiple independent destinations with native platform controls and inspect the chosen list.',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/multi-select-demo.tsx',
    section: 'Control examples',
    resource: 'termcn-multi-select-demo',
  },
  {
    slug: 'checkbox-group-demo',
    title: 'Native Checkbox Group',
    description: 'Choose independent output formats with a visible group label and local summary.',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/checkbox-group-demo.tsx',
    section: 'Control examples',
    resource: 'termcn-checkbox-group-demo',
  },
  {
    slug: 'help-demo',
    title: 'Contextual Terminal Help',
    description: 'Choose a scope to show the relevant command hints and one working local help action.',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/help-demo.tsx',
    section: 'Control examples',
    resource: 'termcn-help-demo',
  },
  {
    slug: 'keyboard-shortcuts-demo',
    title: 'Working Keyboard Shortcuts',
    description:
      'Press a shortcut while the specimen is focused or use the on-screen buttons to invoke its local action.',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/keyboard-shortcuts-demo.tsx',
    section: 'Control examples',
    resource: 'termcn-keyboard-shortcuts-demo',
  },
  {
    slug: 'tabs-demo',
    title: 'Terminal Tabs',
    description: 'Switch horizontal views with the keyboard or pointer. The selected tab has its own labeled panel.',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/tabs-demo.tsx',
    section: 'Control examples',
    resource: 'termcn-tabs-demo',
  },
  {
    slug: 'tabbed-content-demo',
    title: 'Tabbed Terminal Content',
    description: 'Switch the narrow workspace sidebar between distinct Build, Checks and Notes panels.',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/tabbed-content-demo.tsx',
    section: 'Control examples',
    resource: 'termcn-tabbed-content-demo',
  },
  {
    slug: 'app-shell-demo',
    title: 'Terminal Application Shell',
    description: 'Use the local navigation to change the workspace view without navigating away from the specimen.',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/app-shell-demo.tsx',
    section: 'Control examples',
    resource: 'termcn-app-shell-demo',
  },
  {
    slug: 'embedded-terminal-demo',
    title: 'Embedded Terminal Fixture',
    description:
      'Exercise a small allowlisted browser-local command fixture. This is not a PTY and does not run operating system commands.',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/embedded-terminal-demo.tsx',
    section: 'Control examples',
    resource: 'termcn-embedded-terminal-demo',
  },
  {
    slug: 'alert-demo',
    resource: 'termcn-alert-demo',
    title: 'Success and information notices',
    section: 'Control examples',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/alert-demo.tsx',
    description: 'Shows two distinct readable notices and their semantic tones.',
  },
  {
    slug: 'badge-demo',
    resource: 'termcn-badge-demo',
    title: 'Four status badges',
    section: 'Control examples',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/badge-demo.tsx',
    description: 'Uses distinct text and semantic tones for recorded statuses.',
  },
  {
    slug: 'banner-demo',
    resource: 'termcn-banner-demo',
    title: 'Informational deployment banner',
    section: 'Control examples',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/banner-demo.tsx',
    description: 'Shows a single read-only notice separating fixture status from other controls.',
  },
  {
    slug: 'checkbox-demo',
    resource: 'termcn-checkbox-demo',
    title: 'Mixed checkbox group',
    section: 'Control examples',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/checkbox-demo.tsx',
    description: 'Shows selected, unselected and genuinely indeterminate checkboxes.',
  },
  {
    slug: 'radio-group-demo',
    resource: 'termcn-radio-group-demo',
    title: 'Single-choice radio group',
    section: 'Control examples',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/radio-group-demo.tsx',
    description: 'Choose one stable value with native keyboard selection.',
  },
  {
    slug: 'select-demo',
    resource: 'termcn-select-demo',
    title: 'Native framework chooser',
    section: 'Control examples',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/select-demo.tsx',
    description: 'Choose one real named value with the native select.',
  },
  {
    slug: 'toggle-demo',
    resource: 'termcn-toggle-demo',
    title: 'Local display switch',
    section: 'Control examples',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/toggle-demo.tsx',
    description: 'An initially enabled native switch changes only the local preview.',
  },
  {
    slug: 'skeleton-demo',
    resource: 'termcn-skeleton-demo',
    title: 'Three-row loading placeholder',
    section: 'Control examples',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/skeleton-demo.tsx',
    description: 'Keeps three decorative blocks and one real loading status.',
  },
  {
    slug: 'spinner-demo',
    resource: 'termcn-spinner-demo',
    title: 'Two busy indicator treatments',
    section: 'Control examples',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/spinner-demo.tsx',
    description: 'Pairs independently marked spinner shapes with readable local loading labels.',
  },
  {
    slug: 'text-area-demo',
    resource: 'termcn-text-area-demo',
    title: 'Four-row description field',
    section: 'Control examples',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/text-area-demo.tsx',
    description: 'Provides a labeled multiline text field with a hint.',
  },
  {
    slug: 'text-input-demo',
    resource: 'termcn-text-input-demo',
    title: 'Labeled single-line input',
    section: 'Control examples',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/text-input-demo.tsx',
    description: 'Provides a named text field with a prompt but a separate accessible name.',
  },
  {
    slug: 'progress-bar-demo',
    resource: 'termcn-progress-bar-demo',
    title: 'Labeled linear progress',
    section: 'Control examples',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/progress-bar-demo.tsx',
    description: 'The native progress element has a readable 62 percent value.',
  },
  {
    slug: 'progress-circle-demo',
    resource: 'termcn-progress-circle-demo',
    title: 'Circular progress with percentage',
    section: 'Control examples',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/progress-circle-demo.tsx',
    description: 'Exposes a native value and an original circular 75 percent graph.',
  },
  {
    slug: 'number-input-demo',
    resource: 'termcn-number-input-demo',
    title: 'Bounded quantity entry',
    section: 'Control examples',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/number-input-demo.tsx',
    description: 'Uses native number entry with explicit 0–100 bounds and single increments.',
  },
  {
    slug: 'date-picker-demo',
    resource: 'termcn-date-picker-demo',
    title: 'Preselected date picker',
    section: 'Control examples',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/date-picker-demo.tsx',
    description: 'A native date field preserves the preselected ISO date and supports local selection.',
  },
  {
    slug: 'code-demo',
    resource: 'termcn-code-demo',
    title: 'Single command example',
    section: 'Control examples',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/code-demo.tsx',
    description: 'Shows a labeled shell command without running it.',
  },
  {
    slug: 'breadcrumb-demo',
    resource: 'termcn-breadcrumb-demo',
    title: 'Three-level breadcrumb',
    section: 'Control examples',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/breadcrumb-demo.tsx',
    description: 'Marks the active item and preserves two local destinations.',
  },
  {
    slug: 'drawer-demo',
    resource: 'termcn-drawer-demo',
    title: 'Right-side fixture drawer',
    section: 'Control examples',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/drawer-demo.tsx',
    description: 'Opens a native modal with original details aligned to the right.',
  },
  {
    slug: 'status-message-demo',
    resource: 'termcn-status-message-demo',
    title: 'Healthy fixture status',
    section: 'Control examples',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/status-message-demo.tsx',
    description: 'Pairs one semantic success mark with a real status message.',
  },
  {
    slug: 'log-demo',
    resource: 'termcn-log-demo',
    title: 'Leveled verification log',
    section: 'Control examples',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/log-demo.tsx',
    description: 'Displays six original messages without timestamps or external services.',
  },
  {
    slug: 'heading-demo',
    resource: 'termcn-heading-demo',
    title: 'Heading levels example',
    section: 'Control examples',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/heading-demo.tsx',
    description: 'Shows clear hierarchy with two real heading levels beneath the specimen title.',
  },
  {
    slug: 'divider-demo',
    resource: 'termcn-divider-demo',
    title: 'Labeled section divider',
    section: 'Control examples',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/divider-demo.tsx',
    description: 'Separates two paragraphs with a centered label without relying on color.',
  },
  {
    slug: 'spacer-demo',
    resource: 'termcn-spacer-demo',
    title: 'Flexible terminal spacer',
    section: 'Control examples',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/spacer-demo.tsx',
    description: 'Two aligned labels stay on opposite ends of a responsive row.',
  },
  {
    slug: 'directory-tree-demo',
    resource: 'termcn-directory-tree-demo',
    title: 'Local fixture directory tree',
    section: 'Control examples',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/directory-tree-demo.tsx',
    description: 'Expands caller-provided fixture files without accessing a filesystem.',
  },
  {
    slug: 'search-input-demo',
    resource: 'termcn-search-input-demo',
    title: 'Package search field',
    section: 'Control examples',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/search-input-demo.tsx',
    description: 'Filters original package choices as typed and leaves free text editable.',
  },
  {
    slug: 'email-input-demo',
    resource: 'termcn-email-input-demo',
    title: 'Named email field',
    section: 'Control examples',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/email-input-demo.tsx',
    description: 'Uses native email validation and retains an explicit label.',
  },
  {
    slug: 'key-value-demo',
    resource: 'termcn-key-value-demo',
    title: 'Terminal key–value values',
    section: 'Control examples',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/key-value-demo.tsx',
    description: 'Labels three caller-owned metadata values using a description list.',
  },
  {
    slug: 'definition-demo',
    resource: 'termcn-definition-demo',
    title: 'Terminal glossary definitions',
    section: 'Control examples',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/definition-demo.tsx',
    description: 'Provides three original term and definition pairs with native semantics.',
  },
  {
    slug: 'json-demo',
    resource: 'termcn-json-demo',
    title: 'Readable JSON fixture',
    section: 'Control examples',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/json-demo.tsx',
    description: 'Prints a formatted original JSON record with no external assets.',
  },
  {
    slug: 'aspect-ratio-demo',
    resource: 'termcn-aspect-ratio-demo',
    title: 'Wide content frame',
    section: 'Control examples',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/aspect-ratio-demo.tsx',
    description: 'A 16:9 original content viewport maintains its proportions at narrow widths.',
  },
  {
    slug: 'box-demo',
    resource: 'termcn-box-demo',
    title: 'Focused container',
    section: 'Control examples',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/box-demo.tsx',
    description: 'Emphasizes one framed, focusable sample with square geometry.',
  },
  {
    slug: 'card-demo',
    resource: 'termcn-card-demo',
    title: 'Local system information card',
    section: 'Control examples',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/card-demo.tsx',
    description: 'Shows a title, subtitle, and two original system facts.',
  },
  {
    slug: 'center-demo',
    resource: 'termcn-center-demo',
    title: 'Centered specimen',
    section: 'Control examples',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/center-demo.tsx',
    description: 'Horizontally and vertically centers a visible label.',
  },
  {
    slug: 'columns-demo',
    resource: 'termcn-columns-demo',
    title: 'Aligned three-column row',
    section: 'Control examples',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/columns-demo.tsx',
    description: 'Three original labels stay centered in equal-width columns.',
  },
  {
    slug: 'grid-demo',
    resource: 'termcn-grid-demo',
    title: 'Six grid cells',
    section: 'Control examples',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/grid-demo.tsx',
    description: 'Uses a three-column terminal grid without clipping at narrow widths.',
  },
  {
    slug: 'stack-demo',
    resource: 'termcn-stack-demo',
    title: 'Vertical content stack',
    section: 'Control examples',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/stack-demo.tsx',
    description: 'Three readable rows maintain vertical order and spacing.',
  },
  {
    slug: 'panel-demo',
    resource: 'termcn-panel-demo',
    title: 'Fixed-width status panel',
    section: 'Control examples',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/panel-demo.tsx',
    description: 'Keeps a clearly named panel within a 40-cell maximum width.',
  },
  {
    slug: 'sidebar-demo',
    resource: 'termcn-sidebar-demo',
    title: 'Explorer navigation sidebar',
    section: 'Control examples',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/sidebar-demo.tsx',
    description: 'Marks the inbox current, includes a count and a real projects disclosure.',
  },
  {
    slug: 'info-box-demo',
    resource: 'termcn-info-box-demo',
    title: 'Package information box',
    section: 'Control examples',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/info-box-demo.tsx',
    description: 'Shows an original package label and version with metadata rows.',
  },
  {
    slug: 'bullet-list-demo',
    resource: 'termcn-bullet-list-demo',
    title: 'Nested tasks and status list',
    section: 'Control examples',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/bullet-list-demo.tsx',
    description: 'Uses original indented tasks with completed and pending states.',
  },
  {
    slug: 'help-screen-demo',
    resource: 'termcn-help-screen-demo',
    title: 'Command and flag help screen',
    section: 'Control examples',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/help-screen-demo.tsx',
    description: 'Shows original usage, commands, and flags in two distinct groups.',
  },
  {
    slug: 'welcome-screen-demo',
    resource: 'termcn-welcome-screen-demo',
    title: 'Two-section welcome screen',
    section: 'Control examples',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/welcome-screen-demo.tsx',
    description: 'Uses a local original mark with environment, quick start, and recent fixtures.',
  },
  {
    slug: 'splash-screen-demo',
    resource: 'termcn-splash-screen-demo',
    title: 'Terminal splash screen',
    section: 'Control examples',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/splash-screen-demo.tsx',
    description: 'Presents original application identity, attribution, and ready state.',
  },
  {
    slug: 'image-demo',
    resource: 'termcn-image-demo',
    title: 'Original browser image specimen',
    section: 'Control examples',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/image-demo.tsx',
    description: 'Displays a real native SVG image with alternative text, without terminal protocol dependencies.',
  },
  {
    slug: 'big-text-demo',
    resource: 'termcn-big-text-demo',
    title: 'Oversized terminal title',
    section: 'Control examples',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/big-text-demo.tsx',
    description: 'Presents original block lettering with one accessible text label.',
  },
  {
    slug: 'chat-message-demo',
    resource: 'termcn-chat-message-demo',
    title: 'Assistant message with a time',
    section: 'Control examples',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/chat-message-demo.tsx',
    description: 'Separates author, timestamp, and actual original message content.',
  },
  {
    slug: 'chat-thread-demo',
    resource: 'termcn-chat-thread-demo',
    title: 'Two-role local message thread',
    section: 'Control examples',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/chat-thread-demo.tsx',
    description: 'Shows two original messages with sender labels in an ordered conversation.',
  },
  {
    slug: 'conversation-history-demo',
    resource: 'termcn-conversation-history-demo',
    title: 'Scrollable conversation history',
    section: 'Control examples',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/conversation-history-demo.tsx',
    description: 'Ten original messages in a bounded keyboard-scrollable region.',
  },
  {
    slug: 'diff-view-demo',
    resource: 'termcn-diff-view-demo',
    title: 'Line-numbered source comparison',
    section: 'Control examples',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/diff-view-demo.tsx',
    description: 'Shows exact original fixture removals, additions, and neutral context.',
  },
  {
    slug: 'digits-demo',
    resource: 'termcn-digits-demo',
    title: 'Four-digit terminal readout',
    section: 'Control examples',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/digits-demo.tsx',
    description: 'Displays four original numerical digits with one accessible value.',
  },
  {
    slug: 'file-change-demo',
    resource: 'termcn-file-change-demo',
    title: 'Original changed-file directory',
    section: 'Control examples',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/file-change-demo.tsx',
    description: 'Lists modified, added, and deleted fixture records without touching files.',
  },
  {
    slug: 'git-status-demo',
    resource: 'termcn-git-status-demo',
    title: 'Snapshot of branch state',
    section: 'Control examples',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/git-status-demo.tsx',
    description: 'Shows staged, modified, and ahead counts from original local fixture data.',
  },
  {
    slug: 'gradient-demo',
    resource: 'termcn-gradient-demo',
    title: 'Palette-aware gradient heading',
    section: 'Control examples',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/gradient-demo.tsx',
    description: 'Uses a three-tone original gradient with readable text and forced-color fallback.',
  },
  {
    slug: 'tag-demo',
    resource: 'termcn-tag-demo',
    title: 'Inline specimen tags',
    section: 'Control examples',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/tag-demo.tsx',
    description: 'Three distinct original tags retain their labels without interaction.',
  },
  {
    slug: 'token-usage-demo',
    resource: 'termcn-token-usage-demo',
    title: 'Prompt and output token tally',
    section: 'Control examples',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/token-usage-demo.tsx',
    description: 'Shows separate original input and output values plus their computed total.',
  },
  {
    slug: 'tool-approval-demo',
    resource: 'termcn-tool-approval-demo',
    title: 'Simulated permission decision',
    section: 'Control examples',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/tool-approval-demo.tsx',
    description: 'Shows risk and explicit local approval choices without executing commands.',
  },
  {
    slug: 'tool-call-demo',
    resource: 'termcn-tool-call-demo',
    title: 'Completed tool-call receipt',
    section: 'Control examples',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/tool-call-demo.tsx',
    description: 'Shows a tool label, original parameters, readable result, and elapsed duration.',
  },
  {
    slug: 'thinking-block-demo',
    resource: 'termcn-thinking-block-demo',
    title: 'Fixture planning disclosure',
    section: 'Control examples',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/thinking-block-demo.tsx',
    description: 'Reveals authored sample planning notes, not any hidden model reasoning.',
  },
  {
    slug: 'streaming-text-demo',
    resource: 'termcn-streaming-text-demo',
    title: 'Replayable fixture text stream',
    section: 'Control examples',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/streaming-text-demo.tsx',
    description: 'A real local replay reveals authored chunks, with a readable non-animated fallback.',
  },
  {
    slug: 'clipboard-demo',
    resource: 'termcn-clipboard-demo',
    title: 'Copy a local command',
    section: 'Control examples',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/clipboard-demo.tsx',
    description: 'Copies a known fixture string after a user gesture and reports actual success.',
  },
  {
    slug: 'color-picker-demo',
    resource: 'termcn-color-picker-demo',
    title: 'Native fixture color picker',
    section: 'Control examples',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/color-picker-demo.tsx',
    description: 'Selects a native color and immediately displays its actual hexadecimal value.',
  },
  {
    slug: 'masked-input-demo',
    resource: 'termcn-masked-input-demo',
    title: 'Masked telephone fixture input',
    section: 'Control examples',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/masked-input-demo.tsx',
    description: 'Formats at most ten caller-entered digits without sending a number.',
  },
  {
    slug: 'menu-demo',
    resource: 'termcn-menu-demo',
    title: 'File action menu specimen',
    section: 'Control examples',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/menu-demo.tsx',
    description: 'Shows distinct local commands, a divider, shortcut hints, and a disabled export.',
  },
  {
    slug: 'model-selector-demo',
    resource: 'termcn-model-selector-demo',
    title: 'Caller-defined model selector',
    section: 'Control examples',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/model-selector-demo.tsx',
    description: 'Two fictional models show providers and separate context-window capabilities.',
  },
  {
    slug: 'multi-progress-demo',
    resource: 'termcn-multi-progress-demo',
    title: 'Three work progress bars',
    section: 'Control examples',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/multi-progress-demo.tsx',
    description: 'Original mixed in-progress and complete steps expose real native progress values.',
  },
  {
    slug: 'notification-center-demo',
    resource: 'termcn-notification-center-demo',
    title: 'Bounded notifications center',
    section: 'Control examples',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/notification-center-demo.tsx',
    description: 'Keeps at most five original local notifications, with readable individual removal.',
  },
  {
    slug: 'pagination-demo',
    resource: 'termcn-pagination-demo',
    title: 'Ten-page fixture pagination',
    section: 'Control examples',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/pagination-demo.tsx',
    description: 'Uses bounded previous and next controls with the active page announced.',
  },
  {
    slug: 'password-input-demo',
    resource: 'termcn-password-input-demo',
    title: 'Local password visibility control',
    section: 'Control examples',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/password-input-demo.tsx',
    description: 'Toggles visibility for a fictional sample, without saving or sending it.',
  },
  {
    slug: 'path-input-demo',
    resource: 'termcn-path-input-demo',
    title: 'Fixture path autocomplete',
    section: 'Control examples',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/path-input-demo.tsx',
    description: 'Suggests fixed relative paths without accessing a filesystem.',
  },
  {
    slug: 'popover-demo',
    resource: 'termcn-popover-demo',
    title: 'Help popover specimen',
    section: 'Control examples',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/popover-demo.tsx',
    description: 'Opens a native light-dismiss help panel with keyboard Escape behavior.',
  },
  {
    slug: 'time-picker-demo',
    resource: 'termcn-time-picker-demo',
    title: 'Native meeting time fixture',
    section: 'Control examples',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/time-picker-demo.tsx',
    description: 'A named time input retains the preset and ordinary native editing.',
  },
  {
    slug: 'tag-input-demo',
    resource: 'termcn-tag-input-demo',
    title: 'Enter and remove local tags',
    section: 'Control examples',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/tag-input-demo.tsx',
    description: 'Adds real local tags without any backend and prevents duplicates.',
  },
  {
    slug: 'toast-demo',
    resource: 'termcn-toast-demo',
    title: 'Success toast demonstration',
    section: 'Control examples',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/toast-demo.tsx',
    description: 'Shows and dismisses a real inline success notice with focus restoration.',
  },
  {
    slug: 'bar-chart-demo',
    resource: 'termcn-bar-chart-demo',
    title: 'Traffic bars with exact values',
    section: 'Control examples',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/bar-chart-demo.tsx',
    description: 'Four original bars use one scale and readable values.',
  },
  {
    slug: 'gauge-demo',
    resource: 'termcn-gauge-demo',
    title: 'CPU usage dial',
    section: 'Control examples',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/gauge-demo.tsx',
    description: 'Shows a true 67 percent arc and a native accessible meter.',
  },
  {
    slug: 'heat-map-demo',
    resource: 'termcn-heat-map-demo',
    title: 'Labeled weekday heat grid',
    section: 'Control examples',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/heat-map-demo.tsx',
    description: 'A native table identifies each row, column, and count; intensity is supplemental.',
  },
  {
    slug: 'line-chart-demo',
    resource: 'termcn-line-chart-demo',
    title: 'Four-point line chart',
    section: 'Control examples',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/line-chart-demo.tsx',
    description: 'Plots actual original daily values and exposes the same values in text.',
  },
  {
    slug: 'pie-chart-demo',
    resource: 'termcn-pie-chart-demo',
    title: 'Pie with share legend',
    section: 'Control examples',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/pie-chart-demo.tsx',
    description: 'Draws proportional original sectors and supplies exact readable values.',
  },
  {
    slug: 'sparkline-demo',
    resource: 'termcn-sparkline-demo',
    title: 'Compact traffic sparkline',
    section: 'Control examples',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/sparkline-demo.tsx',
    description: 'Displays four real fixture points without requiring a full axis.',
  },
  {
    slug: 'data-grid-demo',
    resource: 'termcn-data-grid-demo',
    title: 'Original fixture review grid',
    section: 'Control examples',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/data-grid-demo.tsx',
    description: 'Original native data rows with labeled headers.',
  },
  {
    slug: 'table-demo',
    resource: 'termcn-table-demo',
    title: 'Original release inventory',
    section: 'Control examples',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/table-demo.tsx',
    description: 'Original native data rows with labeled headers.',
  },
  {
    slug: 'usage-monitor-demo',
    resource: 'termcn-usage-monitor-demo',
    title: 'Local usage monitor',
    section: 'Control examples',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/usage-monitor-demo.tsx',
    description: 'Shows original quota and latency metrics and a local session clock without a provider.',
  },
  {
    slug: 'scroll-view-demo',
    resource: 'termcn-scroll-view-demo',
    title: 'Five-row terminal scroll view',
    section: 'Control examples',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/scroll-view-demo.tsx',
    description: 'Eight rows appear in a keyboard-focusable native scroll region.',
  },
  {
    slug: 'virtual-list-demo',
    resource: 'termcn-virtual-list-demo',
    title: 'Virtual window over 1,000 rows',
    section: 'Control examples',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/virtual-list-demo.tsx',
    description: 'Keeps native scrolling and mounts only a bounded window of actual original rows.',
  },
  {
    slug: 'qr-code-demo',
    resource: 'termcn-qr-code-demo',
    title: 'Scannable registry QR code',
    section: 'Control examples',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/qr-code-demo.tsx',
    description: 'A verified original matrix encodes the public registry URL; the link is also readable.',
  },
  {
    slug: 'command-palette-demo',
    resource: 'termcn-command-palette-demo',
    title: 'Grouped terminal command filter',
    section: 'Control examples',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/command-palette-demo.tsx',
    description: 'Filters real local destination links grouped by work area and retains shortcut hints.',
  },
  {
    slug: 'file-picker-demo',
    resource: 'termcn-file-picker-demo',
    title: 'Scoped file picker',
    section: 'Control examples',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/file-picker-demo.tsx',
    description: 'Provides directory-choice navigation using fixed records, without reading a filesystem.',
  },
  {
    slug: 'link-demo',
    resource: 'termcn-link-demo',
    title: 'Terminal reference link',
    section: 'Control examples',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/link-demo.tsx',
    description: 'Uses a real link to the public reference with a descriptive label.',
  },
  {
    slug: 'list-demo',
    resource: 'termcn-list-demo',
    title: 'Labeled entries and descriptions',
    section: 'Control examples',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/list-demo.tsx',
    description: 'Three original named entries include real descriptive text.',
  },
  {
    slug: 'login-flow-demo',
    resource: 'termcn-login-flow-demo',
    title: 'Local login method selection',
    section: 'Control examples',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/login-flow-demo.tsx',
    description: 'Shows an original announcement and allows selecting a method without credentials or a real sign-in.',
  },
  {
    slug: 'setup-flow-demo',
    resource: 'termcn-setup-flow-demo',
    title: 'Setup steps and feature choices',
    section: 'Control examples',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/setup-flow-demo.tsx',
    description: 'Shows completed and active steps and collects real repeated native checkbox values.',
  },
  {
    slug: 'tooltip-demo',
    resource: 'termcn-tooltip-demo',
    title: 'Save-action tooltip',
    section: 'Control examples',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/tooltip-demo.tsx',
    description: 'A focus or hover target reveals its accessible visual hint, and Escape dismisses it.',
  },
  {
    slug: 'tree-demo',
    resource: 'termcn-tree-demo',
    title: 'Default-expanded source tree',
    section: 'Control examples',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/tree-demo.tsx',
    description: 'Shows a native tree-like disclosure, with original nested files visible by default.',
  },
  {
    slug: 'tree-select-demo',
    resource: 'termcn-tree-select-demo',
    title: 'Grouped native tree selection',
    section: 'Control examples',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/tree-select-demo.tsx',
    description: 'Supports selecting a leaf file by group using a stable native select value.',
  },
  {
    slug: 'wizard-demo',
    resource: 'termcn-wizard-demo',
    title: 'Three-step setup wizard',
    section: 'Control examples',
    source:
      'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/wizard-demo.tsx',
    description: 'Native next and back controls update actual steps and the current state.',
  },
];
