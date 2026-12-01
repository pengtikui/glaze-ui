---
title: 图标系统
navLabel: 图标系统
description: Phosphor 功能图标与 Kubai 双色面性图标的使用分工与快速上手。
order: 4
---

## 场景分工

| 图标库 | 适用尺寸 | 使用场景 | 引入方式 |
| --- | --- | --- | --- |
| **Phosphor Icons**（MIT） | `14–20px` | 按钮、输入框、菜单、表格操作、工具栏 | `@phosphor-icons/react` |
| **Kubai Icons**（MIT）+ **`<GlazeIcon />`** | `24–48px` | 卡片徽标、功能入口、空状态、导航展示、微交互图标 | `kubai-icons-react/duotone` + `@glaze/glaze-icon` |

> 需要检索或预览全部 **5,345** 个 Kubai 图标（含 `duotone` 802 / `layered` 3,105 / `line` 1,438），请访问独立 [图标库页面](/icons)。

## 安装

```bash
npx shadcn@latest add @glaze/glaze-icon
```

## 基本用法

```tsx
import { Plus } from '@phosphor-icons/react'
import { Wallet, Clock, ChartPie } from 'kubai-icons-react/duotone'
import { Button } from '@/components/ui/button'
import { GlazeIcon } from '@/components/ui/glaze-icon'

export function Example() {
  return (
    <div className="flex items-center gap-3">
      {/* 展示徽标：Kubai Duotone + GlazeIcon */}
      <GlazeIcon icon={Wallet} hue="peach" surface="soft" size="lg" />
      <GlazeIcon icon={Clock} hue="sky" surface="tinted" size="lg" />
      <GlazeIcon icon={ChartPie} hue="aqua" surface="none" size="lg" trigger="none" />

      {/* 紧凑控件：Phosphor */}
      <Button leadingIcon={<Plus size={16} weight="bold" />}>新建</Button>
    </div>
  )
}
```

## 约束要点

- **色板自动映射**：`GlazeIcon` 将浅体层 `--kd-b` 绑定为 `HUE_PALETTES[hue][300]`、焦点层绑定为 `500`，置于深色或柔彩 `<Tile>` 内时自动通过 `TileContext` 适配对比度。
- **按需导入**：始终从 `kubai-icons-react/duotone`（或 `kubai-icons-react`、`kubai-icons-react/line`）具名导入单个图标，保持 Tree-shaking。
- **完整资源**：[浏览全部 Kubai 图标 (/icons)](/icons) · [GlazeIcon 组件 API](/docs/components/glaze-icon)
