---
title: Introduction
navLabel: Introduction
description: A soft, clean React UI library built on Base UI, Tailwind CSS v4, and Recharts, installed via shadcn CLI with source copied into your project.
order: 1
---

## What's Inside

| Category | Count | Installed To | Contents |
| --- | --- | --- | --- |
| [Components](/en/docs/components) | 144 | `components/ui/` | Buttons, forms, overlays, tables, charts, AI chat, topology |
| [Cards](/en/cards) | 242 | `components/cards/` | Metrics, charts, workspace, finance, and smart-home cards for a 4-column grid |
| [Blocks](/en/blocks) | 90 | `components/blocks/` | Auth, analytics, collaboration, AI, ops, commerce, finance, social, media, and website sections |
| [Pages](/en/pages) | 62 | `components/pages/` | Ready-to-run full pages |
| [Icons](/en/icons) | 4 libraries | — | Phosphor, Lucide, or Remix Icon for UI icons, Kubai for feature icons |

## Conventions

- Cards have a hairline border slightly deeper than their background and no shadow. Only floating overlays carry shadows.
- Single-line controls are pill-shaped (`rounded-full`) at `40px` height.
- There is one accent color, periwinkle by default. Add `glaze-accent-<hue>` to `<html>` to switch it to your brand.
- Colors use token classes (`bg-glaze-*` / `text-glaze-*`) instead of hard-coded values, so [dark mode](/en/docs/foundations/dark-mode) works automatically.
- Built on Base UI: customize triggers with `render`, never Radix's `asChild`.
- Composition API matches shadcn: place `DrawerTrigger`, `DrawerContent`, and `DrawerHeader` inside `<Drawer>`, and customize styles via `className` on each part.
- Icons in buttons, menus, and lists come from `@phosphor-icons/react`; card hero icons and feature entries use [`<FeatureIcon />`](/en/docs/icons) with Kubai.
- Merge classes with `import { cn } from 'cn'`.

## Next Steps

[Installation](/en/docs/installation) · [Foundations](/en/docs/foundations/colors) · [Using Glaze with AI](/en/docs/ai-agent)
