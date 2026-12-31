# InvoiceHistoryCard

> Invoice History (T22) — Billing period · amount · payment status pill · invoice download

- Install: `npx shadcn@latest add @glaze/invoice-history-card`
- Import: `import { InvoiceHistoryCard } from '@/components/cards/invoice-history-card'`
- Sizes in the 4-column `<Grid>`: `t` 1 × 2, min height 416px (default); `l` 2 × 2, min height 416px; `f` full width, min height auto
- Domain: commerce
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/invoice-history-card.json

## Usage

```tsx
import { InvoiceHistoryCard } from '@/components/cards/invoice-history-card'
import { useToast } from '@/components/ui/toast'

export function Example() {
  const toast = useToast()
  return (
    <InvoiceHistoryCard
      tone="white"
      title="Invoices"
      subtitle="Last 4"
      invoices={[
        { id: 'INV-2026-11', period: 'Nov 2026', amount: '$2,980.00', status: 'normal', statusLabel: 'Paid', date: '11-01' },
        { id: 'INV-2026-10', period: 'Oct 2026', amount: '$2,980.00', status: 'normal', statusLabel: 'Paid', date: '10-01' },
        { id: 'INV-2026-09', period: 'Sep 2026', amount: '$2,480.00', status: 'normal', statusLabel: 'Paid', date: '09-01' },
        { id: 'INV-2026-08', period: 'Aug 2026', amount: '$2,480.00', status: 'warning', statusLabel: 'Pending', date: '08-01' },
      ]}
      onDownload={(id) => toast({ title: `Downloading ${id}.pdf`, status: 'info' })}
    />
  )
}
```

## Props

### InvoiceHistoryCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'Invoices'` | Card title |
| `subtitle?` | `string` | — | Subtitle (count or period summary) |
| `invoices` | `InvoiceItem[]` | — | Invoices |
| `onDownload?` | `(id: string) => void` | — | Called when a single invoice is downloaded |
| `tone?` | `TileTone` | `'white'` | Card background |

### Types

**`InvoiceItem`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | Unique invoice ID |
| `period` | `string` | Yes | Billing period (e.g. "March 2026") |
| `amount` | `string` | Yes | Invoice amount (e.g. "¥2,980.00") |
| `status` | `Status` | Yes | Payment status |
| `statusLabel` | `string` | Yes | Status text |
| `date` | `string` | Yes | Issue date |

## Built from

- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [status-pill](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-pill.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
