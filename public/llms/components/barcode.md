# Barcode

> One-dimensional barcode in Code 128, EAN-13, and other formats.

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/barcode
```

- **Registry JSON**: `/r/barcode.json`
- **Import Path**: `@/components/ui/barcode`
- **Exports**: `Barcode`, `BarcodeBars`, `BarcodeValue`
- **NPM Dependencies**: `cn`, `etiket`
- **Registry Dependencies**: `@glaze/style`

## When to Use & Alternatives

- Shipping labels, stock tags, and member cards read by a scanner
- EAN and UPC codes on product packaging

| Alternative | When to Choose It Instead |
| --- | --- |
| [QrCode](/llms/components/qr-code.md) | People scan it with a phone, or it holds a link |
| [MatrixCode](/llms/components/matrix-code.md) | There is little room for a lot of content |

## API Reference

### Barcode

Extends: `React.ComponentProps<'div'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | — | Content of the barcode; each format accepts its own characters and length |
| `format?` | `BarcodeFormat` | `'code128'` | Barcode standard: code128 for any text, ean13 / upca for retail goods, itf14 for cartons, gs1-128 for logistics |

### BarcodeBars

Extends: `React.ComponentProps<'svg'>`

Inherits standard Base UI / HTML element props.

### BarcodeValue

Extends: `React.ComponentProps<'span'>`

Inherits standard Base UI / HTML element props.

### Supporting Types

#### `BarcodeContextValue`

| Property | Type | Required |
| --- | --- | --- |
| `value` | `string` | Yes |
| `format` | `BarcodeFormat` | Yes |
| `code` | `{ width: number; path: string }` | Yes |
| `label` | `string` | Yes |

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-format` | Barcode format |
| `data-invalid` | Present when the content does not fit the format |

## Source Code

```tsx
import * as React from 'react'
import { encodeBars, type BarcodeType } from 'etiket/barcode'
import { cn } from 'cn'

export type BarcodeFormat = BarcodeType

export interface BarcodeProps extends React.ComponentProps<'div'> {
  /** Content of the barcode; each format accepts its own characters and length */
  value: string
  /** Barcode standard: code128 for any text, ean13 / upca for retail goods, itf14 for cartons, gs1-128 for logistics */
  format?: BarcodeFormat
}

interface BarcodeContextValue {
  value: string
  format: BarcodeFormat
  code: { width: number; path: string }
  label: string
}

const BarcodeContext = React.createContext<BarcodeContextValue | null>(null)

function useBarcode() {
  const context = React.useContext(BarcodeContext)
  if (!context) throw new Error('Barcode parts must be used inside <Barcode>.')
  return context
}

/** Retail codes accept the number without its last digit; print the complete one. */
function getPrintedValue(value: string, format: BarcodeFormat) {
  const length = format === 'ean13' ? 13 : format === 'ean8' ? 8 : format === 'upca' ? 12 : null
  if (length === null) return value
  let digits = value
  if (digits.length === length - 1) {
    const sum = [...digits].reduceRight(
      (total, digit, index) => total + Number(digit) * ((digits.length - index) % 2 ? 3 : 1),
      0,
    )
    digits += String((10 - (sum % 10)) % 10)
  }
  if (format === 'ean8') return `${digits.slice(0, 4)} ${digits.slice(4)}`
  if (format === 'upca') {
    return `${digits.slice(0, 1)} ${digits.slice(1, 6)} ${digits.slice(6, 11)} ${digits.slice(11)}`
  }
  return `${digits.slice(0, 1)} ${digits.slice(1, 7)} ${digits.slice(7)}`
}

/**
 * Linear barcode on a white plate, which scanners need in dark mode too. Set the size with `className`.
 * Shows the bars with their content below when children is omitted.
 */
export function Barcode({
  value,
  format = 'code128',
  className,
  children,
  'aria-label': ariaLabel = `条形码 ${value}`,
  ...props
}: BarcodeProps) {
  const code = React.useMemo(() => {
    try {
      const widths = encodeBars(value, { type: format })
      let x = 0
      let path = ''
      widths.forEach((width, index) => {
        // Bars and spaces alternate, starting with a bar
        if (index % 2 === 0) path += `M${x} 0h${width}v1h${-width}z`
        x += width
      })
      return { width: x, path }
    } catch {
      return null
    }
  }, [value, format])

  return (
    <div
      data-slot="barcode"
      data-format={format}
      data-invalid={code ? undefined : ''}
      className={cn(
        'light inline-flex h-24 w-60 max-w-full flex-col items-center justify-center gap-1.5 rounded-inner bg-glaze-n0 px-5 py-3 text-glaze-n900',
        className,
      )}
      {...props}
    >
      {code ? (
        <BarcodeContext.Provider value={{ value, format, code, label: ariaLabel }}>
          {children ?? (
            <>
              <BarcodeBars />
              <BarcodeValue />
            </>
          )}
        </BarcodeContext.Provider>
      ) : (
        <span className="text-center text-xs text-glaze-n600">内容不符合这种条形码的格式</span>
      )}
    </div>
  )
}

/** The bars. */
export function BarcodeBars({ className, ...props }: React.ComponentProps<'svg'>) {
  const { code, label } = useBarcode()
  return (
    <svg
      data-slot="barcode-bars"
      data-code="barcode"
      role="img"
      aria-label={label}
      viewBox={`0 0 ${code.width} 1`}
      preserveAspectRatio="none"
      shapeRendering="crispEdges"
      className={cn('min-h-0 w-full flex-1', className)}
      {...props}
    >
      <path d={code.path} fill="currentColor" />
    </svg>
  )
}

/** Content of the barcode as text, grouped the way it is printed on goods. */
export function BarcodeValue({ className, children, ...props }: React.ComponentProps<'span'>) {
  const { value, format } = useBarcode()
  return (
    <span
      data-slot="barcode-value"
      // Already read out with the bars
      aria-hidden="true"
      className={cn('max-w-full shrink-0 truncate font-glaze-mono text-xs tracking-wide', className)}
      {...props}
    >
      {children ?? getPrintedValue(value, format)}
    </span>
  )
}
```
