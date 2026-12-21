---
title: Motion
navLabel: Motion
description: Three duration tiers, two easing curves, press-scale boundaries, overlays, and reduced motion.
section: foundations
order: 7
interactiveWidget: foundations-motion
---

## Basic Principles

- Use CSS `transform` and `opacity` transitions for standard controls—no JS animation loops for basic interactions.
- Reserve `motion/react` for multi-element layout transitions (list reorder, viewport resize) and exit orchestration.
- Exits are slightly faster than entrances so closing feels crisp.

## Durations & Easing

Motion is divided into 3 duration tiers and 2 easing curves based on travel distance and surface size:

| Tier | Duration | Curve | CSS Variables | Components |
| --- | --- | --- | --- | --- |
| Fast | `150ms` in / `120ms` out | `cubic-bezier(0.2, 0, 0, 1)` | `--glaze-dur-fast` / `--glaze-dur-exit` / `--glaze-ease-crisp` | Menu, Popover, Tooltip, Select, Combobox, list highlight, button press |
| Base | `200ms` in / `150ms` modal out | `cubic-bezier(0.22, 1, 0.36, 1)` | `--glaze-dur-base` / `--glaze-dur-modal-exit` / `--glaze-ease-standard` | Tabs, SegmentedControl, Switch, Accordion, Collapsible, Dialog, AlertDialog |
| Slow | Drawer `300ms / 220ms` · Toast `360ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `--glaze-dur-drawer-in` / `--glaze-dur-drawer-out` / `--glaze-dur-toast` | Drawer slide, Toast stack expand and dismiss |

Import matching constants in JS from `@/lib/motion`:

```tsx
import {
  DURATION,
  EASE_CRISP,
  EASE_STANDARD,
  MOTION_SPRING,
  MOTION_EASE,
} from '@/lib/motion'
```

## Press-Scale Boundaries

Press scale is fixed at `scale(0.97)` (`PRESS_SCALE` / `PRESS_CLASS`) and applies **only to standalone compact actions**:

- **Apply to**: `Button`, `Toggle`, `Checkbox`, `Radio`, `ToolbarButton`, steppers, close buttons.
- **Do not apply to**: `Input`, `Select`, `Tabs`, `SegmentedControl`, `Switch`, `Tile`, or any overlay trigger (Menu, Popover, Tooltip, PreviewCard triggers).

Overlay triggers do not scale so their positioning anchor stays stable. Built-in triggers wrap children in `PopupTriggerScope` to disable press scaling automatically.

## Overlays & Backdrops

- All floating popups (Menu, Select, Popover, Tooltip, Combobox, etc.) share `.glaze-popup` (`POPUP_TRANSITION_CLASS`): `150ms` enter, `120ms` exit. Moving between adjacent triggers sets `data-instant` to remove delay.
- Dialog and Drawer backdrops fade with `bg-glaze-scrim` only—**never add `backdrop-blur`**.

## Reduced Motion

When `prefers-reduced-motion: reduce` is enabled, motion scales back across all layers:

- **CSS transitions & keyframes**: `glaze.css` disables skeleton sweeps, status ripples, and popup travel under the media query.
- **React motion**: Read the system setting with `useReducedMotionPreference()` from `@/lib/motion`. It returns `null` during SSR and hydration so automatic animations wait until hydration completes.
- **Charts**: Recharts charts pass through `useChartAnimate(animate)` from `@/components/ui/chart` to turn off SVG draw animations automatically.
- **Glaze icons**: Hover motion jumps straight to the resting frame without intermediate playback (see [Icons](/en/docs/icons)).

```tsx
import { useReducedMotionPreference } from '@/lib/motion'

const reduced = useReducedMotionPreference()
const shouldAnimate = reduced === false
```
