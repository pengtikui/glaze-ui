# MatrixCode

> Data Matrix, Aztec, and PDF417 codes.

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/matrix-code
```

- **Registry JSON**: `/r/matrix-code.json`
- **Import Path**: `@/components/ui/matrix-code`
- **Exports**: `MatrixCode`
- **NPM Dependencies**: `cn`, `etiket`
- **Registry Dependencies**: `@glaze/code-image`, `@glaze/style`

## When to Use & Alternatives

- Marks on parts and medicine (Data Matrix)
- Transit tickets (Aztec), boarding passes and IDs (PDF417)

| Alternative | When to Choose It Instead |
| --- | --- |
| [QrCode](/llms/components/qr-code.md) | No format is required and people scan it with a phone |
| [Barcode](/llms/components/barcode.md) | Short numbers read by a scanner |

## API Reference

### MatrixCode

Extends: `Omit<React.ComponentProps<'div'>, 'children'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | — | Content of the code |
| `format?` | `MatrixCodeFormat` | `'data-matrix'` | Code standard: data-matrix for small parts and medicine, aztec for tickets, pdf417 for IDs and boarding passes |

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-format` | data-matrix, aztec, or pdf417 |
| `data-invalid` | Present when the content is too long or has unsupported characters |

## Source Code

```tsx
import * as React from 'react'
import { encodeAztec } from 'etiket/aztec'
import { encodeDataMatrix } from 'etiket/datamatrix'
import { encodePDF417 } from 'etiket/pdf417'
import { cn } from 'cn'
import { matrixToPath } from '@/lib/code-image'

export type MatrixCodeFormat = 'data-matrix' | 'aztec' | 'pdf417'

export interface MatrixCodeProps extends Omit<React.ComponentProps<'div'>, 'children'> {
  /** Content of the code */
  value: string
  /** Code standard: data-matrix for small parts and medicine, aztec for tickets, pdf417 for IDs and boarding passes */
  format?: MatrixCodeFormat
}

const FORMAT_LABELS: Record<MatrixCodeFormat, string> = {
  'data-matrix': 'Data Matrix',
  aztec: 'Aztec',
  pdf417: 'PDF417',
}

/** Rows of a PDF417 are three modules tall */
const PDF417_ROW_HEIGHT = 3

/** Tries every column count and keeps the one closest to the 3:1 strip printed on tickets */
function encodeStrip(value: string) {
  let best: boolean[][] | undefined
  let bestDistance = Infinity
  for (let columns = 1; columns <= 12; columns++) {
    try {
      const { matrix } = encodePDF417(value, { columns })
      const distance = Math.abs(matrix[0].length / (matrix.length * PDF417_ROW_HEIGHT) - 3)
      if (distance < bestDistance) {
        best = matrix
        bestDistance = distance
      }
    } catch {
      // Too much text for this few columns
    }
  }
  if (!best) throw new Error('Too much text for a PDF417 code.')
  return best
}

function encode(value: string, format: MatrixCodeFormat) {
  if (format === 'pdf417') return encodeStrip(value)
  return format === 'aztec' ? encodeAztec(value) : encodeDataMatrix(value)
}

/** Data Matrix, Aztec or PDF417 on a white plate. For links and text people scan with a phone, use QrCode. */
export function MatrixCode({
  value,
  format = 'data-matrix',
  className,
  'aria-label': ariaLabel,
  ...props
}: MatrixCodeProps) {
  const code = React.useMemo(() => {
    try {
      const matrix = encode(value, format)
      const rowHeight = format === 'pdf417' ? PDF417_ROW_HEIGHT : 1
      return { columns: matrix[0].length, rows: matrix.length, rowHeight, path: matrixToPath(matrix) }
    } catch {
      return null
    }
  }, [value, format])

  return (
    <div
      data-slot="matrix-code"
      data-format={format}
      data-invalid={code ? undefined : ''}
      className={cn(
        'light inline-flex shrink-0 items-center justify-center rounded-inner bg-glaze-n0 p-3 text-glaze-n900',
        format === 'pdf417' ? 'h-28 w-72 max-w-full' : 'size-32',
        className,
      )}
      {...props}
    >
      {code ? (
        <svg
          data-code="matrix"
          role="img"
          aria-label={ariaLabel ?? `${FORMAT_LABELS[format]} 码`}
          viewBox={`0 0 ${code.columns} ${code.rows * code.rowHeight}`}
          shapeRendering="crispEdges"
          className="size-full"
        >
          <path
            d={code.path}
            fill="currentColor"
            transform={code.rowHeight > 1 ? `scale(1 ${code.rowHeight})` : undefined}
          />
        </svg>
      ) : (
        <span className="text-center text-xs text-glaze-n600">内容不符合这种码的格式</span>
      )}
    </div>
  )
}
```
