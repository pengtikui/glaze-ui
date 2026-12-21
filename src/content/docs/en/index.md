---
title: Introduction
navLabel: Introduction
description: A soft, clean React UI library built on Base UI, Tailwind CSS v4, and Recharts, installed via shadcn CLI with source copied into your project.
order: 1
---

## What's Inside

| | Count | Installed To | Contents |
| --- | --- | --- | --- |
| [Components](/en/docs/components) | 115 | `components/ui/` | Buttons, forms, overlays, tables, charts, AI chat, topology |
| [Cards](/en/cards) | 171 | `components/cards/` | Metrics, charts, workspace, finance, and smart-home cards for a 4-column grid |
| [Blocks](/en/blocks) | 49 | `components/blocks/` | Auth, analytics, collaboration, AI, ops, commerce, finance, and social sections |
| [Pages](/en/pages) | 19 | `components/pages/` | Ready-to-run full pages |
| [Icons](/en/icons) | 1430 | — | Glaze tinted icons designed for `<FeatureIcon />` |

## Conventions

- Cards bring their own surface: white cards get a hairline edge and a soft shadow, tinted and deep cards a top highlight. Don't add borders.
- Single-line controls are `40px` tall; fields and tab rails use a `10px` radius. Only buttons, tags, switches and avatars are pill-shaped.
- There is one accent color, periwinkle by default. Add `glaze-accent-<hue>` to `<html>` to switch it to your brand.
- Colors use token classes (`bg-glaze-*` / `text-glaze-*`) instead of hard-coded values, so [dark mode](/en/docs/foundations#dark-mode) works automatically.
- Built on Base UI: customize triggers with `render`, never Radix's `asChild`.
- Composition API matches shadcn: place `DrawerTrigger`, `DrawerContent`, and `DrawerHeader` inside `<Drawer>`, and customize styles via `className` on each part.
- Small UI icons use `@phosphor-icons/react`; card hero icons and feature entries use [`<FeatureIcon />`](/en/docs/icons).
- Merge classes with `import { cn } from 'cn'`.

## Next Steps

[Installation](/en/docs/installation) · [Foundations](/en/docs/foundations) · [Using Glaze with AI](/en/docs/ai-agent)
