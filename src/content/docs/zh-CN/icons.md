---
title: 图标
navLabel: 图标
description: 界面图标和展示图标分开用：前者单色、小尺寸，后者大尺寸、有动作，分立体、双色、线性三种样式。
order: 4
---

## 两类图标

先看图标在界面里做什么，再选图标库：

| | 界面图标 | 展示图标 |
| --- | --- | --- |
| 用在哪 | 按钮、输入框、菜单、表格操作、列表行、跟在文字旁的状态 | 卡片主图标、功能入口、应用图标、空状态、结果页 |
| 样子 | 单色，跟随文字颜色 | 立体、双色、线性三种，一个颜色推出整套深浅，悬停时有动作 |
| 尺寸 | `14–20px` | `24px` 以上 |
| 图标库 | Phosphor、Lucide、Remix Icon 选一个 | Kubai |
| 组件 | 直接用；需要底色时套 [`<ItemIcon />`](/zh-CN/docs/components/item-icon) | [`<FeatureIcon />`](/zh-CN/docs/components/feature-icon) |

四个库的图标都能在[图标页](/zh-CN/icons)搜索、预览和复制代码。

## 界面图标选哪个库

三个库风格接近，**一个项目只用一个**，混用会让线条粗细和圆角对不齐。

| | Phosphor | Lucide | Remix Icon |
| --- | --- | --- | --- |
| npm 包 | `@phosphor-icons/react` | `lucide-react` | `@remixicon/react` |
| 适合 | 新项目，默认选它 | 已经在用 shadcn 默认图标的项目 | 需要国内平台标志，或成对的线性 / 填充图标 |
| 平时 | `weight="regular"` | `strokeWidth={1.75}` | `RiXxxLine` |
| 选中 | `weight="fill"` | `strokeWidth={2.25}` | `RiXxxFill` |
| 许可证 | MIT | ISC | Remix Icon License |

Glaze 组件自己用的是 Phosphor。换成 Lucide 或 Remix 时，把组件源码里的图标一起替换掉。

Lucide 默认线宽是 `2`，比 Glaze 的文字粗，在根部统一调细：

```tsx
import { LucideProvider } from 'lucide-react'

<LucideProvider strokeWidth={1.75}>{children}</LucideProvider>
```

## 基本用法

```tsx
import { Plus, ShieldCheck } from '@phosphor-icons/react'
import WalletIcon from 'kubai-icons-react/icons/wallet'
import { Button } from '@/components/ui/button'
import { FeatureIcon } from '@/components/ui/feature-icon'
import { ItemIcon } from '@/components/ui/item-icon'

export function Example() {
  return (
    <div className="flex items-center gap-3">
      <FeatureIcon icon={WalletIcon} hue="peach" size="lg" />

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

## 展示图标

`FeatureIcon` 接收 Kubai 的图标组件，颜色、尺寸和动效都由它设置，明暗主题自动适配。每个图标单独导入：

```tsx
import BellIcon from 'kubai-icons-react/icons/bell'
import BellPlusIcon from 'kubai-icons-react/icons/bell-plus' // 带角标的版本
```

### 三种样式

Kubai 的图标有三种样式，导入路径决定用哪一种，传给 `FeatureIcon` 的写法一样：

| | 立体 | 双色 | 线性 |
| --- | --- | --- | --- |
| 导入路径 | `kubai-icons-react/icons/*` | `kubai-icons-react/duotone/icons/*` | `kubai-icons-react/line/icons/*` |
| 样子 | 有渐变和阴影 | 一深一浅两块平色 | 粗细一致的线条 |
| 用在哪 | 默认选它：卡片主图标、空状态、结果页 | 一屏里图标多：功能列表、设置分组 | 内容密、需要图标更轻的页面 |
| `variant` | `color`（默认）、`soft` | 无 | `outline`（默认）、`line-duo`、`fill`、`solid-tint` |
| `strokeWidth` | 无 | 无 | 默认 `2` |

```tsx
import WalletIcon from 'kubai-icons-react/icons/wallet'
import WalletDuotone from 'kubai-icons-react/duotone/icons/wallet'
import WalletLine from 'kubai-icons-react/line/icons/wallet'

<FeatureIcon icon={WalletIcon} hue="peach" />
<FeatureIcon icon={WalletDuotone} hue="peach" />
<FeatureIcon icon={WalletLine} hue="peach" variant="line-duo" strokeWidth={1.5} />
```

**一个页面只用一种样式。** 不是每个图标都有三种样式，在[图标页](/zh-CN/icons?set=kubai)点开图标就能看到它有哪几种。

### 动作

有底色时，鼠标移到底色上就会播放动作；没有底色时移到图标上播放。整张卡片悬停时播放，传受控的 `hover`：

```tsx
const [hover, setHover] = React.useState(false)

<Tile onPointerEnter={() => setHover(true)} onPointerLeave={() => setHover(false)}>
  <FeatureIcon icon={BellIcon} hue="lilac" hover={hover} />
</Tile>

<FeatureIcon icon={BellIcon} trigger="none" />   {/* 关闭动作 */}
```

系统开启「减少动态效果」时直接切到停留姿态。

### 其他来源

Kubai 里没有的图标，传单色图标元素或一两个字：

```tsx
<FeatureIcon icon={<CloudCheck weight="duotone" />} hue="aqua" />
<FeatureIcon icon={<RiWechatFill />} hue="mint" />
<FeatureIcon icon="林" hue="rose" />
```

## 注意

- 展示图标不放进按钮、菜单和表格，也不缩到 `24px` 以下。
- 一张卡片最多一个展示图标，其余位置用界面图标。
- 两个组件的颜色都跟随 `hue`，放进柔彩或深色 `<Tile>` 里会自动调整对比度。
- Remix Icon 的许可证不允许拿它的图标另做图标库或当作商标。
