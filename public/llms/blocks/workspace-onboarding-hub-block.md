# WorkspaceOnboardingHubBlock

> Team Onboarding & NPS Hub — Activation checklist, quick team poll, NPS sentiment score, and key workspace links.

- Checking off tasks updates overall activation progress live
- Displays team poll alongside NPS score distribution
- Pairs member overview with quick documentation shortcuts

- Install: `npx shadcn@latest add @glaze/workspace-onboarding-hub-block`
- Import: `import { WorkspaceOnboardingHubBlock } from '@/components/blocks/workspace-onboarding-hub-block'`
- Category: workspace
- Preview route on the docs site: `/view/blocks/workspace-onboarding-hub-block?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/workspace-onboarding-hub-block.json

## Usage

With no props the block renders its sample data:

```tsx
import { WorkspaceOnboardingHubBlock } from '@/components/blocks/workspace-onboarding-hub-block'

export function Example() {
  return <WorkspaceOnboardingHubBlock />
}
```

To keep the data in your own state or store, pass the value and its change callback (the callback also gets `eventDetails`; call `eventDetails.cancel()` to reject a change):

```tsx
import * as React from 'react'
import { WorkspaceOnboardingHubBlock } from '@/components/blocks/workspace-onboarding-hub-block'

type Props = React.ComponentProps<typeof WorkspaceOnboardingHubBlock>

export function Example({ initialSteps }: { initialSteps: NonNullable<Props['steps']> }) {
  const [steps, setSteps] = React.useState(initialSteps)
  return (
    <WorkspaceOnboardingHubBlock
      steps={steps}
      onStepsChange={setSteps}
    />
  )
}
```

## Props

### WorkspaceOnboardingHubBlock

Also takes the props of [`<section>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/section). Narrowed as `Omit<React.ComponentProps<'section'>, 'title' \| 'onSelect' \| 'onSubmit' \| 'onChange'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'Onboarding'` | Block title |
| `subtitle?` | `string` | — | Optional subtitle (data or status) |
| `steps?` | `OnboardingStep[]` | — | Onboarding steps in the checklist; pass it together with onStepsChange to control the list |
| `defaultSteps?` | `OnboardingStep[]` | `DEFAULT_STEPS` | Onboarding steps the checklist starts with when it manages the list itself |
| `onStepsChange?` | `(steps: OnboardingStep[], eventDetails: WorkspaceOnboardingHubBlockChangeEventDetails) => void` | — | Called with the next steps when one is checked or unchecked, or the checklist is reset |
| `pollQuestion?` | `string` | `DEFAULT_POLL_QUESTION` | Team survey poll question |
| `pollOptions?` | `PollOption[]` | `DEFAULT_POLL_OPTIONS` | Team survey poll options |
| `nps?` | `OnboardingNpsSummary` | `DEFAULT_NPS` | Team satisfaction NPS summary |
| `shortcuts?` | `OnboardingShortcutItem[]` | `DEFAULT_SHORTCUTS` | Shortcut entries |
| `members?` | `OnboardingMemberSummary` | `DEFAULT_MEMBERS` | New member overview data |
| `onStepToggle?` | `(id: string, completed: boolean) => void` | — | Called with the step id and its new state when a step is checked or unchecked |
| `onStepAction?` | `(id: string) => void` | — | Called with the step id when its action button is clicked |
| `onVote?` | `(optionId: string) => void` | — | Called with the option id when a poll option is picked or changed |
| `onSendReminder?` | `(pendingSteps: OnboardingStep[]) => void` | — | Called with the unfinished steps when the reminder button is clicked |
| `onShortcutSelect?` | `(shortcut: OnboardingShortcutItem) => void` | — | Called with the shortcut when its card is clicked |

### Types

**`OnboardingNpsSummary`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `title` | `string` | Yes | Card title |
| `score` | `number` | Yes | Net Promoter Score (-100 to 100) |
| `delta` | `string` | No | Change vs. previous period text |
| `deltaStatus` | `Status` | No | Status of the change pill |
| `responses` | `number` | Yes | Number of valid responses |
| `promoters` | `number` | Yes | Promoter share (0–100) |
| `passives` | `number` | Yes | Passive share (0–100) |
| `detractors` | `number` | Yes | Detractor share (0–100) |

**`OnboardingShortcutItem`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | Unique entry ID |
| `title` | `string` | Yes | Entry title |
| `subtitle` | `string` | Yes | Entry subtitle |
| `badge` | `string` | No | Bottom data label |
| `tone` | `TileTone` | Yes | Card background |
| `icon` | `React.ReactNode` | Yes | Icon (Glaze icon component or ReactNode) |

**`OnboardingMemberSummary`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `label` | `string` | Yes | Card label |
| `countLabel` | `string` | Yes | Headcount text |
| `description` | `string` | No | Additional note |
| `list` | `{ label: string; hue: Hue; src?: string }[]` | Yes | Member avatars |

- `WorkspaceOnboardingHubBlockChangeEventDetails` = `ChangeEventDetails<'item-press' \| 'none'>`

## Built from

- Cards: [members-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/members-card.md), [nps-score-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/nps-score-card.md), [onboarding-checklist-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/onboarding-checklist-card.md), [poll-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/poll-card.md), [quick-entry-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/quick-entry-card.md)
- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [confetti](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/confetti.md), [grid](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/grid.md), [status-pill](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-pill.md), [toast](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toast.md)
- Styles and helpers: `@glaze/controllable`, `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`, `kubai-icons-react`
