# Rating

> Star rating control supporting full stars, half stars, read-only mode, and keyboard navigation.

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/rating
```

- **Registry JSON**: `/r/rating.json`
- **Import Path**: `@/components/ui/rating`
- **Exports**: `Rating`
- **NPM Dependencies**: `@base-ui/react`, `@phosphor-icons/react`, `cn`
- **Registry Dependencies**: `@glaze/controllable`, `@glaze/style`, `@glaze/tile`, `@glaze/tokens`

## When to Use & Alternatives

- Reviews, satisfaction, or priority scoring with half-star and read-only support

| Alternative | When to Choose It Instead |
| --- | --- |
| [Slider](/llms/components/slider.md) | Continuous values or fine-grained scales (e.g. 0–100) |
| [RadioGroup](/llms/components/radio-group.md) | When each level needs an explicit text label |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `← / ↓` | Decrease the rating |
| `→ / ↑` | Increase the rating |
| `Home / End` | Set the lowest or highest rating |

## API Reference

### Rating

Extends: `Omit<React.ComponentProps<'div'>, 'defaultValue' | 'onChange'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value?` | `number` | — | Current score (controlled) |
| `defaultValue?` | `number` | `0` | Default score (uncontrolled) |
| `onValueChange?` | `(value: number, eventDetails: RatingChangeEventDetails) => void` | — | Called when the score changes |
| `max?` | `number` | `5` | Total number of stars |
| `allowHalf?` | `boolean` | `false` | Allows half stars (0.5 step) |
| `readOnly?` | `boolean` | `false` | Read-only display mode |
| `disabled?` | `boolean` | `false` | Disables interaction |
| `name?` | `string` | — | Identifies the score when a form is submitted |
| `hue?` | `Hue` | `'lemon'` | Star color |
| `size?` | `RatingSize` | `'md'` | — |

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-readonly` | Present in read-only display mode |
| `data-disabled` | Present when disabled |

## Source Code

```tsx
import * as React from 'react'
import { mergeProps } from '@base-ui/react/merge-props'
import { Star, StarHalf } from '@phosphor-icons/react'
import { cn } from 'cn'
import { useTileTheme } from '@/components/ui/tile'
import {
  createChangeEventDetails,
  useControllableState,
  type ChangeEventDetails,
} from '@/lib/controllable'
import { HUE_PALETTES, type Hue } from '@/lib/tokens'

export type RatingSize = 'sm' | 'md' | 'lg'

export type RatingChangeEventDetails = ChangeEventDetails<'item-press' | 'keyboard'>

export interface RatingProps extends Omit<React.ComponentProps<'div'>, 'defaultValue' | 'onChange'> {
  /** Current score (controlled) */
  value?: number
  /** Default score (uncontrolled) */
  defaultValue?: number
  /** Called when the score changes */
  onValueChange?: (value: number, eventDetails: RatingChangeEventDetails) => void
  /** Total number of stars */
  max?: number
  /** Allows half stars (0.5 step) */
  allowHalf?: boolean
  /** Read-only display mode */
  readOnly?: boolean
  /** Disables interaction */
  disabled?: boolean
  /** Identifies the score when a form is submitted */
  name?: string
  /** Star color */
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
  name,
  hue = 'lemon',
  size = 'md',
  className,
  ...props
}: RatingProps) {
  const theme = useTileTheme()
  const [value, setValue] = useControllableState(controlledValue, defaultValue, onValueChange)
  const [hovered, setHovered] = React.useState<number | null>(null)
  const display = hovered ?? value
  const interactive = !readOnly && !disabled
  const px = STAR_PX[size]
  const activeColor = theme.id !== 'white' && hue === 'lemon' ? theme.accent : HUE_PALETTES[hue][500]

  const select = (next: number, eventDetails: RatingChangeEventDetails) =>
    setValue(Math.min(max, Math.max(0, next)), eventDetails)

  function handleKeyDown(event: React.KeyboardEvent) {
    if (!interactive) return
    const step = allowHalf ? 0.5 : 1
    let next: number
    if (event.key === 'ArrowRight' || event.key === 'ArrowUp') next = value + step
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') next = value - step
    else if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = max
    else return
    event.preventDefault()
    select(next, createChangeEventDetails('keyboard', event))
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
      aria-disabled={disabled || undefined}
      tabIndex={interactive ? 0 : undefined}
      className={cn(
        'inline-flex items-center gap-0.5 rounded-full outline-none',
        interactive && 'focus-visible:ring-2 focus-visible:ring-glaze-accent-500 focus-visible:ring-offset-2',
        disabled && 'opacity-45',
        className,
      )}
      {...mergeProps<'div'>({ onMouseLeave: () => setHovered(null), onKeyDown: handleKeyDown }, props)}
    >
      {name && <input type="hidden" name={name} value={value} disabled={disabled} />}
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
            onClick={(e) => select(computePointerScore(e), createChangeEventDetails('item-press', e))}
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
