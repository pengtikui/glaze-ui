# Barcode

> One-dimensional barcode in Code 128, EAN-13, and other formats.

- Install: `npx shadcn@latest add @glaze/barcode`
- Import from: `@/components/ui/barcode`
- Exports: `Barcode`, `BarcodeBars`, `BarcodeValue`
- npm dependencies: `cn`, `etiket`
- Registry dependencies: `@glaze/style`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/barcode.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/barcode-demo.json

## Usage

```tsx
import { Barcode } from '@/components/ui/barcode'

export function Example() {
  return <Barcode value="SF1428865309217" aria-label="Tracking number SF1428865309217" />
}
```

## Examples

### Product barcode

EAN-13 Pass 12 or 13 digits; the check digit is filled in for you.

```tsx
import { Barcode } from '@/components/ui/barcode'

export function Example() {
  return <Barcode format="ean13" value="690123456789" aria-label="Product barcode" />
}
```

### Size

Set the size with className; use BarcodeBars alone to leave out the text below.

```tsx
import { Barcode, BarcodeBars } from '@/components/ui/barcode'

export function Example() {
  return (
    <div className="flex flex-col items-center gap-5">
      <Barcode value="A-2041" className="w-72" />
      <Barcode value="A-2041" className="w-40">
        <BarcodeBars />
      </Barcode>
    </div>
  )
}
```

## When to Use & Alternatives

- Shipping labels, stock tags, and member cards read by a scanner
- EAN and UPC codes on product packaging

| Alternative | When to Choose It Instead |
| --- | --- |
| [QrCode](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/qr-code.md) | People scan it with a phone, or it holds a link |
| [MatrixCode](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/matrix-code.md) | There is little room for a lot of content |

## API Reference

### Barcode

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | — | Content of the barcode; each format accepts its own characters and length |
| `format?` | `BarcodeFormat` | `'code128'` | Barcode standard: code128 for any text, ean13 / upca for retail goods, itf14 for cartons, gs1-128 for logistics |

### BarcodeBars

Also takes the props of [`<svg>`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Element/svg).

### BarcodeValue

Also takes the props of [`<span>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/span).

### Types

**`BarcodeContextValue`**

| Field | Type | Required |
| --- | --- | --- |
| `value` | `string` | Yes |
| `format` | `BarcodeFormat` | Yes |
| `code` | `{ width: number; path: string }` | Yes |
| `label` | `string` | Yes |

- `BarcodeFormat` = `BarcodeType`

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-format` | Barcode format |
| `data-invalid` | Present when the content does not fit the format |
