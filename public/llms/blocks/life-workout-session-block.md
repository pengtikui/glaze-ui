# LifeWorkoutSessionBlock

> Workout Session — Log weight and reps set by set.

- Finishing a set starts the rest timer
- Live count of sets and total weight
- Add sets or change weights at any time

- Install: `npx shadcn@latest add @glaze/life-workout-session-block`
- Import: `import { LifeWorkoutSessionBlock } from '@/components/blocks/life-workout-session-block'`
- Category: life
- Preview route on the docs site: `/view/blocks/life-workout-session-block?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/life-workout-session-block.json

## Usage

With no props the block renders its sample data:

```tsx
import { LifeWorkoutSessionBlock } from '@/components/blocks/life-workout-session-block'

export function Example() {
  return <LifeWorkoutSessionBlock />
}
```

To keep the data in your own state or store, pass the value and its change callback (the callback also gets `eventDetails`; call `eventDetails.cancel()` to reject a change):

```tsx
import * as React from 'react'
import { LifeWorkoutSessionBlock, type WorkoutExercise } from '@/components/blocks/life-workout-session-block'

export function Example({ initialExercises }: { initialExercises: WorkoutExercise[] }) {
  const [exercises, setExercises] = React.useState(initialExercises)
  return (
    <LifeWorkoutSessionBlock
      exercises={exercises}
      onExercisesChange={setExercises}
    />
  )
}
```

## Props

### LifeWorkoutSessionBlock

Also takes the props of [`<section>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/section). Narrowed as `Omit<React.ComponentProps<'section'>, 'title' \| 'onSelect' \| 'onSubmit' \| 'onChange'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'Leg day'` | Workout name |
| `exercises?` | `WorkoutExercise[]` | — | Exercises and their sets; pass it together with onExercisesChange to control the list |
| `defaultExercises?` | `WorkoutExercise[]` | `DEFAULT_EXERCISES` | Exercises the session starts with when it manages the list itself |
| `onExercisesChange?` | `(exercises: WorkoutExercise[], eventDetails: LifeWorkoutSessionBlockChangeEventDetails) => void` | — | Called with the next exercises when a set is checked off, edited or added |
| `restSeconds?` | `number` | `90` | Rest after each set, in seconds |
| `onSetToggle?` | `(exerciseId: string, setIndex: number, done: boolean) => void` | — | Called with the exercise id, set index and new state when a set is checked or unchecked |
| `onFinish?` | `(volume: number) => void` | — | Called with the lifted volume in kg when the workout ends |

### Types

**`WorkoutExercise`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | — |
| `name` | `string` | Yes | — |
| `target` | `string` | Yes | Muscle group |
| `sets` | `WorkoutSet[]` | Yes | Planned sets, in the order they are done |

**`WorkoutSet`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `reps` | `number` | Yes | — |
| `weight` | `number` | Yes | Weight in kg |
| `done` | `boolean` | No | Whether the set is checked off |

- `LifeWorkoutSessionBlockChangeEventDetails` = `ChangeEventDetails<'item-press'>`

## Built from

- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [progress](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/progress.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/controllable`, `@glaze/style`
- npm: `@phosphor-icons/react`, `cn`
