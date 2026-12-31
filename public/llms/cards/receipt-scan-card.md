# ReceiptScanCard

> Receipt Scan (L54) — Document and fields linked both ways · fields to check · editable

- Install: `npx shadcn@latest add @glaze/receipt-scan-card`
- Import: `import { ReceiptScanCard } from '@/components/cards/receipt-scan-card'`
- Sizes in the 4-column `<Grid>`: `l` 2 × 2, min height 416px (default); `f` full width, min height auto
- Domain: finance
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/receipt-scan-card.json

## Usage

```tsx
import { ReceiptScanCard } from '@/components/cards/receipt-scan-card'
import { useToast } from '@/components/ui/toast'

function Receipt() {
  const lines = [
    ['Osmanthus latte', '32.00'],
    ['Cold brew', '28.00'],
    ['Croissant', '18.00'],
    ['Basque cheesecake', '36.00'],
  ]
  return (
    <svg viewBox="0 0 200 300" role="img" aria-label="Café receipt" className="block w-full text-glaze-ink">
      <path d="M0 0H200V292L190 300L180 292L170 300L160 292L150 300L140 292L130 300L120 292L110 300L100 292L90 300L80 292L70 300L60 292L50 300L40 292L30 300L20 292L10 300L0 292Z" fill="var(--glaze-on-accent)" />
      <g fill="currentColor" fontSize="11">
        <text x="100" y="38" fontSize="17" fontWeight="600" textAnchor="middle">Daylight Coffee</text>
        <text x="100" y="62" textAnchor="middle">2026-10-14 15:42</text>
        <path d="M16 80H184M16 196H184" stroke="currentColor" strokeDasharray="4 4" opacity="0.4" />
        {lines.map(([name, price], i) => (
          <g key={name}>
            <text x="16" y={104 + i * 24}>{name}</text>
            <text x="184" y={104 + i * 24} textAnchor="end">{price}</text>
          </g>
        ))}
        <text x="16" y="222" fontSize="13" fontWeight="600">Total</text>
        <text x="184" y="222" fontSize="15" fontWeight="600" textAnchor="end">$114.00</text>
        <text x="16" y="254" opacity="0.45">Tax ID 9131 0106 MA1F</text>
      </g>
    </svg>
  )
}

export function Example() {
  const toast = useToast()
  return (
    <ReceiptScanCard
      document={<Receipt />}
      fields={[
        { id: 'store', label: 'Merchant', value: 'Daylight Coffee', confidence: 0.98, box: { x: 24, y: 7, width: 52, height: 8 } },
        { id: 'date', label: 'Date', value: '2026-10-14', confidence: 0.96, box: { x: 22, y: 16.5, width: 56, height: 6 } },
        { id: 'total', label: 'Amount', value: '114.00', confidence: 0.99, box: { x: 60, y: 69, width: 34, height: 7 } },
        { id: 'tax', label: 'Tax ID', value: '9131 0106 MA1F', confidence: 0.61, box: { x: 6, y: 80.5, width: 68, height: 6 } },
      ]}
      onConfirm={() => toast({ title: 'Receipt saved', status: 'normal' })}
    />
  )
}
```

## Props

### ReceiptScanCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'Check receipt'` | Heading of the card |
| `document` | `React.ReactNode` | — | Picture of the document; it fills the width it is given |
| `fields` | `ScannedField[]` | — | Values read from the document |
| `certainFrom?` | `number` | `0.85` | Fields read with less certainty than this, 0 to 1, have to be checked |
| `onConfirm?` | `(fields: ScannedField[]) => void` | — | Called with the checked fields when the save button is clicked |

### Types

**`ScannedField`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | — |
| `label` | `string` | Yes | — |
| `value` | `string` | Yes | — |
| `confidence` | `number` | Yes | How sure the reader is, 0 to 1 |
| `box` | `{ x: number; y: number; width: number; height: number }` | Yes | Where the value is on the document, in percent of its width and height |

## Built from

- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [field](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/field.md), [input](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/input.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `cn`
