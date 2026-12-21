---
title: 图标
navLabel: 图标
description: 小图标用 Phosphor，大图标用 Glaze 釉面图标。
order: 4
---

## 用哪个

按图标在界面里的作用分：

| | 小图标 | 大图标 |
| --- | --- | --- |
| 用在哪 | 按钮、输入框、菜单、表格操作、列表行、跟在文字旁的状态 | 卡片主图标、功能入口、应用图标、空状态、结果页 |
| 图标尺寸 | `14–20px` | `24px` 以上 |
| 图标库 | **Phosphor Icons**（MIT）`@phosphor-icons/react` | **Glaze Icons** 釉面图标 `@/components/icons/<名字>` |
| 组件 | 直接用；需要底色时套 [`<ItemIcon />`](/zh-CN/docs/components/item-icon) | [`<FeatureIcon />`](/zh-CN/docs/components/feature-icon) |

全部 1430 个釉面图标可以在[图标页](/zh-CN/icons)搜索、预览和复制代码。

## 安装

每个釉面图标是一个单独的条目，用到哪个装哪个：

```bash
npx shadcn@latest add @glaze/feature-icon @glaze/item-icon @glaze/icon-wallet
```

## 基本用法

```tsx
import { Plus, ShieldCheck } from '@phosphor-icons/react'
import { WalletIcon } from '@/components/icons/wallet'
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

## 单独使用

不需要底托时直接渲染图标组件：

```tsx
<WalletIcon hue="lemon" size={32} />
<WalletIcon hue="lemon" size={16} />          {/* 16 及以下自动平涂 */}
<WalletIcon variant="mono" className="text-glaze-on-accent" />
```

| 属性 | 说明 |
| --- | --- |
| `hue` | 9 种颜色之一，默认用图标所属分类的颜色 |
| `size` | 边长，默认 `24` |
| `variant` | `glaze` 釉面（默认）、`flat` 平涂、`mono` 单色（主体取文字颜色，用在实色底上） |
| `title` | 无障碍标题；不传时 `aria-hidden` |
| `trigger` | 悬停动效的触发方式：`hover` 悬停图标（默认）、`parent` 悬停外面一层元素、`none` 不播放 |
| `hover` | 受控的动效状态，传了以后只跟随这个值 |

## 动效

每个釉面图标都有一个悬停动作，做的是图标代表的那件事：铃铛摇、垃圾桶掀盖、箭头落进托盘、齿轮转一格、信封里抽出一张信纸。鼠标移上去或键盘聚焦时播放，移开时退回；触屏上点一下播放一遍。系统开启「减少动态效果」时直接切到停留姿态，复制出去的静态 SVG 不带动效。

`FeatureIcon` 有底托时悬停整个底托就会播放，没有底托时悬停图标本身。整张卡片悬停时播放，用受控的 `hover`：

```tsx
const [hover, setHover] = React.useState(false)

<Tile onPointerEnter={() => setHover(true)} onPointerLeave={() => setHover(false)}>
  <FeatureIcon icon={BellIcon} hue="lilac" hover={hover} />
</Tile>

<BellIcon trigger="none" />   {/* 关闭动效 */}
```

## 画法

每个图标在 24 网格上由主体、后片、细节、纸面四种色调拼成，加一道自上而下的釉面过渡和一小段釉光；颜色取 `glaze.css` 的 6 级深浅，暗色下自动对调。

| 色调 | 浅色 | 深色 |
| --- | --- | --- |
| 主体 | `-300` 向 `-500` 靠 18% | `-500` |
| 后片 | `-500` | `-300` |
| 细节 | `-700` | `-50` |
| 纸面 | 白 | `-900` |

新增图标按仓库里的 `glaze-icons/SPEC.md` 画，动效写在 `glaze-icons/motions/`，`glaze-icons/check.mjs` 自检。

## 图标库里没有的图标

给 `FeatureIcon` 传 Phosphor 图标元素（`weight="duotone"`）或一两个字，底色、颜色和尺寸照常处理：

```tsx
<FeatureIcon icon={<CloudCheck weight="duotone" />} hue="aqua" />
<FeatureIcon icon="林" hue="rose" />
```

## 注意

- 两个组件的颜色都跟随 `hue`，放进柔彩或深色 `<Tile>` 里会自动调整对比度。
- 釉面图标逐个从 `@/components/icons/<名字>` 导入，组件名是 `XxxIcon`。
- 完整属性见 [FeatureIcon](/zh-CN/docs/components/feature-icon) 和 [ItemIcon](/zh-CN/docs/components/item-icon)。

## 致谢

Glaze Icons 的画法、生产工具、图标分类和悬停动效的播放方式参考了 [Kubai Icons](https://github.com/kubai087/kubai-icons)（MIT License，© 2026 Kubai087 and the Kubai Icons contributors）。图形按 Glaze 的规范重新绘制，扩充图标清单时对照了 [Lucide](https://lucide.dev)（ISC）、[Tabler Icons](https://tabler.io/icons)（MIT）和 [Phosphor Icons](https://phosphoricons.com)（MIT）的图标名称与分类，图形没有使用它们的路径数据。许可证原文见仓库 `glaze-icons/NOTICE.md`。
