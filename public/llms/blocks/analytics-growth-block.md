# AnalyticsGrowthBlock

> Growth & Cohort Analytics — Time-window switcher driving cohort retention, A/B experiments, funnel, and regional breakdown.

- 30/90/180-day timeframe selector syncs every card
- Cohort retention heatmap and experiment rollout trigger
- Conversion funnel paired with regional growth table

- Install: `npx shadcn@latest add @glaze/analytics-growth-block`
- Import: `import { AnalyticsGrowthBlock } from '@/components/blocks/analytics-growth-block'`
- Category: dashboard
- Preview route on the docs site: `/view/blocks/analytics-growth-block?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/analytics-growth-block.json

## Usage

With no props the block renders its sample data:

```tsx
import { AnalyticsGrowthBlock } from '@/components/blocks/analytics-growth-block'

export function Example() {
  return <AnalyticsGrowthBlock />
}
```

To keep the data in your own state or store, pass the value and its change callback (the callback also gets `eventDetails`; call `eventDetails.cancel()` to reject a change):

```tsx
import * as React from 'react'
import { AnalyticsGrowthBlock, type GrowthRangeKey } from '@/components/blocks/analytics-growth-block'

export function Example({ initialShippedRanges }: { initialShippedRanges: GrowthRangeKey[] }) {
  const [shippedRanges, setShippedRanges] = React.useState(initialShippedRanges)
  return (
    <AnalyticsGrowthBlock
      shippedRanges={shippedRanges}
      onShippedRangesChange={setShippedRanges}
    />
  )
}
```

## Props

### AnalyticsGrowthBlock

Also takes the props of [`<section>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/section). Narrowed as `Omit<React.ComponentProps<'section'>, 'title' \| 'onSelect' \| 'onSubmit' \| 'onChange'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'Growth and retention'` | Block title |
| `subtitle?` | `string` | — | Optional subtitle (metric basis or time period) |
| `defaultRange?` | `GrowthRangeKey` | `'90d'` | Time range selected at first |
| `dataByRange?` | `Partial<Record<GrowthRangeKey, GrowthRangeDataset>>` | — | Datasets per time range; a range left out shows the sample data |
| `shippedRanges?` | `GrowthRangeKey[]` | — | Ranges whose experiment is rolled out; pass it with onShippedRangesChange to control it |
| `defaultShippedRanges?` | `GrowthRangeKey[]` | `DEFAULT_SHIPPED_RANGES` | Ranges whose experiment is already rolled out when the block manages the list itself |
| `onShippedRangesChange?` | `(ranges: GrowthRangeKey[], eventDetails: AnalyticsGrowthBlockChangeEventDetails) => void` | — | Called with the next list when the experiment of the current range is rolled out |
| `onRangeChange?` | `(range: GrowthRangeKey) => void` | — | Called with the selected range when the time range changes |
| `onShipExperiment?` | `(variantId: string, range: GrowthRangeKey) => void` | — | Called with the winning variant id and the range when the rollout button is pressed |

### Types

**`GrowthRangeDataset`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `activatedValue` | `string` | Yes | New activated users value |
| `activatedDelta` | `string` | Yes | New activated users change |
| `activatedPoints` | `number[]` | Yes | New activations trend points |
| `retentionValue` | `string` | Yes | Retention rate value |
| `retentionDelta` | `string` | Yes | Retention rate change |
| `retentionPoints` | `number[]` | Yes | Retention rate trend points |
| `conversionValue` | `string` | Yes | Paid conversion rate value |
| `conversionDelta` | `string` | Yes | Paid conversion rate change |
| `conversionPoints` | `number[]` | Yes | Paid conversion trend points |
| `nrrValue` | `string` | Yes | Net revenue retention (NRR) value |
| `nrrDelta` | `string` | Yes | NRR change |
| `nrrPoints` | `number[]` | Yes | NRR trend points |
| `experimentTitle` | `string` | Yes | Key experiment title |
| `experimentConfidence` | `string` | Yes | Experiment confidence |
| `experimentUplift` | `string` | Yes | Experiment lift |
| `experimentVariants` | `ExperimentVariant[]` | Yes | Experiment variants |
| `funnelSteps` | `{ label: string; count: string; pct: number }[]` | Yes | Conversion funnel steps |
| `geoTotal` | `string` | Yes | Regional summary value |
| `geoRegions` | `GeoRegionItem[]` | Yes | Regional breakdown |
| `cohortHeaders` | `string[]` | Yes | Cohort period columns |
| `cohortRows` | `CohortRetentionRow[]` | Yes | Cohort retention rows |

- `AnalyticsGrowthBlockChangeEventDetails` = `ChangeEventDetails<'item-press'>`
- `GrowthRangeKey` = `'30d' \| '90d' \| '180d'`

## Built from

- Cards: [cohort-retention-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/cohort-retention-card.md), [experiment-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/experiment-card.md), [funnel-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/funnel-card.md), [geo-region-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/geo-region-card.md), [spark-metric-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/spark-metric-card.md)
- UI components: [grid](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/grid.md), [segmented-control](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/segmented-control.md), [toast](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toast.md)
- Styles and helpers: `@glaze/controllable`, `@glaze/style`
- npm: `cn`
