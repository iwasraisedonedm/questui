# WebTUI

- URL: https://webtui.ironclad.sh/start/theming
- Capture: docs/references/assets/webtui-ironclad-sh-start-theming.png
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

# Theming

Theming can be done by editing the CSS variables in the base stylesheet, or if you install a theme plugin

## CSS Variables

@webtui/css ships with a set of CSS variables that control font styles and background/foreground colors

These can be customized with the CSS :root selector on the base layer

```
@layer base {
    :root {
        --font-size: 18px;
        --font-family: 'JetBrainsMono', monospace;
    }
}
```

### Font Styles

```
@layer base {
    :root {
        --font-size: 16px;
        --line-height: 1.3;
        /* Font weight for bold text */
        --font-weight-bold: 700;
        /* Font weight for regular text */
        --font-weight-normal: 400;
        --font-family: monospace;
    }
}
```

### Colors

The base theme consists of four background levels and three foreground levels

Additional color accents/variants can be added to components individually with CSS or by importing a theme plugin

```
@layer base {
    :root {
        /* Default background color */
        --background0: #fff;
        /* Background levels 1-3 */
        --background1: #ddd;
        --background2: #bbb;
        --background3: #999;

        /* Default foreground color */
        --foreground0: #000;
        /* Foreground levels 1-2 */
        --foreground1: #444;
        --foreground2: #888;

        /* Border colors for various components/utils */
        --box-border-color: var(--foreground0);
        --table-border-color: var(--foreground0);
        --separator-color: var(--foreground0);
    }
}
```

Shown below is a screenshot showing the background and foreground colors of a basic light theme, dark theme, Nord, and Catppuccin

### Light & Dark

@webtui/css ships with a basic light and dark theme

To enable the dark theme, simply add data-webtui-theme="dark" to the <html> tag, or any element that should inherit the theme colors

```
<html data-webtui-theme="dark"></html>
```

## Theme Plugins

Theme plugins change the base colors and often include additional color variants and styles for individual components

Check out the Plugins page for a list of available themes

### Using Multiple Theme Accents

Some themes provide different accent colors such as --red, --green, etc

Not all themes use the same accent names (e.g. --blue vs --aqua)

If you intend to use multiple themes, you can use CSS variable fallbacks to use the desired accent color

```
#my-element {
    color: var(--gb-aqua, var(--blue, var(--cyan)));
}
```

←
<C-p>
Previous

start/
Changelog

Next
<C-n>
→

start/
Plugins

 Menu

 Docs
