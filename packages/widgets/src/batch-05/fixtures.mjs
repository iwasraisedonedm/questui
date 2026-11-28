export default [
  {
    slug: 'ascii-intro-plate',
    title: 'ASCII intro plate',
    summary: 'Open a product or project page with a compact typographic introduction and a fixed-cell decorative mark.',
    fixture: {
      name: 'Field Notes',
      strapline: 'A pocket-sized log for the web. Record what happened, then keep moving.',
      edition: 'Edition 04',
      route: '/design-system/',
    },
  },
  {
    slug: 'product-spec-sheet',
    title: 'Product spec sheet',
    summary: 'Publish the durable facts people need before adopting a product, with one revision marker.',
    fixture: {
      product: 'Field Notes Offline',
      revision: '4.2',
      summary: 'A local-first notebook export profile.',
      specs: [
        { name: 'Formats', value: 'Text / JSON' },
        { name: 'Import limit', value: '8 MiB / file' },
        { name: 'Required accounts', value: 0 },
        { name: 'Storage', value: 'Local filesystem' },
      ],
    },
  },
  {
    slug: 'plan-feature-matrix',
    title: 'Plan feature matrix',
    summary: 'Compare two offerings in a small native table, separating unavailable features from unspecified terms.',
    fixture: {
      plans: ['Solo', 'Studio'],
      features: [
        { name: 'Projects', values: ['3', '20'] },
        { name: 'Offline export', values: [true, true] },
        { name: 'Review queue', values: [false, true] },
        { name: 'Audit retention', values: [null, '90 days'] },
      ],
    },
  },
  {
    slug: 'keyboard-reference',
    title: 'Keyboard reference',
    summary: 'Document host-provided shortcuts in scannable groups without registering or intercepting any keys.',
    fixture: {
      environment: 'Editor reference / Windows and Linux',
      groups: [
        {
          name: 'Navigate',
          bindings: [
            { keys: ['Ctrl', 'P'], action: 'Open project list' },
            { keys: ['Esc'], action: 'Return to editor' },
          ],
        },
        {
          name: 'Review',
          bindings: [
            { keys: ['Ctrl', 'Enter'], action: 'Open local preview' },
            { keys: ['Shift', 'F4'], action: 'Previous note' },
          ],
        },
      ],
    },
  },
  {
    slug: 'release-bulletin',
    title: 'Release bulletin',
    summary: 'Lead with a release channel and breaking change, then group precisely worded highlights by type.',
    fixture: {
      version: 'v4.2.0',
      published: '2026-11-18',
      channel: 'Preview',
      breaking: 'Saved exports now use UTC timestamps.',
      highlights: [
        { kind: 'Added', text: 'Plain-text notes export.' },
        { kind: 'Changed', text: 'Preview displays relative workspace paths.' },
        { kind: 'Fixed', text: 'Empty headings preserve their layout.' },
      ],
    },
  },
  {
    slug: 'site-route-index',
    title: 'Site route index',
    summary: 'Expose a short, grouped route directory with an explicit current-page marker and real navigation links.',
    fixture: {
      sections: [
        {
          name: 'Reference',
          routes: [
            { label: 'Design system', path: '/design-system/' },
            { label: 'Blocks library', path: '/blocks/' },
          ],
        },
        {
          name: 'Examples',
          routes: [
            { label: 'Widget recipes', path: '/widgets/', current: true },
            { label: 'Flagship workbenches', path: '/flagships/' },
          ],
        },
      ],
    },
  },
  {
    slug: 'profile-link-card',
    title: 'Profile link card',
    summary: 'Give an author or maintainer a compact identity strip, optional note and bounded set of links.',
    fixture: {
      name: 'Ari Stone',
      role: 'Documentation maintainer',
      handle: '@ari',
      note: 'Writes about practical interfaces, accessible data and design tokens.',
      links: [
        { label: 'Design system', href: '/design-system/' },
        { label: 'Examples', href: '/flagships/' },
      ],
    },
  },
  {
    slug: 'publication-brief',
    title: 'Publication brief',
    summary: 'Offer a readable abstract and optional outline before a reader commits to a full article.',
    fixture: {
      title: 'One Border Per Edge',
      summary: 'How shared seams make a workspace easier to scan without making it feel heavier.',
      authors: ['Ari Stone', 'Rin Vale'],
      published: '2026-11-10',
      minuteEstimate: 7,
      sections: ['Start from the task', 'Assign the edge owner', 'Test the narrow layout'],
    },
  },
  {
    slug: 'code-quickstart',
    title: 'Code quickstart',
    summary: 'Pair the smallest useful sample with its prerequisites; the code remains readable and never executes.',
    fixture: {
      filename: 'astro.config.mjs',
      language: 'js',
      code: "import { defineConfig } from 'astro/config';\n\nexport default defineConfig({\n  output: 'static',\n});",
      instructions: 'Set static output for a docs build that does not need a server adapter.',
      requires: ['Astro'],
    },
  },
  {
    slug: 'intake-readiness',
    title: 'Intake readiness',
    summary: 'Show which handoff requirements have been supplied, without sending a form or claiming approval.',
    fixture: {
      reference: 'BRIEF-042',
      requirements: [
        { label: 'Project objective', provided: true },
        { label: 'Audience notes', provided: true },
        { label: 'Sample content', provided: true },
        { label: 'Review contact', provided: false, note: 'Required before scheduling review.' },
      ],
    },
  },
];
