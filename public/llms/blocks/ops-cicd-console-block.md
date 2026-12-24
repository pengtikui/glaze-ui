# OpsCicdConsoleBlock

> CI/CD Pipeline Console — Multi-stage build and deploy pipeline synced with a JSON payload inspector and rerun trigger.

- Clicking a pipeline stage switches the inspected JSON payload
- Paired with deployment status and build duration metrics
- One-click pipeline rerun trigger

- Install: `npx shadcn@latest add @glaze/ops-cicd-console-block`
- Import: `import { OpsCicdConsoleBlock } from '@/components/blocks/ops-cicd-console-block'`
- Category: ops
- Preview route on the docs site: `/view/blocks/ops-cicd-console-block?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/ops-cicd-console-block.json

## Usage

With no props the block renders its sample data:

```tsx
import { OpsCicdConsoleBlock } from '@/components/blocks/ops-cicd-console-block'

export function Example() {
  return <OpsCicdConsoleBlock />
}
```

To keep the data in your own state or store, pass the value and its change callback (the callback also gets `eventDetails`; call `eventDetails.cancel()` to reject a change):

```tsx
import * as React from 'react'
import { OpsCicdConsoleBlock, type CicdStageDetail } from '@/components/blocks/ops-cicd-console-block'

export function Example({ initialStages }: { initialStages: CicdStageDetail[] }) {
  const [stages, setStages] = React.useState(initialStages)
  return (
    <OpsCicdConsoleBlock
      stages={stages}
      onStagesChange={setStages}
    />
  )
}
```

## Props

### OpsCicdConsoleBlock

Also takes the props of [`<section>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/section). Narrowed as `Omit<React.ComponentProps<'section'>, 'title' \| 'onSelect' \| 'onSubmit' \| 'onChange'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'CI/CD'` | Block title |
| `subtitle?` | `string` | — | Block subtitle |
| `repo?` | `string` | `'cloudsail/commerce-web'` | Repository name |
| `branch?` | `string` | — | Target branch |
| `commit?` | `string` | `'a8f31c9 · Optimize checkout concurrency lock'` | Latest commit message |
| `runNumber?` | `string` | `'#482'` | Initial pipeline number |
| `totalDuration?` | `string` | `'4m 02s'` | Total build duration |
| `stages?` | `CicdStageDetail[]` | — | Pipeline stages and their output; pass it together with onStagesChange to control the list |
| `defaultStages?` | `CicdStageDetail[]` | `DEFAULT_STAGES` | Pipeline stages the console starts with when it manages the list itself |
| `onStagesChange?` | `(stages: CicdStageDetail[], eventDetails: OpsCicdConsoleBlockChangeEventDetails) => void` | — | Called with the next stages when a rerun starts (`item-press`) and when it finishes (`none`) |
| `deployment?` | `CicdDeploymentSummary` | `DEFAULT_DEPLOYMENT` | Latest deployment card data |
| `metrics?` | `CicdBuildMetrics` | `DEFAULT_METRICS` | Build metrics summary |
| `onRerun?` | `(runNumber: string) => void` | — | Called when a rerun is triggered |
| `onSelectStage?` | `(stageId: string) => void` | — | Called when the selected stage changes |

### Types

**`CicdStageDetail`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `runner` | `string` | Yes | Runner or environment path for the stage |
| `badge` | `string` | Yes | Status tag in the top-right corner |
| `payload` | `Record<string, unknown>` | Yes | Stage execution details as JSON |

**`CicdDeploymentSummary`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `repo` | `string` | Yes | Deployed repository or service name |
| `branch` | `string` | Yes | Deployed branch |
| `commit` | `string` | Yes | Commit hash |
| `duration` | `string` | Yes | Build duration |
| `status` | `Status` | No | Deployment status |
| `statusLabel` | `string` | No | Status text |

**`CicdBuildMetrics`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `successRate` | `string` | Yes | 7-day build success rate (percentage) |
| `coveragePercent` | `number` | Yes | Unit test coverage (0–100) |
| `coverageNote` | `string` | Yes | Note below the coverage |

- `OpsCicdConsoleBlockChangeEventDetails` = `ChangeEventDetails<'item-press' \| 'none'>`

## Built from

- Cards: [code-deploy-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/code-deploy-card.md), [json-inspector-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/json-inspector-card.md), [metric-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/metric-card.md), [pipeline-run-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/pipeline-run-card.md), [progress-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/progress-card.md)
- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [grid](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/grid.md), [segmented-control](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/segmented-control.md), [status-pill](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-pill.md), [toast](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toast.md)
- Styles and helpers: `@glaze/controllable`, `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
