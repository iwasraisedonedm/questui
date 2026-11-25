# WebTUI

- URL: https://webtui.ironclad.sh/plugins/theme-catppuccin
- Capture: docs/references/assets/webtui-ironclad-sh-plugins-theme-catppuccin.png
- Browser: agent-browser controlled Chrome, viewport 1440 × 1000
- Capture status: page text and screenshot captured

## Rendered page text

</#>WebTUI


Docs


Showcase


Github


Search

 Search
x

components/accordion:

Accordion

components/badge:

Badge

components/button:

Button

components/checkbox:

Checkbox

components/dialog:

Dialog

components/input:

Input

components/mark:

Mark

components/popover:

Popover

components/pre:

Pre

components/progress:

Progress

components/range:

Range

components/radio:

Radio

components/separator:

Separator

components/spinner:

Spinner

components/switch:

Switch

components/table:

Table

components/textarea:

Textarea

components/tooltip:

Tooltip

components/view:

View

components/typography:

Typography

plugins/plugin-nf:

Nerd Font Plugin

plugins/plugin-declarative-layout:

Declarative Layout

plugins/theme-catppuccin:

Catppuccin Theme

plugins/theme-everforest:

Everforest Theme

contributing/style-guide:

Style Guide

contributing/style-guide:
##
CSS Units

contributing/style-guide:
##
Selectors

contributing/style-guide:
##
Documentation

plugins/plugin-dev:

Developing Plugins

plugins/plugin-dev:
###
Style Layers

contributing/contributing:

Contributing

contributing/contributing:
##
Local Development

contributing/contributing:
##
Issues

contributing/contributing:
##
Pull Requests

installation/vite:

Vite

installation/nextjs:

Next.js

installation/astro:

Astro

installation/astro:
##
Scoping

installation/astro:
###
Frontmatter Imports

installation/astro:
###
<style> tag

installation/astro:
###
Full Library Import

plugins/theme-gruvbox:

Gruvbox Theme

plugins/theme-nord:

Nord Theme

plugins/theme-osmium:

Osmium Theme

plugins/theme-vitesse:

Vitesse Theme

start/ascii-boxes:

ASCII Boxes

start/changelog:

Changelog

start/installation:

Installation

start/intro:

Introduction

start/intro:
##
Features

start/plugins:

Plugins

start/plugins:
##
Official Plugins

start/plugins:
###
Themes

start/plugins:
##
Community Plugins

start/theming:

Theming

start/theming:
##
CSS Variables

start/theming:
###
Font Styles

start/theming:
###
Colors

start/theming:
###
Light & Dark

start/theming:
##
Theme Plugins

start/theming:
###
Using Multiple Theme Accents

start/tuis-vs-guis:

TUIs vs GUIs

start/tuis-vs-guis:
##
Monospace Fonts

start/tuis-vs-guis:
##
Character Cells

 Start

Introduction

TUIs vs GUIs

Installation

ASCII Boxes

Changelog

Theming

Plugins

 Installation

Next.js

Vite

Astro

 Components

Typography

Accordion

Badge

Button

Checkbox

Dialog

Input

Mark

Popover

Pre

Progress

Radio

Range

Separator

Spinner

Switch

Table

Textarea

Tooltip

View

󰐱 Plugins

Nerd Font Plugin

Declarative Layout

Catppuccin Theme

Everforest Theme

Gruvbox Theme

Nord Theme

Osmium Theme

Vitesse Theme

Developing Plugins

 Contributing

Contributing

Style Guide



h

j
k

l

/

# Catppuccin Theme

A port of the Catppuccin color palette to WebTUI

1

2
<h1>Lots</h1>

3
<h2>Of</h2>

4
<h3>Colored</h3>

5
<h4>Headings</h4>

6
<h5>And</h5>

7
<h6>Stuff</h6>

8
<p>And links are <a href="https://example.com">blue</a> now and <code>code</code> is red</p>

9
<span is-="badge" variant-="red">Many</span>

10
<span is-="badge" variant-="teal">Colorful</span>

11
<span is-="badge" variant-="mauve">Badge</span>

12
<span is-="badge" variant-="flamingo">Variants</span><br/>

13
<span is-="badge" variant-="peach">And</span><br/>

14
<button variant-="maroon">Sick</button>

15
<button variant-="rosewater">Button</button>

16
<button variant-="sky">Variants</button>

17
<p>Roses are <mark fg-="rosewater">rowewater</mark>, violets are <mark fg-="lavender">lavender</mark>, peaches are <mark bg-="peach" fg-="background0">peach</mark>, and so are <mark fg-="blue" bg-="background2">blue</mark></p>

18

 Example

 HTML

󰏘 Theme 

Catppuccin Mocha

Catppuccin Macchiato

Catppuccin Frappe

Catppuccin Latte

Dark

Light

## Installation

Install the theme with your preferred package manager

```
bun i @webtui/theme-catppuccin
npm i @webtui/theme-catppuccin
yarn add @webtui/theme-catppuccin
pnpm i @webtui/theme-catppuccin
```

Ensure you import the theme after all the other stylesheets from @webtui/css or the styles will not be applied

```
@layer base, utils, components;

@import '@webtui/css/base.css';
@import '@webtui/css/components/typography.css';
/* ... */

@import '@webtui/theme-catppuccin';
```

Set the data-webtui-theme attribute to the <html> tag

```
<html data-webtui-theme="catppuccin-mocha"></html>
```

To only apply the theme to a specific element, use the same attribute

```
<html data-webtui-theme="dark">
    <body>
        <div data-webtui-theme="catppuccin-mocha">
            <!-- ... -->
        </div>
    </body>
</html>
```

## Flavors

Supports all four Catppuccin theme flavors.

```
<!-- `catppuccin` defaults to `catppuccin-mocha` -->
<html data-webtui-theme="catppuccin">
    <html data-webtui-theme="catppuccin-mocha">
        <html data-webtui-theme="catppuccin-macchiato">
            <html data-webtui-theme="catppuccin-frappe">
                <html data-webtui-theme="catppuccin-latte"></html>
            </html>
        </html>
    </html>
</html>
```

## Components

Components affected/modified by the theme

- Typography

- Badge

- Button

- Mark

### Typography

- Colors headings from h1 to h6

- inline <a> tags are underlined and colored to be var(--sky)

- inline <code> tags are colored to be var(--red)

```
<h1>Heading 1</h1>
<!-- ... -->
<h6>Heading 6</h6>

<p><a href="https://example.com">Link</a> <code>Inline Code</code></p>
```

### Badge

Adds additional variants to badges matching all custom accent colors

```
<span is-="badge" variant-="rosewater">rosewater</span>
<span is-="badge" variant-="flamingo">flamingo</span>
<!-- ... -->
<span is-="badge" variant-="blue">blue</span>
<span is-="badge" variant-="lavender">lavender</span>
```

### Button

Adds additional variants to buttons matching all custom accent colors

```
<button variant-="rosewater">rosewater</button>
<button variant-="flamingo">flamingo</button>
<!-- ... -->
<button variant-="blue">blue</button>
<button variant-="lavender">lavender</button>
```

## Mark

Adds additional fg- and bg- variants to the mark component matching the accent colors.

```
<mark fg-="rosewater">rosewater</mark>
<mark fg-="flamingo" bg-="rosewater">flamingo</mark>
<!-- ... -->
<mark bg-="blue">blue</mark>
<mark fg-="lavender">lavender</mark>
```

## CSS Variables

Adds the following CSS variables to the base layer

```
[data-webtui-theme='catppuccin-*'] {
    /* Accent Colors */
    --rosewater: #f5e0dc;
    --flamingo: #f2cdcd;
    --pink: #f5c2e7;
    --mauve: #cba6f7;
    --red: #f38ba8;
    --maroon: #eba0ac;
    --peach: #fab387;
    --yellow: #f9e2af;
    --green: #a6e3a1;
    --teal: #94e2d5;
    --sky: #89dceb;
    --sapphire: #74c7ec;
    --blue: #89b4fa;
    --lavender: #b4befe;

    /* Background / Foreground Colors */
    --text: #cdd6f4;
    --subtext1: #bac2de;
    --subtext0: #a6adc8;
    --overlay2: #9399b2;
    --overlay1: #7f849c;
    --overlay0: #6c7086;
    --surface2: #585b70;
    --surface1: #45475a;
    --surface0: #313244;
    --base: #1e1e2e;
    --mantle: #181825;
    --crust: #11111b;
}
```

The base background/foreground colors use the following CSS variables from the Catppuccin palette

```
[data-webtui-theme='catppuccin-*'] {
    --background0: var(--base);
    --background1: var(--surface0);
    --background2: var(--surface1);
    --background3: var(--surface2);

    --foreground0: var(--text);
    --foreground1: var(--subtext1);
    --foreground2: var(--overlay2);
}
```

←
<C-p>
Previous

plugins/
Declarative Layout

Next
<C-n>
→

plugins/
Everforest Theme

 Menu

 Docs
