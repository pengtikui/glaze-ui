# LifeCourseOutlineBlock

> Course Outline — Chapters beside the current lesson.

- Finishing a lesson opens the next one
- Progress by chapter
- Locked lessons cannot be opened

- Install: `npx shadcn@latest add @glaze/life-course-outline-block`
- Import: `import { LifeCourseOutlineBlock } from '@/components/blocks/life-course-outline-block'`
- Category: life
- Preview route on the docs site: `/view/blocks/life-course-outline-block?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/life-course-outline-block.json

## Usage

With no props the block renders its sample data:

```tsx
import { LifeCourseOutlineBlock } from '@/components/blocks/life-course-outline-block'

export function Example() {
  return <LifeCourseOutlineBlock />
}
```

To keep the data in your own state or store, pass the value and its change callback (the callback also gets `eventDetails`; call `eventDetails.cancel()` to reject a change):

```tsx
import * as React from 'react'
import { LifeCourseOutlineBlock } from '@/components/blocks/life-course-outline-block'

type Props = React.ComponentProps<typeof LifeCourseOutlineBlock>

export function Example({ initialCompleted }: { initialCompleted: NonNullable<Props['completed']> }) {
  const [completed, setCompleted] = React.useState(initialCompleted)
  return (
    <LifeCourseOutlineBlock
      completed={completed}
      onCompletedChange={setCompleted}
    />
  )
}
```

## Props

### LifeCourseOutlineBlock

Also takes the props of [`<section>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/section). Narrowed as `Omit<React.ComponentProps<'section'>, 'title' \| 'onSelect' \| 'onSubmit' \| 'onChange'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'Photography basics'` | Course name |
| `subtitle?` | `string` | `'Theo Vance · 9 lessons'` | Teacher, length, or other facts |
| `icon?` | `React.ReactNode` | `<CameraIcon />` | Kubai icon shown in the player area |
| `chapters?` | `CourseChapter[]` | `DEFAULT_CHAPTERS` | Chapters with their lessons, in course order |
| `completed?` | `string[]` | — | Ids of the finished lessons; pass it together with onCompletedChange to control progress |
| `defaultCompleted?` | `string[]` | `['c1-1', 'c1-2', 'c1-3', 'c2-1']` | Lessons finished at first |
| `onCompletedChange?` | `(completed: string[], eventDetails: LifeCourseOutlineBlockChangeEventDetails) => void` | — | Called with the next finished lesson ids when a lesson is marked as finished |
| `onLessonSelect?` | `(lessonId: string) => void` | — | Called when a lesson is opened |
| `onLessonComplete?` | `(lessonId: string) => void` | — | Called when a lesson is marked as finished |

### Types

**`CourseChapter`**

| Field | Type | Required |
| --- | --- | --- |
| `id` | `string` | Yes |
| `title` | `string` | Yes |
| `lessons` | `CourseLesson[]` | Yes |

**`CourseLesson`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | — |
| `title` | `string` | Yes | — |
| `type` | `CourseLessonType` | Yes | — |
| `minutes` | `number` | Yes | Length in minutes |
| `locked` | `boolean` | No | Cannot be opened yet |

- `LifeCourseOutlineBlockChangeEventDetails` = `ChangeEventDetails<'item-press' \| 'none'>`
- `CourseLessonType` = `'video' \| 'reading' \| 'quiz'`

## Built from

- UI components: [accordion](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/accordion.md), [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [feature-icon](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/feature-icon.md), [progress](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/progress.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/controllable`, `@glaze/style`
- npm: `@phosphor-icons/react`, `cn`, `kubai-icons-react`
