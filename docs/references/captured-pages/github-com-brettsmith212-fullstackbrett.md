# GitHub - brettsmith212/fullstackbrett · GitHub

- URL: https://github.com/brettsmith212/fullstackbrett
- Capture: docs/references/assets/github-com-brettsmith212-fullstackbrett.png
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

- brettsmith212

- fullstackbrett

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

fullstackbrett

Public

- NotificationsYou must be signed in to change notification settings

- Fork0 (0)

- Star4 (4)You must be signed in to star a repository

## About

No description, website, or topics provided.

### Resources

Readme

Activity

### Stars

4 stars

### Watchers

0 watching

### Forks

0 forks

Report repository

main

1 Branch0 Tags

Go to file

Code

Open more actions menu

## Latest commit

brettsmith212

stable

Nov 27, 2025

a520e7c · Nov 27, 2025

## History

61 Commits

Open commit details

61 Commits

## Folders and files

NameName

Last commit message

Last commit date

.github/workflows

.github/workflows

update github actions

Nov 27, 2025

archetypes

archetypes

step 2

Jul 18, 2025

assets/css

assets/css

copy button much better

Jul 20, 2025

content

content

remotion til

Jul 23, 2025

layouts

layouts

stable

Nov 27, 2025

static

static

favicon

Jul 20, 2025

.gitignore

.gitignore

step 1

Jul 17, 2025

.hugo_build.lock

.hugo_build.lock

step 1

Jul 17, 2025

AGENT.md

AGENT.md

flow-state post

Jul 23, 2025

Dockerfile

Dockerfile

uv tips

Jul 22, 2025

README.md

README.md

flow-state post

Jul 23, 2025

compose.yaml

compose.yaml

center content on large monitors

Jul 19, 2025

config.toml

config.toml

copy button patch

Jul 20, 2025

markdown-examples.md

markdown-examples.md

blog content | small formatting fix

Jul 18, 2025

View all files

## Repository files navigation

-

- README

More items

# FullStackBrett

A terminal-style blog built with Hugo, Webtui CSS, and Catppuccin theme.

## Quick Start

### Start the development server

```
hugo server
```

Visit http://localhost:1313 to view your blog.

### Create new content

Blog post (organized by date):

```
hugo new blog/2025/07/my-post-title/index.md
```

TIL entry:

```
hugo new til/2025/07/what-i-learned.md
```

### Content workflow

- Create new content using commands above

- Edit the markdown file in content/blog/ or content/til/

- Set draft: false when ready to publish

- Or use hugo server --buildDrafts to preview drafts

### Build for production

```
hugo --minify
```

Output will be in the public/ directory.

## Development Workflow

### 1. Initial Setup

```
# Clone the repository
git clone <repository-url>
cd terminal-blog

# Verify Hugo installation
hugo version
```

### 2. Start Development Server

```
# Start server with live reload
hugo server --bind 0.0.0.0 --port 1313

# Include draft content during development
hugo server --buildDrafts
```

### 3. Content Creation Process

```
# Create new blog post (organized by date folders)
hugo new blog/2025/07/post-name/index.md

# Create new TIL entry
hugo new til/2025/07/til-name.md
```

### 4. Content Development Cycle

- Write - Edit your markdown files in content/blog/ or content/til/

- Preview - Check changes at http://localhost:1313 (auto-refreshes)

- Publish - Set draft: false in frontmatter when ready

- Build - Run hugo --cleanDestinationDir if content doesn't appear

### 5. Testing Your Changes

```
# Clean rebuild (fixes missing content issues)
hugo --cleanDestinationDir

# Build without starting server
hugo

# Build with minification for production
hugo --minify
```

### 6. Production Deployment

```
# Final build
hugo --cleanDestinationDir --minify

# Deploy contents of public/ directory
```

### 7. Key Commands Reference

- hugo server - Start development server

- hugo new blog/YYYY/MM/post-name/index.md - Create new blog post

- hugo new til/YYYY/MM/til-name.md - Create new TIL entry

- hugo --cleanDestinationDir - Clean rebuild

- hugo --buildDrafts - Include draft content

- hugo --minify - Minified production build

## Working with Images

### Adding Images to Blog Posts

For blog posts using the index.md structure, place images in the same folder:

```
content/blog/2025/07/my-post/
├── index.md
└── my-image.jpg

```

In your markdown, use absolute paths:

```
<img src="/blog/2025/07/my-post/my-image.jpg" alt="Description" style="width: 300px; height: auto;">
```

Why absolute paths? This ensures images display correctly in:

- Individual post pages

- Homepage preview cards

- Blog listing pages

## Content Shortcodes

### Color Text

Add colored text using Catppuccin theme colors:

```
{{< color "yellow" >}}highlighted text{{< /color >}}
{{< color "red" >}}important warning{{< /color >}}
{{< color "green" >}}success message{{< /color >}}
{{< color "blue" >}}informational text{{< /color >}}
```

Available colors:

- rosewater, flamingo, pink, mauve

- red, maroon, peach, yellow

- green, teal, sky, sapphire

- blue, lavender

## Features

- Terminal-style UI with ASCII box borders

- Unified homepage feed combining blog posts and TIL entries

- Automatic code block and image styling

- Responsive design with Catppuccin color scheme

- Color text shortcodes for highlighting content

## About

No description, website, or topics provided.

### Resources

Readme

Activity

### Stars

4 stars

### Watchers

0 watching

### Forks

0 forks

Report repository

## Releases

No releases published

## Contributors1 (1)

- brettsmith212Brett Smith

## Languages

- HTML75.4%

- CSS18%

- JavaScript3.4%

- Dockerfile3.2%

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
