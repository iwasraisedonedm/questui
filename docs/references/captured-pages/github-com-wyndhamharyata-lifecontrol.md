# GitHub - wyndhamharyata/lifecontrol · GitHub

- URL: https://github.com/wyndhamharyata/lifecontrol
- Capture: docs/references/assets/github-com-wyndhamharyata-lifecontrol.png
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

- wyndhamharyata

- lifecontrol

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

lifecontrol

Public

- NotificationsYou must be signed in to change notification settings

- Fork0 (0)

- Star5 (5)You must be signed in to star a repository

## About

No description, website, or topics provided.

### Resources

Readme

Activity

### Stars

5 stars

### Watchers

0 watching

### Forks

0 forks

Report repository

main

3 Branches0 Tags

Go to file

Code

Open more actions menu

## Latest commit

mwyndhamhp

not successfully deploy workflow

Jul 29, 2025

607a818 · Jul 29, 2025

## History

46 Commits

Open commit details

46 Commits

## Folders and files

NameName

Last commit message

Last commit date

auth

auth

add auth and scope calendar events to user

Jul 21, 2025

client

client

not successfully deploy workflow

Jul 29, 2025

server/src

server/src

not successfully deploy workflow

Jul 29, 2025

.DS_Store

.DS_Store

I stopped procastinating

Jul 16, 2025

.gitignore

.gitignore

add durable object data source, some queries, add tanstack router and…

Jul 13, 2025

.prettierrc

.prettierrc

add durable object data source, some queries, add tanstack router and…

Jul 13, 2025

README.md

README.md

add readme

Jul 21, 2025

bun.lock

bun.lock

add initial implementation of google calendar fetch and sync

Jul 27, 2025

package.json

package.json

add initial implementation of google calendar fetch and sync

Jul 27, 2025

sst-env.d.ts

sst-env.d.ts

move secret to secretstore

Jul 22, 2025

sst.config.ts

sst.config.ts

not successfully deploy workflow

Jul 29, 2025

tsconfig.json

tsconfig.json

refactor code structure

Jul 27, 2025

View all files

## Repository files navigation

-

- README

More items

# LifeControl

LifeControl is a full-stack application designed to help you manage your life.

## Architecture

The project is a monorepo with two main components:

- client/: A React frontend built with Vite, using TanStack Router for navigation and Zustand for state management.

- server/: A serverless backend powered by Hono, running on Cloudflare Workers. It uses Kysely for database queries and Valibot for schema validation.

## Technologies Used

### Frontend

- React: A JavaScript library for building user interfaces.

- Vite: A fast build tool for modern web development.

- TanStack Router: A powerful and type-safe routing library for React.

- Zustand: A small, fast, and scalable state management solution.

- Stitches: A CSS-in-JS library for styling components.

### Backend

- Hono: A small, simple, and ultrafast web framework for the edge.

- Cloudflare Workers: A serverless platform for running backend code.

- Kysely: A type-safe SQL query builder for TypeScript.

- Valibot: A lightweight and modular validation library.

- SST: A framework for building and deploying serverless applications on Cloudflare and AWS.

## Getting Started

### Prerequisites

- Bun

- Node.js

- Cloudflare Account

### Installation

-

Clone the repository:

```
git clone https://github.com/muhwyndhamhp/lifecontrol.git
cd lifecontrol
```

-

Install dependencies for both the client and server:

```
bun install
cd client && bun install && cd ..
```

### Development

-

Start the frontend development server:

```
cd client
bun run dev
``

```

-

Start the backend server:

The backend is deployed using SST to Cloudflare. You'll need to configure your Cloudflare credentials. Follow the SST documentation to set up your environment.

### Deployment

To deploy the application to production, run the following command from the root directory:

```
bun run deploy
```

This command will build the client, and then deploy both the client and server using SST.

## About

No description, website, or topics provided.

### Resources

Readme

Activity

### Stars

5 stars

### Watchers

0 watching

### Forks

0 forks

Report repository

## Releases

No releases published

## Contributors

No contributors

## Languages

- TypeScript98.1%

- Other1.9%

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
