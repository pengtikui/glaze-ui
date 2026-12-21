---
title: 间距
navLabel: 间距
description: 4px 基准刻度、控件与表单间距、卡片内边距和页面分区。
section: foundations
order: 5
interactiveWidget: foundations-spacing
---

## 间距刻度

间距全部是 `4px` 的倍数，常用 8 档：

| 数值 | Tailwind 类 | 用途 |
| --- | --- | --- |
| `4px` | `gap-1` / `p-1` | 图标与紧邻文字、分段控件轨道内边距 |
| `8px` | `gap-2` / `p-2` | 标签之间、并排按钮之间、标题与说明 |
| `12px` | `gap-3` / `p-3` | 列表行距、表单标签与输入框分组 |
| `16px` | `gap-4` / `p-4` | 栅格间隙、表单项间距、卡片内区块间距 |
| `20px` | `gap-5` / `p-5` | 内嵌区块内边距、紧凑卡片内边距 |
| `24px` | `gap-6` / `p-6` | 卡片内边距、页面左右边距 |
| `32px` | `gap-8` / `p-8` | 区块与区块之间 |
| `48px` | `gap-12` / `p-12` | 大页面分区 |

紧凑排列的小元素（如小图标配 12px 元信息）可用 `6px`（`gap-1.5`）或 `10px`（`gap-2.5`），不要随意写 `13px`、`18px` 这类非刻度值。

## 控件与表单

- **按钮内边距**：常规按钮 `h-10 px-4`，小号 `h-8 px-3`，图标与文字 `gap-2`（小号 `gap-1.5`）。
- **按钮组**：同组动作之间 `gap-2`；主次两组分开时用 `justify-between` 或 `gap-4`。
- **表单字段**：标签与输入框之间 `gap-1.5`；输入项与输入项之间 `gap-4`；表单分区之间 `gap-6`。
- **菜单与列表**：菜单项内边距 `px-3 py-1.5`（`rounded-item`）；卡片内列表行距 `gap-3`，行内左右留白 `px-3.5 py-2.5`。

## 卡片内边距与高度

- `<Tile>` 默认内边距为 `24px`（`p-6`），所有卡片保持一致。
- 卡片内嵌子块用 `p-4` 或 `p-5`（`rounded-inner`），不要和外层一样宽。
- 卡片头部与主体、主体与底部操作之间用 `gap-4` 或 `gap-5`。
- **按内容定高**：同一行里某张卡片内容较少时，补一条有价值的信息或换小一号尺寸，不要靠 `justify-between` 把元素推到上下两端、中间空出一截。

## 页面容器

```tsx
<div className="min-h-screen bg-glaze-canvas text-glaze-n900">
  <main className="mx-auto flex max-w-312 flex-col gap-8 px-6 py-10">
    {/* 区块之间 gap-8 (32px)，大分区用 gap-12 (48px) */}
  </main>
</div>
```

- 标准内容区最大宽度为 `1200px`（加上两侧各 `24px` 内边距对应 `max-w-312 px-6`）。
- 手机端左右边距收窄到 `16px`（`px-4 sm:px-6`）。
- 卡片栅格间隙固定 `16px`，见 [栅格](/zh-CN/docs/foundations/grid)。
