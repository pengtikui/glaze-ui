# WorkspaceCustomerProfileBlock

> Customer Profile — Contact details, open deals, and follow-ups.

- Copy contact details in one click
- Deal progress by stage
- New notes go straight to the timeline

- Install: `npx shadcn@latest add @glaze/workspace-customer-profile-block`
- Import: `import { WorkspaceCustomerProfileBlock } from '@/components/blocks/workspace-customer-profile-block'`
- Category: workspace
- Preview route on the docs site: `/view/blocks/workspace-customer-profile-block?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/workspace-customer-profile-block.json

## Usage

With no props the block renders its sample data:

```tsx
import { WorkspaceCustomerProfileBlock } from '@/components/blocks/workspace-customer-profile-block'

export function Example() {
  return <WorkspaceCustomerProfileBlock />
}
```

To keep the data in your own state or store, pass the value and its change callback (the callback also gets `eventDetails`; call `eventDetails.cancel()` to reject a change):

```tsx
import * as React from 'react'
import { WorkspaceCustomerProfileBlock, type CustomerActivity } from '@/components/blocks/workspace-customer-profile-block'

export function Example({ initialActivities }: { initialActivities: CustomerActivity[] }) {
  const [activities, setActivities] = React.useState(initialActivities)
  return (
    <WorkspaceCustomerProfileBlock
      activities={activities}
      onActivitiesChange={setActivities}
    />
  )
}
```

## Props

### WorkspaceCustomerProfileBlock

Also takes the props of [`<section>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/section). Narrowed as `Omit<React.ComponentProps<'section'>, 'title' \| 'onSelect' \| 'onSubmit' \| 'onChange'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `customer?` | `CustomerProfile` | `DEFAULT_CUSTOMER` | Person shown in the profile card, with tags and contact fields |
| `deals?` | `CustomerDeal[]` | `DEFAULT_DEALS` | Open deals of this customer |
| `activities?` | `CustomerActivity[]` | — | Activities, newest first; pass it together with onActivitiesChange to control the list |
| `defaultActivities?` | `CustomerActivity[]` | `DEFAULT_ACTIVITIES` | Activities the timeline starts with when it manages the list itself |
| `onActivitiesChange?` | `( activities: CustomerActivity[], eventDetails: WorkspaceCustomerProfileBlockChangeEventDetails, ) => void` | — | Called with the next timeline when a note is saved |
| `onNoteCreate?` | `(note: string) => void` | — | Called when a note is saved |
| `onContact?` | `(method: 'phone' \| 'email') => void` | — | Called when the call or mail button is clicked |

### Types

**`CustomerProfile`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | `string` | Yes | — |
| `hue` | `Hue` | Yes | Avatar color |
| `role` | `string` | Yes | Job title |
| `company` | `string` | Yes | — |
| `tags` | `{ label: string; hue: Hue }[]` | Yes | — |
| `fields` | `{ label: string; value: string; copy?: boolean }[]` | Yes | Contact and account details |

**`CustomerDeal`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | — |
| `name` | `string` | Yes | — |
| `amount` | `string` | Yes | Formatted amount |
| `stage` | `string` | Yes | Name of the current stage |
| `step` | `number` | Yes | Finished stages |
| `steps` | `number` | Yes | Stages in the pipeline |
| `closesAt` | `string` | Yes | Expected closing date |

**`CustomerActivity`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | — |
| `type` | `CustomerActivityType` | Yes | — |
| `title` | `string` | Yes | — |
| `detail` | `string` | No | — |
| `time` | `string` | Yes | Formatted time |

- `WorkspaceCustomerProfileBlockChangeEventDetails` = `ChangeEventDetails<'item-press' \| 'none'>`
- `CustomerActivityType` = `'call' \| 'email' \| 'meeting' \| 'note'`

## Built from

- UI components: [avatar](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/avatar.md), [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [hue-tag](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/hue-tag.md), [key-value-list](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/key-value-list.md), [progress](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/progress.md), [textarea](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/textarea.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md), [timeline](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/timeline.md)
- Styles and helpers: `@glaze/controllable`, `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
