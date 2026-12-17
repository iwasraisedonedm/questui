# TUI / ASCII Website Visual Direction

## Design goal

Create a website that feels like a capable terminal application brought into the browser: information-dense, text-forward, structured, and a little playful. Use terminal conventions as a visual language while preserving the clarity, accessibility, and responsiveness people expect from a website.

The references span several different kinds of projects: terminal component systems, interactive CLI prompts, styling and Markdown tools, ASCII generators, browser themes, and visual inspiration. They should inform specific parts of the design rather than all be treated as examples of the same thing. For example, a prompt library can inform form flows, a styling library can inform color and borders, and an ASCII generator can inform occasional display art.

The result should be **terminal-inspired web design**, not a literal terminal emulator or a screenshot of a command prompt.

## Overall character

The interface should feel:

- **Purposeful:** Each border, label, symbol, and accent has a job.
- **Compact:** Content is efficiently organized without becoming cramped.
- **Text-led:** Typography and layout do most of the visual work.
- **Consistent:** Repeated components use the same spacing, border, and status rules.
- **Approachable:** Terminal references add character without assuming visitors are command-line experts.

Prefer a polished developer tool or editorial workspace over retro-computer cosplay. Nostalgic details can appear, but they should not impair legibility or make the interface feel like a novelty page.

## Page structure and layout

### Use the page as a workspace

Organize the page into a small number of clear regions, such as:

- A compact site header with identity and primary navigation
- A page title area with a short description or status
- Main content in panels, lists, tables, or editorial sections
- Optional side navigation or metadata on wide screens
- A footer with secondary links and relevant project information

Make the hierarchy obvious before adding terminal decoration. Visitors should be able to tell where they are, what the page is for, and what they can do next.

### Build hierarchy with alignment

Terminal layouts often feel orderly because text aligns to a grid. Use that principle in the browser:

- Align panel headings, labels, values, and actions consistently.
- Use columns for key/value details, status lists, or compact metadata.
- Keep content edges and spacing consistent across related panels.
- Use a main content width appropriate to the page; avoid forcing every page into a narrow terminal-sized column.
- Let long-form text use a comfortable line length even when the surrounding interface is compact.

Use whitespace deliberately. Tight spacing can establish density, while larger gaps should separate distinct sections. Do not compress paragraphs, controls, or navigation just to imitate a terminal.

### Use borders to explain relationships

Borders and divider lines can evoke terminal windows and text UIs while helping people scan:

- Use a single consistent border weight and a small set of border colors.
- Reserve enclosing borders for meaningful groups, panels, or interactive regions.
- Use simple horizontal rules to separate sections or rows.
- Avoid drawing a box around every element. Too many nested outlines create visual noise.
- Keep borders visible enough to identify grouping, but subordinate to text and actions.

## Color

Choose a restrained palette and assign colors by role. Both dark and light themes can work; the terminal character comes from the structure and typography as much as from a black background.

### Palette roles

Define colors for:

- Page background
- Panel or raised surface
- Primary text
- Secondary or muted text
- Borders and dividers
- Links and primary actions
- Focus and selected states
- Success, warning, error, and informational status

A useful starting point is a neutral background, readable foreground, muted borders, and one or two accents. Bright green is recognizable as a terminal reference, but it is not required. A carefully limited amber, cyan, blue, violet, or green accent can work just as well.

### Use color consistently

- Use accent colors for meaningful actions, selected states, links, or emphasis.
- Give success, warning, and error distinct colors and pair them with text or icons.
- Do not use color alone to convey status.
- Check contrast for body text, muted labels, borders that communicate state, and focus indicators.
- Keep large areas of saturated color rare so accents retain their meaning.

Avoid relying on glowing neon, heavy gradients, or a full-screen matrix-green treatment to communicate “terminal.”

## Typography

Monospace typography is a defining cue, but it should support reading rather than become a constraint.

### Assign typefaces by function

A practical system can use:

- **Monospace** for navigation, controls, code, IDs, metadata, tables, and short labels
- **A readable text face** for longer descriptions and editorial content when it improves comfort
- **A display treatment** for a page title or an occasional ASCII banner

A single monospace family throughout can create a stronger terminal feel, but test it with real paragraphs and smaller screens. Avoid thin or highly stylized monospace fonts for small text.

### Establish a clear scale

Use a restrained type scale with distinct roles for:

- Page titles
- Section headings
- Panel titles
- Body copy
- Labels and metadata
- Code and terminal output

Keep line height generous enough for reading. Uppercase labels, letter spacing, and compact text work best as accents rather than the default for all content.

### Use ASCII art selectively

ASCII banners and text graphics can provide a memorable opening or mark a section. They should be:

- Short enough to fit common screen widths
- Decorative rather than required to understand the page
- Rendered in a way that preserves spacing
- Hidden, simplified, or horizontally scrollable on narrow screens if needed
- Accompanied by meaningful text when they convey identity or information

Treat ASCII art as illustration, not as the page’s primary navigation or content.

## Components and patterns

Use terminal patterns where they make the interface easier to understand or operate.

### Panels and cards

Panels can group related content, settings, activity, or examples. Give them a clear heading and consistent padding. A panel should represent a real content group, not just provide a decorative box.

### Navigation and tabs

Navigation can borrow terminal cues such as a leading prompt mark, a selected bracket, or a compact divider. Make the current location apparent in both color and text or shape. Use tabs only when they switch between related views within the same context.

### Tables and key/value lists

Tables and aligned rows are a natural fit for dense, structured information. Use them for comparable values, status, or configuration details. On small screens, reduce columns or provide a readable alternate layout rather than shrinking text until it becomes unusable.

### Buttons and links

Buttons may use square corners, crisp borders, and monospace labels. Make them recognizable as interactive controls through contrast, spacing, and hover or focus states. Keep links visually distinct from surrounding text.

### Forms and command prompts

Interactive CLI prompt libraries are useful inspiration for focused questions, choice lists, validation, and step-by-step flows. In a website:

- Use real labels and native form controls where possible.
- Explain the expected input and show errors beside the relevant field.
- Make the current step and available actions clear.
- Preserve entered values when validation fails.
- Avoid making users type commands when a normal control would be clearer.

A command-line input motif can be a visual treatment; it should not pretend that arbitrary shell commands will run unless the product actually supports that behavior.

### Status and activity

Use concise text labels, symbols, or badges for states such as ready, running, complete, warning, and failed. Pair symbols and colors with words so that status remains understandable to screen readers and people who do not recognize a particular glyph.

### Code and rendered output

Code blocks and terminal output should have adequate contrast, preserved whitespace, and clear boundaries. Include copy controls only when useful, and label them accessibly. Distinguish sample output from controls that the visitor can interact with.

## ASCII and terminal ornament

Useful visual details include:

- Box-drawing characters and simple rules
- Prompt symbols, bullets, and cursor marks
- Compact status indicators
- Subtle grid or scanline texture
- Small snippets of ASCII art
- Carefully aligned labels and values

Use these details as a supporting vocabulary. Avoid using unusual Unicode glyphs for essential meaning unless the chosen font and platform support them consistently. Provide a text alternative or a simpler fallback when a symbol is decorative but may render inconsistently.

## Interaction and feedback

A terminal interface feels responsive because its states are explicit. The website should make those states equally clear.

- **Hover:** Show a restrained visual change on interactive elements.
- **Focus:** Provide an obvious keyboard focus indicator that is not removed by terminal styling.
- **Active or selected:** Make the current choice clear through more than a subtle color shift.
- **Loading:** Use a clear status message or restrained progress indicator. Avoid endless decorative typing animations.
- **Success and error:** State what happened and what the visitor can do next.
- **Motion:** Keep animations short and purposeful. Respect the user’s reduced-motion preference.

A blinking cursor or typing effect can add personality to a small, nonessential detail. Avoid making the entire page type itself out, delaying access to content, or using continuous motion as decoration.

## Responsive behavior

A desktop terminal layout does not automatically work on a phone. Design for narrow screens from the start:

- Let panels and columns stack in a useful order.
- Keep navigation usable without requiring precise pointer movement.
- Reflow key/value pairs and tables where necessary.
- Keep touch targets large enough to tap comfortably.
- Allow code or ASCII blocks to scroll horizontally when preserving their layout matters.
- Prevent long URLs, commands, or unbroken strings from widening the page.
- Keep text readable without requiring zoom.

On small screens, preserve the hierarchy and interaction model, not the exact desktop arrangement.

## Accessibility

Terminal styling should not remove normal web accessibility:

- Use semantic headings, links, buttons, lists, tables, and form controls.
- Provide keyboard access and visible focus for every interactive element.
- Give controls clear accessible names and associate form labels with inputs.
- Use sufficient contrast for text, controls, borders, and focus states.
- Do not communicate state by color or ASCII symbol alone.
- Mark decorative ASCII art as hidden from assistive technology when appropriate.
- Respect reduced-motion settings.
- Ensure content remains understandable when custom fonts or special glyphs are unavailable.

## Practical design principles

1. Establish information hierarchy before decoration.
2. Use monospace typography where it reinforces the content or interaction.
3. Keep borders and accent colors consistent across components.
4. Use terminal metaphors to clarify real interface behavior.
5. Make statuses, selections, and errors explicit.
6. Use ASCII art and motion sparingly.
7. Keep the layout comfortable on mobile and accessible by keyboard.
8. Treat inspiration as a source of ideas, not a requirement to copy a particular tool’s branding or implementation.

## Intended result

The finished site should read like a well-designed interface for people who appreciate developer tools: crisp typography, deliberate alignment, compact but comfortable information, clear controls, and occasional ASCII character. It can feel unmistakably terminal-inspired while still behaving like a good website.