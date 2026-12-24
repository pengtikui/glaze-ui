# OpsFeatureFlagsBlock

> Feature Flags — Flags and rollout by environment.

- Separate settings for production, staging, and development
- Adjust the rollout with a slider
- Search by name or key

- Install: `npx shadcn@latest add @glaze/ops-feature-flags-block`
- Import: `import { OpsFeatureFlagsBlock } from '@/components/blocks/ops-feature-flags-block'`
- Category: ops
- Preview route on the docs site: `/view/blocks/ops-feature-flags-block?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/ops-feature-flags-block.json

## Usage

With no props the block renders its sample data:

```tsx
import { OpsFeatureFlagsBlock } from '@/components/blocks/ops-feature-flags-block'

export function Example() {
  return <OpsFeatureFlagsBlock />
}
```

To keep the data in your own state or store, pass the value and its change callback (the callback also gets `eventDetails`; call `eventDetails.cancel()` to reject a change):

```tsx
import * as React from 'react'
import { OpsFeatureFlagsBlock, type FeatureFlagItem } from '@/components/blocks/ops-feature-flags-block'

export function Example({ initialFlags }: { initialFlags: FeatureFlagItem[] }) {
  const [flags, setFlags] = React.useState(initialFlags)
  return (
    <OpsFeatureFlagsBlock
      flags={flags}
      onFlagsChange={setFlags}
    />
  )
}
```

## Props

### OpsFeatureFlagsBlock

Also takes the props of [`<section>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/section). Narrowed as `Omit<React.ComponentProps<'section'>, 'title' \| 'onSelect' \| 'onSubmit' \| 'onChange'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'Feature flags'` | Heading above the list |
| `flags?` | `FeatureFlagItem[]` | — | Flags in the list; pass it together with onFlagsChange to control the list |
| `defaultFlags?` | `FeatureFlagItem[]` | `DEFAULT_FLAGS` | Flags the block starts with when it manages the list itself |
| `onFlagsChange?` | `(flags: FeatureFlagItem[], eventDetails: OpsFeatureFlagsBlockChangeEventDetails) => void` | — | Called with the next list when a flag is turned on or off, or its rollout changes |
| `environments?` | `{ value: string; label: string }[]` | `DEFAULT_ENVIRONMENTS` | Environments the flags are set for |
| `onFlagChange?` | `(id: string, environment: string, setting: FeatureFlagSetting) => void` | — | Called when a flag is turned on or off, or its rollout changes |

### Types

**`FeatureFlagItem`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | — |
| `name` | `string` | Yes | Name shown in the list |
| `flagKey` | `string` | Yes | Key used in code |
| `tag` | `{ label: string; hue: Hue }` | No | — |
| `updated` | `string` | Yes | Who changed it last and when |
| `settings` | `Record<string, FeatureFlagSetting>` | Yes | Setting per environment value |

**`FeatureFlagSetting`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `enabled` | `boolean` | Yes | — |
| `rollout` | `number` | Yes | Share of users who get the feature, 0–100 |

- `OpsFeatureFlagsBlockChangeEventDetails` = `ChangeEventDetails< 'input-change' \| 'track-press' \| 'drag' \| 'keyboard' \| 'none' >`

## Built from

- UI components: [empty-state](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/empty-state.md), [hue-tag](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/hue-tag.md), [input](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/input.md), [segmented-control](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/segmented-control.md), [slider](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/slider.md), [switch](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/switch.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/controllable`, `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`, `kubai-icons-react`
