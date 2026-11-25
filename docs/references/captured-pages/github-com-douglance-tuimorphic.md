# GitHub - douglance/tuimorphic · GitHub

- URL: https://github.com/douglance/tuimorphic
- Capture: docs/references/assets/github-com-douglance-tuimorphic.png
- Browser: agent-browser controlled Chrome, viewport 1440 × 1000
- Capture status: page text and screenshot captured

## Rendered page text

Skip to content

## Navigation Menu

Sign in

-

Products

-

Platform

- GitHubRepository hosting, code review, and collaboration

- CopilotAI coding agent for tasks, projects, and automated work

-

Build & Ship

- ActionsCI/CD and automation

- Code QualityQuality analysis, fixes, and enforcement

- CodespacesCloud development environments

-

Secure

- Code SecurityVulnerability detection and remediation

- Secret ProtectionSecret scanning and leak prevention

All Features

-

Developers

-

Learn

- Documentation

- Training

- Certifications

-

Build

- Build with Copilot

- Customize Copilot

- Integrations

-

Explore

- Trending repos

- GitHub Sponsors

- Developer articles

-

Changelog

- ChangelogYour source for the latest features, improvements, and fixes across GitHub products, all in one place.

-

Businesses

-

By Stage

- Enterprises

- Team

- Startups

- Nonprofits

-

By Industry

- Healthcare

- Financial services

- Manufacturing

- Government

- See all industries

-

Evaluate GitHub

- Why GitHub

- Customer Stories

- Business insights

- Trust Center

-

Add-ons

- GitHub Advanced SecurityEnterprise-grade code security

- Copilot for businessEnterprise-grade AI features

- Premium SupportEnterprise-grade 24/7 support

-

Resources

-

Learn & Connect

- Documentation

- Resource center

- Blog

- Events & webinars

- Community Forum

- Customer Stories

- Integrations

-

Support

- Customer support

- Training

- GitHub Status

-

Company

- About

- Partners

- Changelog

-

GitHub Universe

- GitHub UniverseThe event for developers, by developers — talks, workshops, and what’s next for GitHub.

- Pricing

Search/

Sign in

Sign up

Appearance settings

You signed in with another tab or window. Reload to refresh your session.
You signed out in another tab or window. Reload to refresh your session.
You switched accounts on another tab or window. Reload to refresh your session.

Dismiss alert

{{ message }}

- douglance

- tuimorphic

## Repository navigation

-

- Code

- Issues

- Pull requests

- Actions

- Projects

- Security and quality

- Insights

More items

tuimorphic

Public

- NotificationsYou must be signed in to change notification settings

- Fork2 (2)

- Star23 (23)You must be signed in to star a repository

## About

No description, website, or topics provided.

### Resources

Readme

Activity

### Stars

23 stars

### Watchers

1 watching

### Forks

2 forks

Report repository

main

1 Branch0 Tags

Go to file

Code

Open more actions menu

## Latest commit

douglance

Fix type errors for Cloudflare Pages deployment

Open commit detailsfailure

Jan 3, 2026

ac18dc4 · Jan 3, 2026

## History

26 Commits

Open commit details

26 Commits

## Folders and files

NameName

Last commit message

Last commit date

.github/workflows

.github/workflows

Restructure to monorepo with docs site

Dec 14, 2025

packages

packages

Fix type errors for Cloudflare Pages deployment

Jan 3, 2026

.gitignore

.gitignore

Add dist-demo and screenshots to gitignore

Dec 14, 2025

README.md

README.md

Add Fumadocs site, Card actions prop, and component updates

Jan 3, 2026

package.json

package.json

Add Fumadocs site, Card actions prop, and component updates

Jan 3, 2026

pnpm-lock.yaml

pnpm-lock.yaml

Add Fumadocs site, Card actions prop, and component updates

Jan 3, 2026

pnpm-workspace.yaml

pnpm-workspace.yaml

Restructure to monorepo with docs site

Dec 14, 2025

tsconfig.json

tsconfig.json

Restructure to monorepo with docs site

Dec 14, 2025

tuimorphic-screenshot.png

tuimorphic-screenshot.png

Add comprehensive README documentation

Dec 13, 2025

View all files

## Repository files navigation

-

- README

More items

# Tuimorphic

Terminal-aesthetic React components built on Base UI with styling inspired by SRCL/Sacred Computer.

Live Demo | GitHub | npm

## Features

- 54 accessible components built on Base UI primitives

- Light/dark themes with 7 color tints

- Terminal aesthetic with box-drawing characters and monospace typography

- TypeScript-first with full type definitions

- CSS Modules for scoped, customizable styling

- GNU Unifont monospace font included

- React Server Components compatible ('use client' directives)

- WAI-ARIA compliant with full keyboard navigation

## Installation

```
npm install tuimorphic
# or
pnpm add tuimorphic
# or
yarn add tuimorphic
```

### Peer Dependencies

```
npm install react react-dom
```

## Quick Start

```
import { Button, Card, Input, Badge } from 'tuimorphic';
import 'tuimorphic/styles.css';

export default function App() {
  return (
    <Card title="LOGIN">
      <Input label="USERNAME" placeholder="Enter username" />
      <Input label="PASSWORD" type="password" placeholder="Enter password" />
      <Button variant="primary">Submit</Button>
      <Badge variant="success">Online</Badge>
    </Card>
  );
}
```

See all components in action at tuimorphic.com.

## Theming

### Light/Dark Mode

Apply theme classes to the body element:

```
// Dark theme (default)
document.body.className = 'theme-dark';

// Light theme
document.body.className = 'theme-light';
```

### Color Tints

Add accent color tints alongside your theme:

```
// Dark theme with green accent
document.body.className = 'theme-dark tint-green';
```

Available tints: tint-green, tint-blue, tint-red, tint-yellow, tint-purple, tint-orange, tint-pink

### CSS Custom Properties

Override theme tokens in your CSS:

```
:root {
  --theme-background: #000000;
  --theme-text: #ffffff;
  --theme-border: #404040;
  --theme-accent: oklch(0.65 0.2 145);
  --font-family-mono: 'Unifont', monospace;
}
```

## Components

### Form Controls

Component
Description

Button
Primary action button with variants

Input
Text input with label support

TextArea
Multi-line text input

Checkbox
Checkbox with label

RadioGroup
Radio button group

Toggle
Toggle switch

Select
Dropdown select

ComboBox
Searchable combobox

DatePicker
Date selection input

Slider
Range slider

### Feedback

Component
Description

Alert
Alert messages with variants

Badge
Status badges

Progress
Progress indicator

Tooltip
Hover tooltips

BarLoader
Animated bar loader

BlockLoader
Block-style loader

### Overlays

Component
Description

Dialog
Modal dialog

Drawer
Slide-out drawer panel

Menu
Dropdown menu

Popover
Popover with positioning

### Layout

Component
Description

Card
Content card with title

CardDouble
Two-column card layout

Divider
Horizontal/vertical divider

Grid
CSS grid wrapper

Tabs
Tab navigation

Accordion
Expandable sections

Table
Data table

SidebarLayout
Sidebar page layout

### Data Display

Component
Description

CodeBlock
Syntax-highlighted code

TreeView
Hierarchical tree

Message / MessageList
Chat-style messages

Avatar
User avatar

### Navigation

Component
Description

Navigation
Navigation menu

BreadCrumbs
Breadcrumb trail

ActionBar
Action button bar

ActionButton
Icon action button

## Examples

### Dialog

```
import { Dialog, Button } from 'tuimorphic';

function Example() {
  return (
    <Dialog.Root>
      <Dialog.Trigger render={<Button>Open Dialog</Button>} />
      <Dialog.Portal>
        <Dialog.Backdrop />
        <Dialog.Popup>
          <Dialog.Title>Confirm Action</Dialog.Title>
          <Dialog.Description>
            Are you sure you want to proceed?
          </Dialog.Description>
          <Dialog.Close render={<Button>Close</Button>} />
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
```

### Tabs

```
import { Tabs } from 'tuimorphic';

function Example() {
  return (
    <Tabs defaultValue="tab1">
      <Tabs.List>
        <Tabs.Trigger value="tab1">Overview</Tabs.Trigger>
        <Tabs.Trigger value="tab2">Details</Tabs.Trigger>
        <Tabs.Trigger value="tab3">Settings</Tabs.Trigger>
      </Tabs.List>
      <Tabs.Content value="tab1">Overview content here</Tabs.Content>
      <Tabs.Content value="tab2">Details content here</Tabs.Content>
      <Tabs.Content value="tab3">Settings content here</Tabs.Content>
    </Tabs>
  );
}
```

### Accordion

```
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from 'tuimorphic';

function Example() {
  return (
    <Accordion defaultValue={['item1']}>
      <AccordionItem value="item1">
        <AccordionTrigger>Section One</AccordionTrigger>
        <AccordionContent>Content for section one</AccordionContent>
      </AccordionItem>
      <AccordionItem value="item2">
        <AccordionTrigger>Section Two</AccordionTrigger>
        <AccordionContent>Content for section two</AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
```

### Table

```
import { Table } from 'tuimorphic';

function Example() {
  return (
    <Table>
      <Table.Header>
        <Table.Row>
          <Table.Head>Name</Table.Head>
          <Table.Head>Status</Table.Head>
          <Table.Head>Role</Table.Head>
        </Table.Row>
      </Table.Header>
      <Table.Body>
        <Table.Row>
          <Table.Cell>Alice</Table.Cell>
          <Table.Cell>Active</Table.Cell>
          <Table.Cell>Admin</Table.Cell>
        </Table.Row>
        <Table.Row>
          <Table.Cell>Bob</Table.Cell>
          <Table.Cell>Inactive</Table.Cell>
          <Table.Cell>User</Table.Cell>
        </Table.Row>
      </Table.Body>
    </Table>
  );
}
```

## TypeScript

All components export their props interfaces:

```
import { Button, type ButtonProps } from 'tuimorphic';

const CustomButton: React.FC<ButtonProps> = (props) => {
  return <Button {...props} className="custom-styles" />;
};
```

## Contributing

```
# Clone the repo
git clone https://github.com/douglance/tuimorphic.git
cd tuimorphic

# Install dependencies
pnpm install

# Start dev server
pnpm dev

# Build library
pnpm build

# Type check
pnpm lint
```

## Browser Support

- Chrome (latest)

- Firefox (latest)

- Safari (latest)

- Edge (latest)

## Acknowledgments

- Base UI - Unstyled, accessible React components

- SRCL/Sacred Computer - Design inspiration

- GNU Unifont - Monospace font

## License

MIT

## About

No description, website, or topics provided.

### Resources

Readme

Activity

### Stars

23 stars

### Watchers

1 watching

### Forks

2 forks

Report repository

## Releases

No releases published

## Contributors1 (1)

- douglance

## Languages

- TypeScript58.9%

- CSS14.3%

- MDX14%

- JavaScript12%

- Other0.8%

## Footer

© 2026 GitHub, Inc.

### Footer navigation

-
Terms

-
Privacy

-
Security

-
Status

-
Community

-
Docs

-
Contact

-

Manage cookies

-

Do not share my personal information

You can’t perform that action at this time.
