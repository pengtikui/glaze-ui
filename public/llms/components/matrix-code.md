# MatrixCode

> Data Matrix, Aztec, and PDF417 codes.

- Install: `npx shadcn@latest add @glaze/matrix-code`
- Import from: `@/components/ui/matrix-code`
- Exports: `MatrixCode`
- npm dependencies: `cn`, `etiket`
- Registry dependencies: `@glaze/code-image`, `@glaze/style`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/matrix-code.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/matrix-code-demo.json

## Usage

```tsx
import { MatrixCode } from '@/components/ui/matrix-code'

export function Example() {
  return <MatrixCode value="LOT 2612-A07 EXP 2028-06" aria-label="Medicine batch number" />
}
```

## Examples

### Three formats

```tsx
import { MatrixCode, type MatrixCodeFormat } from '@/components/ui/matrix-code'

const FORMATS: { format: MatrixCodeFormat; label: string; value: string }[] = [
  { format: 'data-matrix', label: 'Part label', value: 'PN 48210-B SN 0093417' },
  { format: 'aztec', label: 'Train ticket', value: 'G1024 SHH BJN 1224 06C' },
  { format: 'pdf417', label: 'Boarding pass', value: 'MU5105 PVG PEK 24DEC 12A' },
]

export function Example() {
  return (
    <div className="flex flex-wrap items-end justify-center gap-8">
      {FORMATS.map(({ format, label, value }) => (
        <div key={format} className="flex flex-col items-center gap-2">
          <MatrixCode
            format={format}
            value={value}
            aria-label={label}
            className={format === 'pdf417' ? 'w-60' : 'size-28'}
          />
          <span className="text-xs text-glaze-n600">{label}</span>
        </div>
      ))}
    </div>
  )
}
```

## When to Use & Alternatives

- Marks on parts and medicine (Data Matrix)
- Transit tickets (Aztec), boarding passes and IDs (PDF417)

| Alternative | When to Choose It Instead |
| --- | --- |
| [QrCode](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/qr-code.md) | No format is required and people scan it with a phone |
| [Barcode](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/barcode.md) | Short numbers read by a scanner |

## API Reference

### MatrixCode

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div). Narrowed as `Omit<React.ComponentProps<'div'>, 'children'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | — | Content of the code |
| `format?` | `MatrixCodeFormat` | `'data-matrix'` | Code standard: data-matrix for small parts and medicine, aztec for tickets, pdf417 for IDs and boarding passes |

### Types

- `MatrixCodeFormat` = `'data-matrix' \| 'aztec' \| 'pdf417'`

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-format` | data-matrix, aztec, or pdf417 |
| `data-invalid` | Present when the content is too long or has unsupported characters |
