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

要渲染 Markdown、富文本或 AI 回答，再装 [Typeset](/docs/typeset)：

```bash
npx shadcn@latest add @glaze/typeset
```

### 字体（可选）

西文与数字使用 [Allo](https://allo.joshpuckett.me/)：

```bash
npm install allo-font
```

| 场景 | 引入方式 | 体积 |
| --- | --- | --- |
| 默认柔和风格（`ROND 50`） | `import 'allo-font/friendly'` | 385 KB |
| 自定义圆角（`ROND 0–100`）或标题正文分离 | `import 'allo-font'` | 953 KB |

固定为某个非 `50` 的圆角值且需要压缩体积时，可用 `fonttools varLib.instancer` 固化 `ROND` 后自托管（约 385 KB）。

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
