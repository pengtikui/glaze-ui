# Slider (滑块)

> 单值与双端区间范围滑块，支持色相主题、步进与键盘精确微调。

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/slider
```

- **Registry JSON**: `/r/slider.json`
- **Import Path**: `@/components/ui/slider`
- **Exports**: `Slider`
- **Base UI Primitive**: `@base-ui/react/slider` ([Base UI Docs](https://base-ui.com/react/components/slider))
- **NPM Dependencies**: `@base-ui/react`, `cn`
- **Registry Dependencies**: `@glaze/style`, `@glaze/tokens`

## API Reference

### Slider

Extends: `Omit<React.ComponentPropsWithoutRef<typeof BaseSlider.Root>, 'className'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `hue?` | `Hue \| 'ink'` | `'periwinkle'` | — |
| `label?` | `string` | — | — |
| `showValue?` | `boolean` | `true` | — |
| `unit?` | `string` | `''` | — |
| `className?` | `string` | — | — |

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-dragging` | 正在拖拽滑块 |
| `data-disabled` | 禁用状态 |

## Source Code

```tsx
import * as React from 'react'
import { Slider as BaseSlider } from '@base-ui/react/slider'
import { cn } from 'cn'
import { HUE_PALETTES, type Hue } from '@/lib/tokens'

export interface SliderProps
  extends Omit<React.ComponentPropsWithoutRef<typeof BaseSlider.Root>, 'className'> {
  hue?: Hue | 'ink'
  label?: string
  showValue?: boolean
  unit?: string
  className?: string
}

export function Slider({
  hue = 'periwinkle',
  label,
  showValue = true,
  unit = '',
  className,
  ...props
}: SliderProps) {
  const accent = hue === 'ink' ? 'var(--glaze-inverse)' : HUE_PALETTES[hue][500]
  const isRange = Array.isArray(props.value ?? props.defaultValue)

  return (
    <BaseSlider.Root className={cn('flex w-full flex-col gap-2', className)} {...props}>
      {(label || showValue) && (
        <div className="flex items-center justify-between text-[13px]">
          {label ? (
            <span className="font-semibold text-glaze-n900">{label}</span>
          ) : (
            <span />
          )}
          {showValue && (
            <BaseSlider.Value className="font-glaze-display font-bold text-glaze-n900 tabular-nums">
              {(formattedValues) =>
                formattedValues.length > 1
                  ? `${formattedValues[0]}${unit} – ${formattedValues[1]}${unit}`
                  : `${formattedValues[0]}${unit}`
              }
            </BaseSlider.Value>
          )}
        </div>
      )}
      <BaseSlider.Control className="relative flex h-6 w-full touch-none items-center select-none">
        <BaseSlider.Track className="relative h-2 w-full rounded-full bg-glaze-n100">
          <BaseSlider.Indicator
            className="h-full rounded-full"
            style={{ backgroundColor: accent }}
          />
          {isRange ? (
            <>
              <BaseSlider.Thumb
                index={0}
                className="h-5 w-5 cursor-grab rounded-full border-2 border-glaze-n0 bg-glaze-inverse shadow-[0_2px_6px_rgba(16,24,40,0.22)] outline-none transition-[scale] duration-150 ease-[cubic-bezier(0.2,0,0,1)] hover:scale-110 active:scale-95 active:cursor-grabbing focus-visible:ring-2 focus-visible:ring-glaze-periwinkle-500"
              />
              <BaseSlider.Thumb
                index={1}
                className="h-5 w-5 cursor-grab rounded-full border-2 border-glaze-n0 bg-glaze-inverse shadow-[0_2px_6px_rgba(16,24,40,0.22)] outline-none transition-[scale] duration-150 ease-[cubic-bezier(0.2,0,0,1)] hover:scale-110 active:scale-95 active:cursor-grabbing focus-visible:ring-2 focus-visible:ring-glaze-periwinkle-500"
              />
            </>
          ) : (
            <BaseSlider.Thumb className="h-5 w-5 cursor-grab rounded-full border-2 border-glaze-n0 bg-glaze-inverse shadow-[0_2px_6px_rgba(16,24,40,0.22)] outline-none transition-[scale] duration-150 ease-[cubic-bezier(0.2,0,0,1)] hover:scale-110 active:scale-95 active:cursor-grabbing focus-visible:ring-2 focus-visible:ring-glaze-periwinkle-500" />
          )}
        </BaseSlider.Track>
      </BaseSlider.Control>
    </BaseSlider.Root>
  )
}
```
