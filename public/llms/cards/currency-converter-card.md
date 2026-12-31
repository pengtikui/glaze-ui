# CurrencyConverterCard

> Currency Converter (W38) — Amount input · source/target currency selects · swap button · converted output

- Install: `npx shadcn@latest add @glaze/currency-converter-card`
- Import: `import { CurrencyConverterCard } from '@/components/cards/currency-converter-card'`
- Sizes in the 4-column `<Grid>`: `w` 2 × 1, min height 200px (default); `t` 1 × 2, min height 416px; `f` full width, min height auto
- Domain: finance
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/currency-converter-card.json

## Usage

```tsx
import { CurrencyConverterCard } from '@/components/cards/currency-converter-card'

export function Example() {
  return (
    <CurrencyConverterCard
      tone="sky"
      defaultFrom="USD"
      defaultTo="CNY"
      defaultAmount={1000}
      updatedAt="Updated 14:32"
      currencies={[
        { code: 'CNY', name: 'Chinese yuan', rateToBase: 1 },
        { code: 'USD', name: 'US dollar', rateToBase: 7.1825 },
        { code: 'HKD', name: 'HK dollar', rateToBase: 0.9216 },
        { code: 'EUR', name: 'Euro', rateToBase: 7.7843 },
        { code: 'GBP', name: 'British pound', rateToBase: 9.1204 },
        { code: 'JPY', name: 'Japanese yen', rateToBase: 0.0479 },
      ]}
    />
  )
}
```

## Props

### CurrencyConverterCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'Currency converter'` | Heading of the card |
| `currencies` | `CurrencyConverterCurrency[]` | — | Currencies offered in both selects, with their rates |
| `defaultFrom` | `string` | — | Initial source currency code. |
| `defaultTo` | `string` | — | Initial target currency code. |
| `defaultAmount?` | `number` | `1` | Amount entered at first |
| `updatedAt?` | `string` | — | Quote timestamp caption (e.g. `Updated 14:32`). |
| `onChange?` | `(state: CurrencyConverterState) => void` | — | Fired whenever the amount or either currency changes. |
| `tone?` | `TileTone` | `'white'` | Card background |

### Types

**`CurrencyConverterCurrency`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `code` | `string` | Yes | ISO code, rendered in mono (e.g. `USD`). |
| `name` | `string` | Yes | — |
| `rateToBase` | `number` | Yes | Value of 1 unit of this currency in the shared base currency (base itself = 1). |

**`CurrencyConverterState`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `from` | `string` | Yes | — |
| `to` | `string` | Yes | — |
| `amount` | `number` | Yes | — |
| `result` | `number` | Yes | Converted amount in the `to` currency; `NaN` when the input is not a number. |

## Built from

- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [input](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/input.md), [select](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/select.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
