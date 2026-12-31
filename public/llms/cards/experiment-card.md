# ExperimentCard

> A/B Experiment (W51) — Variant vs control conversion rates · confidence · rollout button

- Install: `npx shadcn@latest add @glaze/experiment-card`
- Import: `import { ExperimentCard } from '@/components/cards/experiment-card'`
- Sizes in the 4-column `<Grid>`: `w` 2 × 1, min height 200px (default); `f` full width, min height auto
- Domain: charts
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/experiment-card.json

## Usage

```tsx
import { ExperimentCard } from '@/components/cards/experiment-card'
import { useToast } from '@/components/ui/toast'

export function Example() {
  const toast = useToast()
  return (
    <ExperimentCard
      tone="white"
      title="One-step checkout test"
      status="normal"
      statusLabel="Significant"
      confidence="98.6%"
      uplift="+14.2%"
      variants={[
        { id: 'control', name: 'A · Multi-step checkout', rate: '4.22%', percent: 68, samples: '14.2k samples', hue: 'sky' },
        { id: 'treatment', name: 'B · One-page checkout', rate: '4.82%', percent: 86, samples: '14.4k samples', winner: true, hue: 'mint' },
      ]}
      onShip={(id) => toast({ title: `Rolled out to 100% (${id})`, status: 'normal' })}
    />
  )
}
```

## Props

### ExperimentCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Experiment name |
| `status?` | `Status` | `'normal'` | Experiment status |
| `statusLabel?` | `string` | `'Significant'` | Status text |
| `confidence` | `string` | — | Statistical confidence (e.g. "98.4%") |
| `uplift` | `string` | — | Relative lift (e.g. "+14.2%") |
| `variants` | `ExperimentVariant[]` | — | Experiment variants |
| `shipLabel?` | `string` | `'Ship to all'` | Ship button text |
| `onShip?` | `(variantId: string) => void` | — | Called when the winning variant is shipped |
| `tone?` | `TileTone` | `'white'` | Card background |

### Types

**`ExperimentVariant`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | Unique variant ID |
| `name` | `string` | Yes | Variant name (e.g. "Control A", "Variant B") |
| `rate` | `string` | Yes | Primary metric display value (e.g. "4.82%") |
| `percent` | `number` | Yes | Comparison bar share (0–100) |
| `samples` | `string` | Yes | Sample size text (e.g. "12.4k samples") |
| `winner` | `boolean` | No | Whether this variant is the winner |
| `hue` | `Hue` | No | Variant bar color |

## Built from

- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [hue-tag](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/hue-tag.md), [status-pill](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-pill.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
