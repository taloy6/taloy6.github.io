---
title: 'Astro Blog Setup Notes'
date: '2026-12-22'
description: 'Directory plan, content collections, and style layering for this Astro blog.'
tags: ['astro', 'blog', 'setup']
---

These notes record the setup process and key decisions for the blog system.

## Goals

- pure static output that is easy to maintain over time;
- content managed in Markdown;
- clear style layering: tokens, components, and pages kept separate;
- reading experience close to Gwern.net.

## Directory Structure

- `src/components/`: shared UI components
- `src/content/`: essays, notes, diary collections
- `src/data/`: structured metadata
- `src/layouts/`: SiteLayout
- `src/pages/`: file-based routes
- `src/styles/`: tokens, global, components, pages

## Content Collections

Astro content collections manage three kinds of content:

- `essays`: divided by topic subdirectories;
- `notes`: divided by project subdirectories;
- `diary`: divided by year subdirectories.

## Style Layering

- `tokens.css`: fonts, widths, sizes, colors, dark theme;
- `styles/components/`: component styles;
- `styles/pages/`: page-specific styles;
- `global.css`: base rules only.

## TODO

- [ ] finish index pages for essays, notes, diary
- [ ] check TOC collapse and backlinks
- [ ] review dark mode
- [ ] check narrow mobile layouts

Background: [Why I Started This Blog](/blog/tech/why-i-started-this-blog/).
