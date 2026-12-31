# PipelineRunCard

> CI/CD Pipeline (F21) — Multi-stage build and deploy chain · durations, statuses, and retry action

- Install: `npx shadcn@latest add @glaze/pipeline-run-card`
- Import: `import { PipelineRunCard } from '@/components/cards/pipeline-run-card'`
- Sizes in the 4-column `<Grid>`: `l` 2 × 2, min height 416px; `f` full width, min height auto (default)
- Domain: ops
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/pipeline-run-card.json

## Usage

```tsx
import { PipelineRunCard } from '@/components/cards/pipeline-run-card'
import { useToast } from '@/components/ui/toast'

export function Example() {
  const toast = useToast()
  return (
    <PipelineRunCard
      tone="white"
      repo="acme/checkout-service"
      branch="main"
      commit="7c4e19a · Optimize inventory lock"
      runNumber="#482"
      totalDuration="4m 18s"
      status="normal"
      statusLabel="All passed"
      defaultSelectedStageId="deploy"
      stages={[
        { id: 'lint', name: 'Lint', duration: '24s', status: 'normal' },
        { id: 'test', name: 'Unit tests', duration: '1m 12s', status: 'normal' },
        { id: 'build', name: 'Build image', duration: '1m 38s', status: 'normal' },
        { id: 'deploy', name: 'Canary deploy', duration: '1m 04s', status: 'normal' },
      ]}
      onRerun={() => toast({ title: 'Rerun #482 started', status: 'info' })}
    />
  )
}
```

## Props

### PipelineRunCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `repo` | `string` | — | Repository name |
| `branch` | `string` | — | Branch name |
| `commit` | `string` | — | Commit hash or message |
| `runNumber` | `string` | — | Pipeline run number (e.g. "#482") |
| `totalDuration` | `string` | — | Total duration |
| `status?` | `Status` | `'normal'` | Overall run status |
| `statusLabel?` | `string` | `'All passed'` | Status text |
| `stages` | `PipelineStage[]` | — | Pipeline stages |
| `selectedStageId?` | `string` | — | Selected stage ID (controlled) |
| `defaultSelectedStageId?` | `string` | — | Default selected stage ID (uncontrolled) |
| `onRerun?` | `() => void` | — | Called when the rerun button is clicked |
| `onSelectStage?` | `(id: string) => void` | — | Called when a stage is clicked |
| `tone?` | `TileTone` | `'white'` | Card background |

### Types

**`PipelineStage`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | Unique stage ID |
| `name` | `string` | Yes | Stage name (e.g. "Build", "Unit tests", "Release") |
| `duration` | `string` | Yes | Stage duration (e.g. "1m 12s") |
| `status` | `Status` | Yes | Stage status |

## Built from

- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [hue-tag](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/hue-tag.md), [status-pill](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-pill.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
