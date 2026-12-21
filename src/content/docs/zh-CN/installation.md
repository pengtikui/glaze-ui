---
title: 安装
navLabel: 安装
description: 用 shadcn CLI 把样式、组件、卡片、区块和页面装进项目。
order: 2
---

## 1. 配置 `components.json`

在 `registries` 里加上 `@glaze`：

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

## 2. 安装基础样式

```bash
npx shadcn@latest add @glaze/style
```

在应用入口引入样式：

```tsx
import './styles/glaze.css'
```

在 HTML `<head>` 里引入默认字体（未引入时自动回退至系统字体）：

```html
<link
  rel="stylesheet"
  href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:ital,wght@0,400;0,500;0,600;1,400&family=IBM+Plex+Sans:wght@400;500;600;700&family=Noto+Sans+SC:wght@400;500;600;700&display=swap"
/>
```

要渲染 Markdown、富文本或 AI 回答，再装 [Typeset](/zh-CN/docs/typeset)：

```bash
npx shadcn@latest add @glaze/typeset
```

## 3. 加上 Provider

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

### 暗色模式（可选）

样式里已经带了明暗两套颜色，再装一个切换按钮：

```bash
npx shadcn@latest add @glaze/theme-toggle
```

```tsx
import { THEME_INIT_SCRIPT } from '@/lib/theme'
import { ThemeToggle } from '@/components/ui/theme-toggle'

// 放在 <head> 里，避免首屏闪烁
<script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />

// 切换按钮，或 浅色 / 深色 / 跟随系统 三选一
<ThemeToggle />
<ThemeToggle variant="segmented" showLabels />
```

## 4. 按需安装

```bash
# 组件
npx shadcn@latest add @glaze/button @glaze/dialog @glaze/calendar @glaze/data-table

# 卡片
npx shadcn@latest add @glaze/status-card @glaze/metric-card @glaze/area-trend-card

# 区块
npx shadcn@latest add @glaze/auth-login-block @glaze/data-management-block

# 页面
npx shadcn@latest add @glaze/page-mail-desk
```

## 5. 示例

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
          <StatusCard label="核心集群" statusText="运行正常" description="14/14 节点在线" tone="mint" />
          <MetricCard label="今日请求" value="1.28" unit="M" tone="sky" />
          <AreaTrendCard
            title="实时吞吐"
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
