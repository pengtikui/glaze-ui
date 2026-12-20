# Rating (星级评分)

> 支持整星、半星、只读与键盘调节的评分控件。

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/rating
```

- **Registry JSON**: `/r/rating.json`
- **Import Path**: `@/components/ui/rating`
- **Exports**: `Rating`
- **NPM Dependencies**: `@phosphor-icons/react`, `cn`
- **Registry Dependencies**: `@glaze/style`, `@glaze/tile`, `@glaze/tokens`

## When to Use & Alternatives

- 评价、满意度或优先级打分（支持半星与只读展示）

| Alternative | When to Choose It Instead |
| --- | --- |
| [Slider (滑块)](/llms/components/slider.md) | 连续数值或大刻度打分（如 0–100） |
| [RadioGroup (单选框组)](/llms/components/radio-group.md) | 每个档位需要独立文字标签 |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `← / →` | 增减星级分数 |
| `Home / End` | 跳到最低 / 最高分 |

## API Reference

### Rating

Extends: `Omit<React.ComponentProps<'div'>, 'defaultValue' | 'onChange'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value?` | `number` | — | 当前分值（受控） |
| `defaultValue?` | `number` | `0` | 默认分值（非受控） |
| `onValueChange?` | `(value: number) => void` | — | 分值变化回调 |
| `max?` | `number` | `5` | 总星数 |
| `allowHalf?` | `boolean` | `false` | 允许多选半星（0.5 步长） |
| `readOnly?` | `boolean` | `false` | 只读展示模式 |
| `disabled?` | `boolean` | `false` | 禁用交互 |
| `hue?` | `Hue` | `'lemon'` | 星标颜色 |
| `size?` | `RatingSize` | `'md'` | — |

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-readonly` | 只读展示模式 |
| `data-disabled` | 禁用状态 |

## Source Code

```tsx
import * as React from 'react'
import { Star, StarHalf } from '@phosphor-icons/react'
import { cn } from 'cn'
import { useTileTheme } from '@/components/ui/tile'
import { HUE_PALETTES, type Hue } from '@/lib/tokens'

export type RatingSize = 'sm' | 'md' | 'lg'

export interface RatingProps extends Omit<React.ComponentProps<'div'>, 'defaultValue' | 'onChange'> {
  /** 当前分值（受控） */
  value?: number
  /** 默认分值（非受控） */
  defaultValue?: number
  /** 分值变化回调 */
  onValueChange?: (value: number) => void
  /** 总星数 */
  max?: number
  /** 允许多选半星（0.5 步长） */
  allowHalf?: boolean
  /** 只读展示模式 */
  readOnly?: boolean
  /** 禁用交互 */
  disabled?: boolean
  /** 星标颜色 */
  hue?: Hue
  size?: RatingSize
}

const STAR_PX: Record<RatingSize, number> = {
  sm: 15,
  md: 20,
  lg: 26,
}

export function Rating({
  value: controlledValue,
  defaultValue = 0,
  onValueChange,
  max = 5,
  allowHalf = false,
  readOnly = false,
  disabled = false,
  hue = 'lemon',
  size = 'md',
  className,
  ...props
}: RatingProps) {
  const theme = useTileTheme()
  const [uncontrolled, setUncontrolled] = React.useState(defaultValue)
  const [hovered, setHovered] = React.useState<number | null>(null)
  const value = controlledValue !== undefined ? controlledValue : uncontrolled
  const display = hovered ?? value
  const interactive = !readOnly && !disabled
  const px = STAR_PX[size]
  const activeColor = theme.id !== 'white' && hue === 'lemon' ? theme.accent : HUE_PALETTES[hue][500]

  const select = (next: number) => {
    if (!interactive) return
    const clamped = Math.min(max, Math.max(0, next))
    if (controlledValue === undefined) setUncontrolled(clamped)
    onValueChange?.(clamped)
  }

  return (
    <div
      data-slot="rating"
      data-readonly={readOnly ? '' : undefined}
      data-disabled={disabled ? '' : undefined}
      role={readOnly ? 'img' : 'slider'}
      aria-label={props['aria-label'] ?? `评分 ${value} / ${max}`}
      aria-valuemin={readOnly ? undefined : 0}
      aria-valuemax={readOnly ? undefined : max}
      aria-valuenow={readOnly ? undefined : value}
      tabIndex={interactive ? 0 : undefined}
      onMouseLeave={() => setHovered(null)}
      onKeyDown={(e) => {
        if (!interactive) return
        const step = allowHalf ? 0.5 : 1
        if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
          e.preventDefault()
          select(value + step)
        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
          e.preventDefault()
          select(value - step)
        } else if (e.key === 'Home') {
          e.preventDefault()
          select(0)
        } else if (e.key === 'End') {
          e.preventDefault()
          select(max)
        }
      }}
      className={cn(
        'inline-flex items-center gap-0.5 rounded-full outline-none',
        interactive && 'focus-visible:ring-2 focus-visible:ring-glaze-periwinkle-500 focus-visible:ring-offset-2',
        disabled && 'opacity-45',
        className,
      )}
      {...props}
    >
      {Array.from({ length: max }).map((_, index) => {
        const starNum = index + 1
        const isFull = display >= starNum
        const isHalf = !isFull && allowHalf && display >= starNum - 0.5

        const computePointerScore = (e: React.MouseEvent<HTMLButtonElement>) => {
          if (!allowHalf) return starNum
          const rect = e.currentTarget.getBoundingClientRect()
          return e.clientX - rect.left < rect.width / 2 ? starNum - 0.5 : starNum
        }

        if (!interactive) {
          return (
            <span
              key={starNum}
              className="inline-flex items-center justify-center"
              style={{ color: isFull || isHalf ? activeColor : 'var(--glaze-n300)' }}
            >
              {isHalf ? (
                <StarHalf size={px} weight="fill" />
              ) : (
                <Star size={px} weight={isFull ? 'fill' : 'regular'} />
              )}
            </span>
          )
        }

        return (
          <button
            key={starNum}
            type="button"
            tabIndex={-1}
            aria-label={`${starNum} 星`}
            onMouseMove={(e) => setHovered(computePointerScore(e))}
            onClick={(e) => select(computePointerScore(e))}
            className="inline-flex cursor-pointer items-center justify-center rounded-full p-0.5 transition-transform duration-150 hover:scale-110 active:scale-95"
            style={{ color: isFull || isHalf ? activeColor : 'var(--glaze-n300)' }}
          >
            {isHalf ? (
              <StarHalf size={px} weight="fill" />
            ) : (
              <Star size={px} weight={isFull ? 'fill' : 'regular'} />
            )}
          </button>
        )
      })}
    </div>
  )
}
```
