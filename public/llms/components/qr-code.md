# QrCode

> Vector QR code with a choice of shape, color, and logo.

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/qr-code
```

- **Registry JSON**: `/r/qr-code.json`
- **Import Path**: `@/components/ui/qr-code`
- **Exports**: `QrCode`, `QrCodeLogo`, `QrCodeOverlay`
- **NPM Dependencies**: `cn`, `etiket`
- **Registry Dependencies**: `@glaze/code-image`, `@glaze/style`, `@glaze/tokens`

## When to Use & Alternatives

- Scan to sign in, join, pay, or connect to Wi-Fi
- Codes to print or download; save them with downloadCodeImage

| Alternative | When to Choose It Instead |
| --- | --- |
| [Barcode](/llms/components/barcode.md) | Shipping labels and product numbers read by a scanner |
| [MatrixCode](/llms/components/matrix-code.md) | Parts, medicine, or tickets that require another format |
| [CopyButton](/llms/components/copy-button.md) | People open the link on this device |

## API Reference

### QrCode

Extends: `React.ComponentProps<'div'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | — | Text or link in the code |
| `level?` | `QrCodeLevel` | — | Error correction, from L (7% can be covered) to H (30%). H when there is something on top of the code, otherwise M |
| `shape?` | `QrCodeShape` | `'rounded'` | Shape of the modules |
| `hue?` | `Hue \| 'ink'` | `'ink'` | Color of the modules; always the dark shade, so it still scans |

### QrCodeLogo

Extends: `React.ComponentProps<'span'>`

Inherits standard Base UI / HTML element props.

### QrCodeOverlay

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-invalid` | Present when the content is too long to encode |

## Source Code

```tsx
import * as React from 'react'
import { encodeQRCore, type ErrorCorrectionLevel } from 'etiket/qr'
import { cn } from 'cn'
import { matrixToPath, type ModuleShape } from '@/lib/code-image'
import { HUE_PALETTES, type Hue } from '@/lib/tokens'

export type QrCodeLevel = ErrorCorrectionLevel
export type QrCodeShape = ModuleShape

export interface QrCodeProps extends React.ComponentProps<'div'> {
  /** Text or link in the code */
  value: string
  /** Error correction, from L (7% can be covered) to H (30%). H when there is something on top of the code, otherwise M */
  level?: QrCodeLevel
  /** Shape of the modules */
  shape?: QrCodeShape
  /** Color of the modules; always the dark shade, so it still scans */
  hue?: Hue | 'ink'
}

const FINDER = 7

/** The three corner squares are drawn on their own, so they stay solid in every shape. */
function finderPath(size: number, shape: QrCodeShape) {
  const [outer, middle, inner] = shape === 'square' ? [0, 0, 0] : shape === 'rounded' ? [2, 1.2, 0.9] : [2.4, 1.6, 1.5]
  const box = (x: number, y: number, side: number, radius: number) => {
    const edge = side - radius * 2
    const arc = (dx: number, dy: number) => (radius ? `a${radius} ${radius} 0 0 1 ${dx} ${dy}` : '')
    return (
      `M${x + radius} ${y}h${edge}${arc(radius, radius)}v${edge}${arc(-radius, radius)}` +
      `h${-edge}${arc(-radius, -radius)}v${-edge}${arc(radius, -radius)}z`
    )
  }
  return [
    [0, 0],
    [size - FINDER, 0],
    [0, size - FINDER],
  ]
    .map(([x, y]) => box(x, y, 7, outer) + box(x + 1, y + 1, 5, middle) + box(x + 2, y + 2, 3, inner))
    .join('')
}

/**
 * QR code on a white plate, which scanners need in dark mode too. Set the size with `className`.
 * Put QrCodeLogo or QrCodeOverlay inside.
 */
export function QrCode({
  value,
  level,
  shape = 'rounded',
  hue = 'ink',
  className,
  children,
  'aria-label': ariaLabel = '二维码',
  ...props
}: QrCodeProps) {
  const resolvedLevel = level ?? (children ? 'H' : 'M')
  const code = React.useMemo(() => {
    try {
      const matrix = encodeQRCore(value, { ecLevel: resolvedLevel })
      const size = matrix.length
      const inFinder = (row: number, column: number) =>
        (row < FINDER && (column < FINDER || column >= size - FINDER)) ||
        (row >= size - FINDER && column < FINDER)
      return { size, path: matrixToPath(matrix, shape, inFinder), finder: finderPath(size, shape) }
    } catch {
      return null
    }
  }, [value, resolvedLevel, shape])

  return (
    <div
      data-slot="qr-code"
      data-invalid={code ? undefined : ''}
      className={cn(
        'light relative inline-flex size-40 shrink-0 items-center justify-center rounded-inner bg-glaze-n0 p-3',
        className,
      )}
      {...props}
    >
      {code ? (
        <svg
          data-code="qr"
          role="img"
          aria-label={ariaLabel}
          viewBox={`0 0 ${code.size} ${code.size}`}
          shapeRendering={shape === 'square' ? 'crispEdges' : undefined}
          className="size-full"
          style={{ color: hue === 'ink' ? 'var(--glaze-n900)' : HUE_PALETTES[hue][700] }}
        >
          <path d={code.path} fill="currentColor" />
          <path d={code.finder} fill="currentColor" fillRule="evenodd" />
        </svg>
      ) : (
        <span className="text-center text-xs text-glaze-n600">内容太长，放不进二维码</span>
      )}
      {children}
    </div>
  )
}

/** Logo or icon in the middle of the code. Keep it under a quarter of the width. */
export function QrCodeLogo({ className, ...props }: React.ComponentProps<'span'>) {
  return (
    <span
      data-slot="qr-code-logo"
      className={cn(
        'absolute top-1/2 left-1/2 flex size-1/4 -translate-x-1/2 -translate-y-1/2 items-center justify-center overflow-hidden rounded-item bg-glaze-n0 p-1 text-glaze-n900 [&>img]:size-full [&>img]:object-contain [&>svg]:size-full',
        className,
      )}
      {...props}
    />
  )
}

/** Covers the code, for example when it has expired or was scanned. Put the reason and a button inside. */
export function QrCodeOverlay({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="qr-code-overlay"
      className={cn(
        'absolute inset-0 flex flex-col items-center justify-center gap-2.5 rounded-[inherit] bg-glaze-n0/90 p-3 text-center text-sm font-medium text-glaze-n900',
        className,
      )}
      {...props}
    />
  )
}
```
