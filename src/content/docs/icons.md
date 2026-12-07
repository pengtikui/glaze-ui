---
title: 图标
navLabel: 图标
description: 小图标用 Phosphor，大图标用 Kubai。
order: 4
---

## 用哪个

| 图标库 | 尺寸 | 用在哪 | 引入 |
| --- | --- | --- | --- |
| **Phosphor Icons**（MIT） | `14–20px` | 按钮、输入框、菜单、表格操作、工具栏 | `@phosphor-icons/react` |
| **Kubai Icons**（MIT）+ **`<GlazeIcon />`** | `24–48px` | 卡片、功能入口、空状态 | `kubai-icons-react/duotone` + `@glaze/glaze-icon` |

全部 5,345 个 Kubai 图标可以在[图标页](/icons)搜索和预览。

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
      {/* 大图标：Kubai + GlazeIcon */}
      <GlazeIcon icon={Wallet} hue="peach" surface="soft" size="lg" />
      <GlazeIcon icon={Clock} hue="sky" surface="tinted" size="lg" />
      <GlazeIcon icon={ChartPie} hue="aqua" surface="none" size="lg" trigger="none" />

      {/* 小图标：Phosphor */}
      <Button leadingIcon={<Plus size={16} weight="bold" />}>新建</Button>
    </div>
  )
}
```

## 注意

- `GlazeIcon` 的颜色跟随 `hue`，放进柔彩或深色 `<Tile>` 里会自动调整对比度。
- 图标逐个具名导入（`kubai-icons-react/duotone`、`kubai-icons-react`、`kubai-icons-react/line`），不要整包引入。
- 完整属性见 [GlazeIcon](/docs/components/glaze-icon)。
