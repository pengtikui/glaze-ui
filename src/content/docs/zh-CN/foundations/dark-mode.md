---
title: 暗色模式
navLabel: 暗色模式
description: 类名驱动的明暗切换、深浅对调规则、专用表面变量与始终深色的区域。
section: foundations
order: 2
interactiveWidget: foundations-dark-mode
---

## 切换方式

所有颜色都由 `glaze.css` 里的 CSS 变量定义。在 `<html>` 上增减 `.dark` 类即可切换主题，不触发 React 重渲染。

切换主题时，`applyTheme()` 会临时暂停一帧 CSS 过渡，避免满屏控件各闪各的。

## 接入代码

在 `<head>` 里放一段内联初始化脚本，首屏渲染前就读好用户偏好，避免先闪白再变暗。

```tsx
// <head> 里内联，避免首屏闪烁
import { THEME_INIT_SCRIPT } from '@/lib/theme'
<script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
```

界面里用 `<ThemeToggle />` 或 `useTheme()` 读写偏好。偏好存放在 `localStorage` 的 `glaze-theme` 键里，可选 `light`、`dark`、`system`，并跨标签页同步。

```tsx
import { useTheme } from '@/lib/theme'
import { ThemeToggle } from '@/components/ui/theme-toggle'

// 图标按钮或三选一分段控件
<ThemeToggle />
<ThemeToggle variant="segmented" showLabels />

// 自定义读取
const { theme, resolvedTheme, setTheme, toggleTheme } = useTheme()
```

## 深浅对调规则

暗色下不需要写 `dark:bg-*` 或 `dark:text-*`。同一组 Token 会自动对调：

- **中性色**：`canvas` 是最深层（`#0D0F13`），`n0` 始终是卡片表面（`#171A20`），`n900` 始终是正文（`#EDEFF3`）。
- **柔彩色**：`50 / 100 / 300` 变成低饱和深底，`700 / 900` 变成浅色文字，`500` 保持不变。

因此 `bg-glaze-accent-100 text-glaze-accent-900`、`bg-glaze-mint-50 text-glaze-mint-700` 这类搭配在两种模式下都直接成立。

## 专用表面变量

反色按钮、实色底上的白字、轨道和遮罩在明暗下逻辑不同，使用以下专用类：

| 场景 | 类名 / 写法 | 浅色 | 暗色 |
| --- | --- | --- | --- |
| 主按钮、Tooltip、选中项 | `bg-glaze-inverse text-glaze-on-inverse` | 深底白字 | 浅底深字 |
| 主按钮悬停 | `hover:bg-glaze-inverse-hover` | 略浅深底 | 纯白底 |
| `500` 实色底上的图标、开关滑块 | `text-glaze-on-accent` / `bg-glaze-on-accent` | 白色 | 白色 |
| `500` 实色底上的文字 | `text-glaze-on-accent-ink` | `#1B1F27` | `#1B1F27` |
| 进度条与滑块轨道 | `bg-glaze-track` | `#E5E7ED` | `#292E37` |
| Tabs、分段控件的轨道，次级按钮 | `bg-glaze-rail` | 6% 文字主色 | 10% 文字主色 |
| 轨道上的浮起胶囊 | `bg-glaze-raised` | `#FFFFFF` | `#3E4450` |
| 白卡的边框 | `border-glaze-hairline` | `#E5E8ED` | `#242830` |
| 对话框与抽屉遮罩 | `bg-glaze-scrim` | 38% 深灰 | 62% 纯黑 |
| 柔彩卡片上的半透明白层 | `glaze-glass-60` 或 `glass(0.6)` | 60% 白色 | 自动降至约 7% |

- 实色 `700` 或 `900` 底上的字写 `text-glaze-on-inverse`，不要写 `text-white`。
- `glaze-glass-*` 通过 `--glaze-glass-k`（浅色 `1`、暗色 `0.12`）自动衰减，避免暗色下过亮刺眼。

## 始终深色的区域

深色卡片、代码块、深色聊天气泡和图片角标在两种模式下都保持深底白字。

这类区域给容器加上 `glaze-on-dark`，把内部变量锁定回浅色那套刻度：

- 背景用 `bg-glaze-ink`、`bg-glaze-sky-dark`、`bg-glaze-lilac-dark` 或 `bg-glaze-aqua-dark`。
- 里面的白字和半透明底写 `text-glaze-n0`、`bg-glaze-n0/15`（不要写 `text-white`）。
- 在深色 `<Tile>` 里读 `theme.ink` 和 `alpha(theme.ink, 15)`。

```tsx
<div className="glaze-on-dark rounded-tile bg-glaze-ink p-6 text-glaze-n0">
  <span className="text-sm font-medium">实时日志</span>
  <div className="mt-3 rounded-inner bg-glaze-n0/12 p-3 font-glaze-mono text-xs">
    200 OK · 38ms
  </div>
</div>
```

## 浮层自动提亮

暗色下浮层需要比底层卡片亮一级。`.glaze-popup`、Dialog、Drawer、Toast 以及 `.glaze-elevated` 会自动把 `n0` 到 `n400` 映射到 `--glaze-e0` 到 `--glaze-e400`（如卡片底 `#171A20`，浮层底 `#1F2229`）。

自定义浮层加上 `glaze-elevated` 类即可获得同样的提亮效果，浅色下它与普通中性色完全一致。

## 局部锁定主题

需要让某个预览块或区域固定显示浅色或深色时，在容器上直接加 `.light` 或 `.dark`：

```tsx
<section className="dark rounded-tile bg-glaze-canvas p-6 text-glaze-n900">
  {/* 这里固定暗色，不受外部主题影响 */}
</section>
```
