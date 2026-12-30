---
title: Installation
navLabel: Installation
description: Install Glaze styles, components, cards, blocks, and pages into your project using the shadcn CLI.
order: 2
---

## 1. Configure `components.json`

Add `@glaze` under `registries`:

```json
{
  "$schema": "https://ui.shadcn.com/schema.json",
  "style": "glaze",
  "rsc": false,
  "tsx": true,
  "tailwind": {
    "css": "src/styles/glaze.css",
    "baseColor": "slate",
    "cssVariables": true
  },
  "iconLibrary": "phosphor",
  "aliases": {
    "components": "@/components",
    "utils": "@/lib",
    "ui": "@/components/ui",
    "lib": "@/lib",
    "hooks": "@/hooks"
  },
  "registries": {
    "@glaze": "https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/{name}.json"
  }
}
```

## 2. Install Base Styles

```bash
npx shadcn@latest add @glaze/style
```

Import the stylesheet in your app entry:

```tsx
import './styles/glaze.css'
```

Load the default Latin fonts in your HTML `<head>` (falls back to system fonts if omitted; Chinese always uses the system font and needs no download):

```html
<link
  rel="stylesheet"
  href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:ital,wght@0,400;0,500;0,600;1,400&family=Inter:wght@400..700&display=swap"
/>
```

To style Markdown, rich text, or AI responses, add [Typeset](/en/docs/typeset):

```bash
npx shadcn@latest add @glaze/typeset
```

## 3. Add Root Providers

```tsx
import { IconContext } from '@phosphor-icons/react'
import { TooltipProvider } from '@/components/ui/tooltip'
import { ToastProvider } from '@/components/ui/toast'

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <IconContext.Provider value={{ weight: 'regular' }}>
      <TooltipProvider delay={160}>
        <ToastProvider>{children}</ToastProvider>
      </TooltipProvider>
    </IconContext.Provider>
  )
}
```

### Dark Mode (Optional)

Both light and dark palettes are included in `glaze.css`. Install the theme switcher:

```bash
npx shadcn@latest add @glaze/theme-toggle
```

```tsx
import { THEME_INIT_SCRIPT } from '@/lib/theme'
import { ThemeToggle } from '@/components/ui/theme-toggle'

// Place inside <head> to prevent flash on first paint
<script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />

// Icon toggle, or Light / Dark / System segmented control
<ThemeToggle />
<ThemeToggle variant="segmented" showLabels />
```

## 4. Install Items on Demand

```bash
# Components
npx shadcn@latest add @glaze/button @glaze/dialog @glaze/calendar @glaze/data-table

# Cards
npx shadcn@latest add @glaze/status-card @glaze/metric-card @glaze/area-trend-card

# Blocks
npx shadcn@latest add @glaze/auth-login-block @glaze/data-management-block

# Pages
npx shadcn@latest add @glaze/page-mail-desk
```

## 5. Quick Example

```tsx
import { Grid } from '@/components/ui/grid'
import { StatusCard } from '@/components/cards/status-card'
import { MetricCard } from '@/components/cards/metric-card'
import { AreaTrendCard } from '@/components/cards/area-trend-card'

export function DashboardExample() {
  return (
    <div className="min-h-screen bg-glaze-canvas text-glaze-n900">
      <main className="mx-auto flex max-w-312 flex-col gap-8 px-6 py-10">
        <Grid>
          <StatusCard label="Core Cluster" statusText="Healthy" description="14/14 nodes online" tone="mint" />
          <MetricCard label="Daily Requests" value="1.28" unit="M" tone="sky" />
          <AreaTrendCard
            title="Live Throughput"
            summary="48.2 k/s"
            points={[32, 38, 41, 45, 48, 52]}
            axisLabels={['00:00', '06:00', '12:00']}
          />
        </Grid>
      </main>
    </div>
  )
}
```
