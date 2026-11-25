# WebTUI

- URL: https://webtui.ironclad.sh/start/installation
- Capture: docs/references/assets/webtui-ironclad-sh-start-installation.png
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

# Installation

This guide covers how to install WebTUI with CSS, ESM, and CDN imports

For framework-specific guides, check out the Installation section

## Installation

Install the base WebTUI package with your preferred package manager

```
bun i @webtui/css
npm i @webtui/css
yarn add @webtui/css
pnpm install @webtui/css
```

## Using CSS

Define the order of layers in your global CSS file using the @layer at-rule [MDN Reference]

Ensure you define the layer order before importing the base stylesheet

```
@layer base, utils, components;

@import '@webtui/css/base.css';
```

Import the desired utilities, components, and themes after the base stylesheet

```
@layer base, utils, components;

@import '@webtui/css/base.css';

/* Utils */
@import '@webtui/css/utils/box.css';

/* Components */
@import '@webtui/css/components/button.css';
@import '@webtui/css/components/typography.css';
```

If you aren’t using a bundler, see Using a CDN instead

## Using ESM

Stylesheets can be imported via ESM if your bundler supports it

```
import '@webtui/css/components/button.css'

type Props = {
    /* ... */
}

export default function Button(props: Props) {
    return <button>{props.children}</button>
}
```

Ensure you have previously defined the order of layers in your global CSS file

## Using a CDN

If you aren’t using a bundler, you can import the CSS files from a CDN like JSDelivr

```
@layer base, utils, components;@import 'https://cdn.jsdelivr.net/npm/@webtui/css@0.1.10/dist/base.css';/* Utils */@import 'https://cdn.jsdelivr.net/npm/@webtui/css@0.1.10/dist/utils/box.css';/* Components */@import 'https://cdn.jsdelivr.net/npm/@webtui/css@0.1.10/dist/components/button.css';@import 'https://cdn.jsdelivr.net/npm/@webtui/css@0.1.10/dist/components/typography.css';
```

Browse all the available CSS files on the JSDelivr page

## Full Library Import

Individual css module imports are preferred in production to avoid importing unused CSS

For development, you can import the entire library

### CSS

Import the library using the direct package name after defining the order of layers

```
<style>
    @import '@webtui/css';
</style>
```

If you aren’t using a bundler, see CDN

### ESM

Import the library using the direct package name

```
import '@webtui/css'
```

### CDN

Import the /dist/full.css path instead of the base path

```
<style>
    @import 'https://cdn.jsdelivr.net/npm/@webtui/css@0.0.5/dist/full.css';
</style>
```

Optionally, you can use a <link> tag

```
<link
    rel="stylesheet"
    href="https://cdn.jsdelivr.net/npm/@webtui/css@0.0.5/dist/full.css" />
```

←
<C-p>
Previous

start/
TUIs vs GUIs

Next
<C-n>
→

start/
ASCII Boxes

 Menu

 Docs
