# WebTUI

- URL: https://webtui.ironclad.sh/start/tuis-vs-guis
- Capture: docs/references/assets/webtui-ironclad-sh-start-tuis-vs-guis.png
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

# TUIs vs GUIs

Terminal UIs (TUIs) use ASCII/Unicode characters to represent UI elements

Graphical UIs (GUIs) instead use graphical elements like windows, buttons, inputs, etc

To build Terminal-like UIs, you will need to

- Use a Monospace Font

- Start thinking in Character Cells for spacing, sizing, and positioning

## Monospace Fonts

In most traditional fonts, some characters (like i) are narrower than others (like w)

All characters in Monospace Fonts occupy the same width

This makes it easier to align characters

It also makes it easier to create ASCII art

```
         _nnnn_
        dGGGGMMb
       @p~qp~~qMb
       M|@||@) M|
       @,----.JM|
      JS^\__/  qKL
     dZP        qKRb
    dZP          qKKb
   fZP            SMMb
   HZM            MMMM
   FqM            MMMM
 __| ".        |\dS"qML
 |    `.       | `' \Zq
_)      \.___.,|     .'
\____   )MMMMMP|   .'
     `-'       `--' hjm
```

## Character Cells

Stop thinking in standard CSS units like px, em, rem, %

Start thinking in Character Cells for spacing, sizing, and positioning

CSS comes with two units that represent the width and height of a single character cell:

- ch is equal to the character width of the 0 glyph in the current font [MDN Reference]

- lh is equal to the line height of the element on which it is used [MDN Reference]

Remember that when using a Monospace font, every character has the same width, so ch applies for all characters

If I were to create a box that is 10 characters wide and 5 lines tall, I would use the following CSS:

```
.box {
    width: 10ch;
    height: 5lh;
}
```

Now that you understand the differences between building TUIs and GUIs, let’s dive in

←
<C-p>
Previous

start/
Introduction

Next
<C-n>
→

start/
Installation

 Menu

 Docs
