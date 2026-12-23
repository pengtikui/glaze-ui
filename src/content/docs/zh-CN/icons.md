---
title: 图标
navLabel: 图标
description: 全部使用 Phosphor，小图标直接用，大图标放进 FeatureIcon。
order: 4
---

## 用哪个

按图标在界面里的作用分：

| | 小图标 | 大图标 |
| --- | --- | --- |
| 用在哪 | 按钮、输入框、菜单、表格操作、列表行、跟在文字旁的状态 | 卡片主图标、功能入口、应用图标、空状态、结果页 |
| 图标尺寸 | `14–20px` | `24px` 以上 |
| 组件 | 直接用；需要底色时套 [`<ItemIcon />`](/zh-CN/docs/components/item-icon) | [`<FeatureIcon />`](/zh-CN/docs/components/feature-icon) |

## 基本用法

```tsx
import { Plus, ShieldCheck, Wallet } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { FeatureIcon } from '@/components/ui/feature-icon'
import { ItemIcon } from '@/components/ui/item-icon'

export function Example() {
  return (
    <div className="flex items-center gap-3">
      <FeatureIcon icon={<Wallet weight="duotone" />} hue="peach" size="lg" />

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

## 注意

- 两个组件的颜色都跟随 `hue`，放进柔彩或深色 `<Tile>` 里会自动调整对比度。
- `FeatureIcon` 也接受一两个字：`<FeatureIcon icon="林" hue="rose" />`。
- 完整属性见 [FeatureIcon](/zh-CN/docs/components/feature-icon) 和 [ItemIcon](/zh-CN/docs/components/item-icon)。
