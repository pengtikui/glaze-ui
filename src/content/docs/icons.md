---
title: 图标
navLabel: 图标
description: 小图标用 Phosphor，大图标用 Kubai 双色。
order: 4
---

## 用哪个

按图标在界面里的作用分：

| | 小图标 | 大图标 |
| --- | --- | --- |
| 用在哪 | 按钮、输入框、菜单、表格操作、列表行、跟在文字旁的状态 | 卡片主图标、功能入口、应用图标、空状态、结果页 |
| 图标尺寸 | `14–20px` | `24px` 以上 |
| 图标库 | **Phosphor Icons**（MIT）`@phosphor-icons/react` | **Kubai Icons** 双色（MIT）`kubai-icons-react/duotone` |
| 组件 | 直接用；需要底色时套 [`<ItemIcon />`](/docs/components/item-icon) | [`<FeatureIcon />`](/docs/components/feature-icon) |

全部 802 个 Kubai 双色图标可以在[图标页](/icons)搜索和预览。

## 安装

```bash
npx shadcn@latest add @glaze/feature-icon @glaze/item-icon
```

## 基本用法

```tsx
import { Plus, ShieldCheck } from '@phosphor-icons/react'
import { Wallet } from 'kubai-icons-react/duotone'
import { Button } from '@/components/ui/button'
import { FeatureIcon } from '@/components/ui/feature-icon'
import { ItemIcon } from '@/components/ui/item-icon'

export function Example() {
  return (
    <div className="flex items-center gap-3">
      <FeatureIcon icon={Wallet} hue="peach" size="lg" />

      <ItemIcon hue="mint" size="sm">
        <ShieldCheck size={16} weight="duotone" />
      </ItemIcon>

      <Button>
        <Plus size={16} weight="bold" />
        新建
      </Button>
    </div>
  )
}
```

## Kubai 里没有的图标

给 `FeatureIcon` 传 Phosphor 图标元素（`weight="duotone"`）或一两个字，底色、颜色和尺寸照常处理：

```tsx
<FeatureIcon icon={<CloudCheck weight="duotone" />} hue="aqua" />
<FeatureIcon icon="林" hue="rose" />
```

## 注意

- 两个组件的颜色都跟随 `hue`，放进柔彩或深色 `<Tile>` 里会自动调整对比度。
- Kubai 只用 `kubai-icons-react/duotone`，逐个具名导入。
- 完整属性见 [FeatureIcon](/docs/components/feature-icon) 和 [ItemIcon](/docs/components/item-icon)。
