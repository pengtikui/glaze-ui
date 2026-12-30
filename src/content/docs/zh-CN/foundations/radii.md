---
title: 圆角与阴影
navLabel: 圆角与阴影
description: 圆角分层、连续曲率、单行胶囊控件、卡片细边框与浮层阴影。
section: foundations
order: 4
interactiveWidget: foundations-radii
---

## 卡片边界与页面背景

- 页面背景固定为 `bg-glaze-canvas`，卡片表面为 `bg-glaze-n0`，靠底色差区分层级。
- `<Tile>` 自带一圈比底色稍深的细边框（白卡为 `hairline`，彩色卡取同色系稍深一点），没有阴影。
- 不要给 `<Tile>` 再加 `border` 或 `shadow-*`。不用 `<Tile>` 时，白卡容器写 `rounded-tile bg-glaze-n0`，需要同样的边框再加 `border border-glaze-hairline`。
- 只有浮层（菜单、下拉、气泡、对话框、抽屉、通知）和少量小控件有阴影。

## 圆角分层

外大内小，全站固定 7 档圆角：

| 类名 | 变量 | 大小 | 用途 |
| --- | --- | --- | --- |
| `rounded-tile` | `--radius-tile` | `24px` | `<Tile>`、Dialog、Drawer |
| `rounded-overlay` | `--radius-overlay` | `20px` | Menu、Select、Popover、Combobox、ContextMenu、Toast；和 40px 高的胶囊同一个弧度 |
| `rounded-inner` | `--radius-inner` | `14px` | 内嵌块、Textarea、FieldSet、Accordion、Collapsible；浮层里的选项；两行高的格子 |
| `rounded-control` | `--radius-control` | `10px` | 列表行、滑块轨道、色块 |
| `rounded-item` / `rounded-icon` | `--radius-item` / `--radius-icon` | `8px` | 侧栏导航项、行内小项、图标底托 |
| `rounded-thumb` | `--radius-thumb` | `6px` | 键帽 `<Kbd>` |
| `rounded-full` | — | 胶囊 / 正圆 | 所有单行控件、标签、开关、头像、进度条 |

### 连续曲率

在支持原生 CSS `corner-shape` 的浏览器（Chromium 139+）中，`rounded-tile`、`rounded-overlay`、`rounded-inner`、`rounded-control`、`rounded-item` 和 `rounded-icon` 会自动切换为超椭圆连续圆角并做光学半径补偿；其余浏览器保持标准圆形圆角。`rounded-full` 胶囊控件不套用。

## 控件形状与高度

- **单行控件一律胶囊形（`rounded-full`）**：包括 `Button`、`Toggle`、`Input`、`Select`、`Combobox`、`Autocomplete`、`DatePicker`、`NumberField`，以及 `Tabs`、`SegmentedControl`、`ToggleGroup`、`Toolbar`、`Menubar` 的轨道与子项。
- **高度**：常规单行控件高 `40px`（`h-10`），紧凑型高 `32px`（`h-8`）。触屏上小于 `44px` 的控件加 `glaze-hit-area`，点击区扩到 `44px`，外观不变；相邻控件挨得近时加 `[--glaze-hit-size:32px]`。
- **无描边输入**：输入类控件使用 `@/lib/motion` 的 `PILL_CONTROL` 搭配 `CONTROL_SOFT`（白卡上用 `bg-glaze-n25`）或 `CONTROL_WHITE`（灰底上用 `bg-glaze-n0`）。默认无描边，聚焦时显示 2px 强调色内环（`ring-glaze-accent-500`）。
- **多行与内嵌容器**：`Textarea` 等多行输入不用胶囊形，改用 `BOX_CONTROL`（`rounded-inner`）。

```tsx
import { PILL_CONTROL, BOX_CONTROL, CONTROL_SOFT } from '@/lib/motion'

<input className={cn('h-10 px-4 text-sm', PILL_CONTROL, CONTROL_SOFT)} />
<textarea className={cn('min-h-24 p-3.5 text-sm', BOX_CONTROL, CONTROL_SOFT)} />
```

## 阴影

全站只用这 4 档阴影，不手写 `shadow-[...rgba(...)]`：

| 类名 | 变量 | 用途 |
| --- | --- | --- |
| `shadow-glaze-subtle` | `--glaze-shadow-subtle` | 轨道上的浮起胶囊、小控件 |
| `shadow-glaze-knob` | `--glaze-shadow-knob` | 开关与滑块圆点 |
| `shadow-glaze-overlay` | `--glaze-shadow-overlay` | Menu、Select、Popover、Tooltip |
| `shadow-glaze-modal` | `--glaze-shadow-modal` | Dialog、AlertDialog、Drawer |

浮层阴影配合 `border border-glaze-n100` 使用（可直接用 `@/lib/motion` 的 `POPUP_SURFACE`）。

## 图标底色

列表行与功能入口的小图标需要底色时，固定用 `100` 底配 `700` 图标，圆角 `rounded-icon`（`8px`）。详细用法见 [图标](/zh-CN/docs/icons)。
