---
title: 动效
navLabel: 动效
description: 三档时长、两条曲线、按压缩放边界、浮层规则与减动效约定。
section: foundations
order: 7
interactiveWidget: foundations-motion
---

## 基本原则

- 控件过渡优先写 CSS 的 `transform` 和 `opacity`，不靠 JS 驱动基础交互。
- `motion/react` 只用于多元素布局重排（如列表增删、视口切换）和需要退场编排的场景。
- 进场略慢于退场，让界面收起时更干脆。

## 时长与缓动

按移动距离和面积分为 3 档时长、2 条缓动曲线：

| 档位 | 时长 | 曲线 | CSS 变量 | 适用组件 |
| --- | --- | --- | --- | --- |
| 快 | 进 `150ms` / 出 `120ms` | `cubic-bezier(0.2, 0, 0, 1)` | `--glaze-dur-fast` / `--glaze-dur-exit` / `--glaze-ease-crisp` | Menu、Popover、Tooltip、Select、Combobox、列表高亮、按钮按压 |
| 中 | 进 `200ms` / 弹窗出 `150ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `--glaze-dur-base` / `--glaze-dur-modal-exit` / `--glaze-ease-standard` | Tabs、SegmentedControl、Switch、Accordion、Collapsible、Dialog、AlertDialog |
| 慢 | 抽屉 `300ms / 220ms` · 通知 `360ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `--glaze-dur-drawer-in` / `--glaze-dur-drawer-out` / `--glaze-dur-toast` | Drawer 滑入滑出、Toast 堆叠展开与退场 |

在 JS 中从 `@/lib/motion` 导入相同的值：

```tsx
import {
  DURATION,
  EASE_CRISP,
  EASE_STANDARD,
  MOTION_SPRING,
  MOTION_EASE,
} from '@/lib/motion'
```

## 按压缩放边界

按压缩放固定为 `scale(0.97)`（`PRESS_SCALE` / `PRESS_CLASS`），只用于**独立、紧凑的操作控件**：

- **使用**：`Button`、`Toggle`、`Checkbox`、`Radio`、`ToolbarButton`、步进器按钮、关闭按钮。
- **不使用**：`Input`、`Select`、`Tabs`、`SegmentedControl`、`Switch`、`Tile`，以及任何浮层触发器（Menu、Popover、Tooltip、PreviewCard 的触发按钮）。

浮层触发器不缩放是为了保持定位锚点稳定。内置浮层触发器通过 `PopupTriggerScope` 自动关闭内部按钮的按压缩放，无需手动处理。

## 浮层与遮罩

- 所有弹出层（Menu、Select、Popover、Tooltip、Combobox 等）统一使用 `.glaze-popup`（`POPUP_TRANSITION_CLASS`）：进场 `150ms`，退场 `120ms`。在多个触发器之间连续切换时，Base UI 会挂上 `data-instant` 去掉延迟。
- Dialog 与 Drawer 的遮罩只用 `bg-glaze-scrim` 淡入淡出，**不加 `backdrop-blur`**。

## 减弱动态效果

系统开启「减少动态效果」（`prefers-reduced-motion: reduce`）时，三类动效都会自动收敛：

- **CSS 过渡与关键帧**：`glaze.css` 在媒体查询下自动关闭骨架屏扫光、状态点波纹和浮层位移。
- **React 动效**：组件通过 `useReducedMotionPreference()`（`@/lib/motion`）读取系统偏好，SSR 与水合期返回 `null`，水合后再决定是否播放自动动画。
- **图表动画**：Recharts 图表通过 `useChartAnimate(animate)`（`@/components/ui/chart`）在开启减动效时自动关闭 SVG 绘制动画。
- **展示图标**：Kubai 的悬停动效直接切到停留姿态，不播放过程（见 [图标](/zh-CN/docs/icons)）。

```tsx
import { useReducedMotionPreference } from '@/lib/motion'

const reduced = useReducedMotionPreference()
const shouldAnimate = reduced === false
```
