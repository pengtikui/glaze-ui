# FinanceTransferFxBlock

> Cross-Border Transfer & FX Desk — Source bank card, live FX converter, recipient selector, fee breakdown, and receipt.

- BankCard linked with multi-currency FX conversion
- Recipient switcher with transparent fee and arrival estimate
- Generates a transfer reference receipt on submission

- Install: `npx shadcn@latest add @glaze/finance-transfer-fx-block`
- Import: `import { FinanceTransferFxBlock } from '@/components/blocks/finance-transfer-fx-block'`
- Category: finance
- Preview route on the docs site: `/view/blocks/finance-transfer-fx-block?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/finance-transfer-fx-block.json

## Usage

With no props the block renders its sample data:

```tsx
import { FinanceTransferFxBlock } from '@/components/blocks/finance-transfer-fx-block'

export function Example() {
  return <FinanceTransferFxBlock />
}
```

To keep the data in your own state or store, pass the value and its change callback (the callback also gets `eventDetails`; call `eventDetails.cancel()` to reject a change):

```tsx
import * as React from 'react'
import { FinanceTransferFxBlock, type TransferBeneficiary } from '@/components/blocks/finance-transfer-fx-block'

export function Example({ initialBeneficiaries }: { initialBeneficiaries: TransferBeneficiary[] }) {
  const [beneficiaries, setBeneficiaries] = React.useState(initialBeneficiaries)
  return (
    <FinanceTransferFxBlock
      beneficiaries={beneficiaries}
      onBeneficiariesChange={setBeneficiaries}
    />
  )
}
```

## Props

### FinanceTransferFxBlock

Also takes the props of [`<section>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/section). Narrowed as `Omit<React.ComponentProps<'section'>, 'title' \| 'onSelect' \| 'onSubmit' \| 'onChange'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'International transfer'` | Block title |
| `subtitle?` | `string` | — | Optional subtitle (data or status) |
| `account?` | `TransferSourceAccount` | `DEFAULT_ACCOUNT` | Payer account on the bank card |
| `balance?` | `number` | — | Available balance in the base currency; pass it together with onBalanceChange to control it |
| `defaultBalance?` | `number` | — | Balance the block starts with when it manages it itself; the account's balanceValue if omitted |
| `onBalanceChange?` | `(balance: number, eventDetails: FinanceTransferFxBlockChangeEventDetails) => void` | — | Called with the balance left when a transfer is deducted |
| `currencies?` | `CurrencyConverterCurrency[]` | `DEFAULT_CURRENCIES` | Supported currencies and exchange rates |
| `beneficiaries?` | `TransferBeneficiary[]` | — | Saved beneficiaries; pass it together with onBeneficiariesChange to control the list |
| `defaultBeneficiaries?` | `TransferBeneficiary[]` | `DEFAULT_BENEFICIARIES` | Saved beneficiaries the block starts with when it manages the list itself |
| `onBeneficiariesChange?` | `( beneficiaries: TransferBeneficiary[], eventDetails: FinanceTransferFxBlockChangeEventDetails, ) => void` | — | Called with the next list when a recipient is added |
| `fxTrends?` | `FxRateTrendItem[]` | `DEFAULT_FX_TRENDS` | Reference exchange rate movements |
| `defaultAmount?` | `number` | `12500` | Amount the converter starts with |
| `onBeneficiaryAdd?` | `(beneficiary: TransferBeneficiary) => void` | — | Called with the new recipient when an account is added to the recipients |
| `onTransfer?` | `(receipt: TransferReceipt) => void` | — | Called with the receipt after the transfer is confirmed |
| `onDownloadReceipt?` | `(receipt: TransferReceipt) => void` | — | Called with the receipt when the download receipt button is pressed |

### Types

**`TransferSourceAccount`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `bank` | `string` | Yes | Bank name |
| `holder` | `string` | Yes | Account holder |
| `number` | `string` | Yes | Card or account number |
| `expiry` | `string` | Yes | Expiry date (MM/YY) |
| `balanceValue` | `number` | Yes | Available balance (base currency CNY) |
| `currency` | `string` | No | Balance currency symbol |
| `network` | `string` | No | Card network |

**`TransferBeneficiary`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | Unique recipient ID |
| `name` | `string` | Yes | Recipient or company name |
| `initials` | `string` | Yes | Avatar initials |
| `hue` | `Hue` | Yes | Avatar hue |
| `bank` | `string` | Yes | Recipient bank and region |
| `accountMask` | `string` | Yes | Masked account number or IBAN |
| `currency` | `string` | Yes | Recipient currency code |
| `eta` | `string` | Yes | Clearing channel and estimated time |

**`FxRateTrendItem`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `pair` | `string` | Yes | Currency pair name (e.g. `USD/CNY`) |
| `rate` | `string` | Yes | Latest reference rate |
| `change` | `string` | Yes | Daily change text |
| `trend` | `MarketTrend` | Yes | Direction of change |

**`TransferReceipt`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `referenceNo` | `string` | Yes | Transfer reference number |
| `beneficiary` | `TransferBeneficiary` | Yes | Recipient info |
| `fromCurrency` | `string` | Yes | Source currency |
| `toCurrency` | `string` | Yes | Destination currency |
| `sendAmount` | `number` | Yes | Amount sent |
| `receiveAmount` | `number` | Yes | Estimated amount received |
| `fee` | `number` | Yes | Fee (in the source currency) |
| `rate` | `number` | Yes | Reference rate at execution |
| `estimatedArrival` | `string` | Yes | Estimated arrival time |
| `note` | `string` | Yes | Transfer note |
| `createdAt` | `string` | Yes | Submitted time |

- `FinanceTransferFxBlockChangeEventDetails` = `ChangeEventDetails<'item-press' \| 'none'>`

## Built from

- Cards: [bank-card-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/bank-card-card.md), [currency-converter-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/currency-converter-card.md)
- UI components: [avatar](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/avatar.md), [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [copy-button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/copy-button.md), [field](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/field.md), [hue-tag](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/hue-tag.md), [iban-field](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/iban-field.md), [input](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/input.md), [popover](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/popover.md), [status-pill](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-pill.md), [swipe-to-confirm](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/swipe-to-confirm.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md), [toast](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toast.md)
- Styles and helpers: `@glaze/controllable`, `@glaze/style`, `@glaze/tokens`
- npm: `@base-ui/react`, `@phosphor-icons/react`, `cn`
