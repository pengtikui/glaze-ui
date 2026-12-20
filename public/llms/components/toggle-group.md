# ToggleGroup (切换按钮组)

> 一组切换按钮，单选或多选。

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/toggle-group
```

- **Registry JSON**: `/r/toggle-group.json`
- **Import Path**: `@/components/ui/toggle-group`
- **Exports**: `ToggleGroup`, `ToggleGroupItem`
- **Base UI Primitive**: `@base-ui/react/toggle-group` ([Base UI Docs](https://base-ui.com/react/components/toggle-group))
- **NPM Dependencies**: `@base-ui/react`, `cn`
- **Registry Dependencies**: `@glaze/style`, `@glaze/toggle`

## When to Use & Alternatives

- 工具栏里一组紧密排列的图标或短文字切换（左/中/右对齐、粗体/斜体/下划线）

| Alternative | When to Choose It Instead |
| --- | --- |
| [SegmentedControl (分段选择)](/llms/components/segmented-control.md) | 带胶囊滑块的单选视图切换 |
| [CheckboxGroup (复选框组)](/llms/components/checkbox-group.md) | 表单里的文字多选列表 |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `← / →` | 在组内按钮间移动焦点 |
| `Space / Enter` | 切换当前项状态 |

## API Reference

### ToggleGroup

Extends: `React.ComponentProps<typeof BaseToggleGroup>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size?` | `'sm' \| 'md'` | — | 组内按钮的默认尺寸 |

### ToggleGroupItem

Inherits standard Base UI / HTML element props.

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-multiple` | 允许同时选中多项 |

## Source Code

```tsx
import * as React from 'react'
import { ToggleGroup as BaseToggleGroup } from '@base-ui/react/toggle-group'
import { cn } from 'cn'
import { Toggle, type ToggleProps } from '@/components/ui/toggle'

export interface ToggleGroupProps extends React.ComponentProps<typeof BaseToggleGroup> {
  /** 组内按钮的默认尺寸 */
  size?: 'sm' | 'md'
}

const ToggleGroupSizeContext = React.createContext<'sm' | 'md' | undefined>(undefined)

export function ToggleGroup({ size, className, ...props }: ToggleGroupProps) {
  return (
    <ToggleGroupSizeContext.Provider value={size}>
      <BaseToggleGroup
        data-slot="toggle-group"
        data-size={size}
        className={cn('inline-flex items-center gap-1 rounded-full bg-glaze-n50 p-1', className)}
        {...props}
      />
    </ToggleGroupSizeContext.Provider>
  )
}

/** 组内的一个按钮，`size` 默认取 ToggleGroup 的设置。 */
export function ToggleGroupItem({ size, ...props }: ToggleProps) {
  const groupSize = React.useContext(ToggleGroupSizeContext)
  return <Toggle data-slot="toggle-group-item" size={size ?? groupSize} {...props} />
}
```
