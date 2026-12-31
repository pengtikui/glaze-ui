# CourseProgressCard

> Course Progress (W59) — Course and current chapter · progress per chapter · continue button

- Install: `npx shadcn@latest add @glaze/course-progress-card`
- Import: `import { CourseProgressCard } from '@/components/cards/course-progress-card'`
- Sizes in the 4-column `<Grid>`: `s` 1 × 1, min height 200px; `w` 2 × 1, min height 200px (default); `f` full width, min height auto
- Domain: learning
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/course-progress-card.json

## Usage

```tsx
import ChartLineIcon from 'kubai-icons-react/icons/chart-line'
import { CourseProgressCard } from '@/components/cards/course-progress-card'
import { FeatureIcon } from '@/components/ui/feature-icon'
import { useToast } from '@/components/ui/toast'

export function Example() {
  const toast = useToast()
  return (
    <CourseProgressCard
      course="Intro to Statistics"
      icon={<FeatureIcon surface="soft"><ChartLineIcon /></FeatureIcon>}
      chapters={[
        { title: 'Distributions', progress: 100 },
        { title: 'Probability basics', progress: 100 },
        { title: 'Sampling and estimates', progress: 100 },
        { title: 'Hypothesis testing', progress: 40 },
        { title: 'Linear regression', progress: 0 },
        { title: 'Analysis of variance', progress: 0 },
      ]}
      timeLeft="4h 20m left"
      onContinue={() => toast({ title: 'Hypothesis testing · 12:40', status: 'info' })}
    />
  )
}
```

## Props

### CourseProgressCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `course` | `string` | — | Course name |
| `icon?` | `React.ReactNode` | — | Icon in front of the course name |
| `chapters` | `CourseChapter[]` | — | Chapters in order; the first unfinished one is the current one |
| `timeLeft?` | `string` | — | Time left in the course |
| `onContinue?` | `() => void` | — | Called when the continue or restart button is clicked |

### Types

**`CourseChapter`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `title` | `string` | Yes | — |
| `progress` | `number` | Yes | Finished share, 0–100 |

## Built from

- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
