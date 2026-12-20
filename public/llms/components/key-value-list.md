# KeyValueList (属性列表)

> 键值属性列表，支持复制与脱敏密钥显隐。

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/key-value-list
```

- **Registry JSON**: `/r/key-value-list.json`
- **Import Path**: `@/components/ui/key-value-list`
- **Exports**: `KeyValueList`, `KeyValueItem`, `KeyValueLabel`, `KeyValueValue`, `KeyValueSecret`
- **NPM Dependencies**: `@phosphor-icons/react`, `cn`
- **Registry Dependencies**: `@glaze/copy-button`, `@glaze/motion`, `@glaze/style`, `@glaze/tile`

## When to Use & Alternatives

- 展示对象详情、工单属性、环境配置或含密钥的只读键值对
- 内置复制与脱敏密钥显隐（KeyValueSecret）

| Alternative | When to Choose It Instead |
| --- | --- |
| [Table (表格)](/llms/components/table.md) | 展示多行同构记录的二维对比 |
| [JsonViewer (JSON 查看器)](/llms/components/json-viewer.md) | 展示嵌套层级未知的原始 JSON 载荷 |

## API Reference

### KeyValueList

Extends: `React.ComponentProps<'dl'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `layout?` | `KeyValueLayout` | `'list'` | 布局方式：list 逐行分隔，grid 两列紧凑排列 |

### KeyValueItem

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### KeyValueLabel

Extends: `React.ComponentProps<'dt'>`

Inherits standard Base UI / HTML element props.

### KeyValueValue

Extends: `React.ComponentProps<'dd'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `copyValue?` | `string` | — | 传值时右侧自动显示一键复制按钮 |
| `mono?` | `boolean` | `false` | 使用等宽字体 |

### KeyValueSecret

Extends: `Omit<React.ComponentProps<'dd'>, 'children'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | — | 完整密钥值 |
| `visiblePrefix?` | `number` | `8` | 保留显示的明文前缀长度 |
| `copyable?` | `boolean` | `true` | 允许复制 |

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-layout` | 布局方式（list | grid） |
| `data-revealed` | 脱敏密钥已展开显示 |

## Source Code

```tsx
import * as React from 'react'
import { Eye, EyeSlash } from '@phosphor-icons/react'
import { cn } from 'cn'
import { CopyButton } from '@/components/ui/copy-button'
import { useTileTheme } from '@/components/ui/tile'
import { PRESS_CLASS } from '@/lib/motion'

export type KeyValueLayout = 'list' | 'grid'

export interface KeyValueListProps extends React.ComponentProps<'dl'> {
  /** 布局方式：list 逐行分隔，grid 两列紧凑排列 */
  layout?: KeyValueLayout
}

const KeyValueContext = React.createContext<KeyValueLayout>('list')

export function KeyValueList({ layout = 'list', className, ...props }: KeyValueListProps) {
  return (
    <KeyValueContext.Provider value={layout}>
      <dl
        data-slot="key-value-list"
        data-layout={layout}
        className={cn(
          'm-0 w-full text-[14px]',
          layout === 'grid'
            ? 'grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2'
            : 'flex flex-col divide-y divide-glaze-n50',
          className,
        )}
        {...props}
      />
    </KeyValueContext.Provider>
  )
}

export function KeyValueItem({ className, ...props }: React.ComponentProps<'div'>) {
  const layout = React.useContext(KeyValueContext)
  return (
    <div
      data-slot="key-value-item"
      className={cn(
        'flex min-w-0 items-center justify-between gap-3',
        layout === 'list' && 'py-2.5 first:pt-0 last:pb-0',
        className,
      )}
      {...props}
    />
  )
}

export function KeyValueLabel({ className, style, ...props }: React.ComponentProps<'dt'>) {
  const theme = useTileTheme()
  const isTinted = theme.id !== 'white'

  return (
    <dt
      data-slot="key-value-label"
      className={cn(
        'shrink-0 whitespace-nowrap text-[13px] font-medium',
        !isTinted && 'text-glaze-n600',
        className,
      )}
      style={isTinted ? { color: theme.soft, ...style } : style}
      {...props}
    />
  )
}

export interface KeyValueValueProps extends React.ComponentProps<'dd'> {
  /** 传值时右侧自动显示一键复制按钮 */
  copyValue?: string
  /** 使用等宽字体 */
  mono?: boolean
}

export function KeyValueValue({
  copyValue,
  mono = false,
  className,
  children,
  ...props
}: KeyValueValueProps) {
  return (
    <dd
      data-slot="key-value-value"
      className={cn(
        'm-0 flex min-w-0 items-center justify-end gap-1.5 text-right font-medium',
        mono && 'font-glaze-mono text-[13px]',
        className,
      )}
      {...props}
    >
      <span className="truncate">{children}</span>
      {copyValue !== undefined && (
        <CopyButton
          value={copyValue}
          size="icon"
          variant="ghost"
          className="h-7 w-7 shrink-0 text-glaze-n500 hover:text-glaze-n900"
        />
      )}
    </dd>
  )
}

export interface KeyValueSecretProps extends Omit<React.ComponentProps<'dd'>, 'children'> {
  /** 完整密钥值 */
  value: string
  /** 保留显示的明文前缀长度 */
  visiblePrefix?: number
  /** 允许复制 */
  copyable?: boolean
}

/** 带显隐切换与一键复制的脱敏密钥值。 */
export function KeyValueSecret({
  value,
  visiblePrefix = 8,
  copyable = true,
  className,
  ...props
}: KeyValueSecretProps) {
  const [revealed, setRevealed] = React.useState(false)
  const masked =
    value.length > visiblePrefix
      ? `${value.slice(0, visiblePrefix)}${'•'.repeat(Math.min(10, value.length - visiblePrefix))}`
      : '••••••••'

  return (
    <dd
      data-slot="key-value-secret"
      data-revealed={revealed ? '' : undefined}
      className={cn('m-0 flex min-w-0 items-center justify-end gap-1', className)}
      {...props}
    >
      <span className="truncate font-glaze-mono text-[13px] font-medium">
        {revealed ? value : masked}
      </span>
      <button
        type="button"
        aria-label={revealed ? '隐藏内容' : '显示内容'}
        onClick={() => setRevealed((v) => !v)}
        className={cn(
          'inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-full text-glaze-n500 outline-none hover:bg-glaze-n50 hover:text-glaze-n900 focus-visible:ring-2 focus-visible:ring-glaze-periwinkle-500',
          PRESS_CLASS,
        )}
      >
        {revealed ? <EyeSlash size={14} weight="bold" /> : <Eye size={14} weight="bold" />}
      </button>
      {copyable && (
        <CopyButton
          value={value}
          size="icon"
          variant="ghost"
          className="h-7 w-7 shrink-0 text-glaze-n500 hover:text-glaze-n900"
        />
      )}
    </dd>
  )
}
```
