# BillingUsageBlock

> Billing & Usage — Active plan card, quota forecast alert, resource bullet charts, and invoice history.

- RollingNumber display for monthly spend and billing cycle
- Dashed forecast alert warning before quota exhaustion
- Resource utilization comparison with invoice downloads

- Install: `npx shadcn@latest add @glaze/billing-usage-block`
- Import: `import { BillingUsageBlock } from '@/components/blocks/billing-usage-block'`
- Category: commerce
- Preview route on the docs site: `/view/blocks/billing-usage-block?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/billing-usage-block.json

## Usage

With no props the block renders its sample data:

```tsx
import { BillingUsageBlock } from '@/components/blocks/billing-usage-block'

export function Example() {
  return <BillingUsageBlock />
}
```

## Props

### BillingUsageBlock

Also takes the props of [`<section>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/section). Narrowed as `Omit<React.ComponentProps<'section'>, 'title' \| 'onSelect' \| 'onSubmit' \| 'onChange'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | — | Block title (optional; shows a header bar when set) |
| `subtitle?` | `string` | — | Subtitle (billing period or billed entity) |
| `plan?` | `BillingPlanInfo` | `DEFAULT_PLAN` | Current subscription plan |
| `forecast?` | `BillingForecastData` | `DEFAULT_FORECAST` | API quota forecast alert data |
| `resourceUsage?` | `readonly BulletItem[]` | `DEFAULT_RESOURCE_USAGE` | Resource usage items for the period |
| `paymentMethod?` | `BillingPaymentMethod` | `DEFAULT_PAYMENT_METHOD` | Current payment method |
| `invoices?` | `InvoiceItem[]` | `DEFAULT_INVOICES` | Past invoices |
| `onUpgrade?` | `() => void` | — | Called when the upgrade plan button is clicked |
| `onChangePayment?` | `() => void` | — | Called when change payment method is clicked |
| `onDownload?` | `(invoiceId: string) => void` | — | Called when a single invoice download is clicked |

### Types

**`BillingPlanInfo`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `planName` | `string` | Yes | Plan name |
| `status` | `Status` | No | Plan status |
| `statusLabel` | `string` | No | Status label text |
| `price` | `string` | Yes | Price display text |
| `cycle` | `string` | No | Billing period text |
| `renewalDate` | `string` | Yes | Next renewal date |
| `seatsUsed` | `number` | Yes | Seats used |
| `seatsTotal` | `number` | Yes | Total seats |
| `upgradeLabel` | `string` | No | Upgrade button text |

**`BillingForecastData`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `title` | `string` | Yes | Quota card title |
| `usageText` | `string` | Yes | Current usage summary |
| `alertLabel` | `string` | Yes | Forecast alert label |
| `status` | `Status` | No | Alert status |
| `limit` | `number` | Yes | Quota limit value |
| `todayPoint` | `string` | No | X-axis label where the forecast starts |
| `data` | `ForecastAlertPoint[]` | Yes | Actual and forecast data points |

**`BillingPaymentMethod`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `label` | `string` | Yes | Card brand and last digits text |
| `expiry` | `string` | Yes | Expiry date text |

## Built from

- Cards: [bullet-target-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/bullet-target-card.md), [forecast-alert-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/forecast-alert-card.md), [invoice-history-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/invoice-history-card.md), [subscription-plan-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/subscription-plan-card.md)
- UI components: [bullet-chart](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/bullet-chart.md), [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md), [toast](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toast.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
