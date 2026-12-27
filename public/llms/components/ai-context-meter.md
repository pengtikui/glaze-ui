# AiContextMeter

> Context window token meter and model selector.

- Install: `npx shadcn@latest add @glaze/ai-context-meter`
- Import from: `@/components/ui/ai-context-meter`
- Exports: `AiContextMeter`, `AiContextMeterTrigger`, `AiContextMeterContent`, `AiContextMeterHeader`, `AiContextMeterBreakdown`, `AiContextMeterDetails`, `AiModelSelector`, `AiModelSelectorTrigger`, `AiModelSelectorContent`, `AiModelSelectorGroup`, `AiModelSelectorLabel`, `AiModelSelectorItem`
- npm dependencies: `@base-ui/react`, `@phosphor-icons/react`, `cn`
- Registry dependencies: `@glaze/motion`, `@glaze/style`, `@glaze/tokens`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/ai-context-meter.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/ai-context-meter-demo.json

## Usage

```tsx
import * as React from 'react'
import {
  AiContextMeter,
  AiContextMeterBreakdown,
  AiContextMeterContent,
  AiContextMeterDetails,
  AiContextMeterHeader,
  AiContextMeterTrigger,
  AiModelSelector,
  AiModelSelectorContent,
  AiModelSelectorGroup,
  AiModelSelectorItem,
  AiModelSelectorLabel,
  AiModelSelectorTrigger,
  type AiModelOption,
} from '@/components/ui/ai-context-meter'

const MODELS: AiModelOption[] = [
  { id: 'gemini-3-pro', name: 'Gemini 3 Pro', provider: 'Google', contextWindow: '1M', tag: 'Reasoning' },
  { id: 'gpt-5-mini', name: 'GPT-5 Mini', provider: 'OpenAI', contextWindow: '128k', tag: 'Fast' },
]

export function Example() {
  const [model, setModel] = React.useState('gemini-3-pro')
  const current = MODELS.find((m) => m.id === model)
  return (
    <>
      <AiModelSelector value={model} onValueChange={setModel}>
        <AiModelSelectorTrigger aria-label="Select model" hue={current?.hue}>{current?.name}</AiModelSelectorTrigger>
        <AiModelSelectorContent side="bottom">
          <AiModelSelectorGroup>
            <AiModelSelectorLabel>Select model</AiModelSelectorLabel>
            {MODELS.map((m) => (
              <AiModelSelectorItem key={m.id} model={m} />
            ))}
          </AiModelSelectorGroup>
        </AiModelSelectorContent>
      </AiModelSelector>
      <AiContextMeter usage={{ usedTokens: 64_200, maxTokens: 200_000, inputTokens: 24_800, outputTokens: 4_200 }}>
        <AiContextMeterTrigger />
        <AiContextMeterContent>
          <AiContextMeterHeader />
          <AiContextMeterBreakdown />
          <AiContextMeterDetails />
        </AiContextMeterContent>
      </AiContextMeter>
    </>
  )
}
```

## Examples

### Threshold colors, white surface, and model groups

Automatically switches to warning colors at 65% and 85% usage; pass surface="white" to Trigger on a gray page background.

```tsx
import {
  AiContextMeter,
  AiContextMeterBreakdown,
  AiContextMeterContent,
  AiContextMeterDetails,
  AiContextMeterHeader,
  AiContextMeterTrigger,
} from '@/components/ui/ai-context-meter'

export function Example() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <AiContextMeter usage={{ usedTokens: 64_000, maxTokens: 200_000 }}>
        <AiContextMeterTrigger surface="white" />
        <AiContextMeterContent side="bottom">
          <AiContextMeterHeader />
          <AiContextMeterBreakdown />
          <AiContextMeterDetails />
        </AiContextMeterContent>
      </AiContextMeter>
      <AiContextMeter usage={{ usedTokens: 146_000, maxTokens: 200_000 }}>
        <AiContextMeterTrigger surface="white" />
        <AiContextMeterContent side="bottom">
          <AiContextMeterHeader />
          <AiContextMeterBreakdown />
        </AiContextMeterContent>
      </AiContextMeter>
      <AiContextMeter usage={{ usedTokens: 184_000, maxTokens: 200_000, cachedTokens: 42_000 }}>
        <AiContextMeterTrigger surface="white" />
        <AiContextMeterContent side="bottom">
          <AiContextMeterHeader />
          <AiContextMeterBreakdown />
        </AiContextMeterContent>
      </AiContextMeter>
    </div>
  )
}
```

## When to Use & Alternatives

- Context-window token breakdown, cost estimate, and model switcher for an active conversation

| Alternative | When to Choose It Instead |
| --- | --- |
| [Meter](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/meter.md) | Generic storage or resource meter without token breakdown or model selection |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `↑ / ↓` | Open the model list, or move between models |
| `Enter` | Choose the highlighted model |

## API Reference

### AiContextMeter

Also takes the props of [Base UI Popover.Root](https://base-ui.com/react/components/popover.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `usage` | `AiContextUsage` | — | Token counts and estimated cost of the current context |

### AiContextMeterTrigger

Also takes the props of [Base UI Popover.Trigger](https://base-ui.com/react/components/popover.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `surface?` | `'soft' \| 'white'` | `'soft'` | soft for white backgrounds, white for light gray or pastel backgrounds |

### AiContextMeterContent

Also takes the props of [Base UI Popover.Popup](https://base-ui.com/react/components/popover.md), [Base UI Popover.Positioner](https://base-ui.com/react/components/popover.md). Narrowed as `React.ComponentProps<typeof BasePopover.Popup>, Pick<React.ComponentProps<typeof BasePopover.Positioner>, 'side' \| 'align' \| 'sideOffset'>`.

### AiContextMeterHeader

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### AiContextMeterBreakdown

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### AiContextMeterDetails

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### AiModelSelector

Also takes the props of [Base UI Select.Root](https://base-ui.com/react/components/select.md). Narrowed as `Omit< BaseSelect.Root.Props<string, false>, 'value' \| 'defaultValue' \| 'onValueChange' \| 'multiple' >`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value?` | `string` | — | The `id` of the chosen model (controlled) |
| `defaultValue?` | `string` | — | Initially chosen model (uncontrolled) |
| `onValueChange?` | `(value: string, eventDetails: AiModelSelectorChangeEventDetails) => void` | — | Called when another model is chosen |

### AiModelSelectorTrigger

Also takes the props of [Base UI Select.Trigger](https://base-ui.com/react/components/select.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `hue?` | `Hue` | `'accent'` | Color of the current model |
| `surface?` | `'soft' \| 'white'` | `'soft'` | Background: soft on white, white on gray or pastel backgrounds |

### AiModelSelectorContent

Also takes the props of [Base UI Select.Popup](https://base-ui.com/react/components/select.md), [Base UI Select.Positioner](https://base-ui.com/react/components/select.md). Narrowed as `React.ComponentProps<typeof BaseSelect.Popup>, Pick<React.ComponentProps<typeof BaseSelect.Positioner>, 'side' \| 'align' \| 'sideOffset'>`.

### AiModelSelectorGroup

Also takes the props of [Base UI Select.Group](https://base-ui.com/react/components/select.md).

### AiModelSelectorLabel

Also takes the props of [Base UI Select.GroupLabel](https://base-ui.com/react/components/select.md).

### AiModelSelectorItem

Also takes the props of [Base UI Select.Item](https://base-ui.com/react/components/select.md). Narrowed as `Omit<React.ComponentProps<typeof BaseSelect.Item>, 'value' \| 'children'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `model` | `AiModelOption` | — | Model shown by the item; its id is the select value |

### Types

**`AiContextUsage`**

| Field | Type | Required |
| --- | --- | --- |
| `usedTokens` | `number` | Yes |
| `maxTokens` | `number` | Yes |
| `inputTokens` | `number` | No |
| `outputTokens` | `number` | No |
| `cachedTokens` | `number` | No |
| `reasoningTokens` | `number` | No |
| `estimatedCost` | `string` | No |

**`AiContextMeterContextValue`**

| Field | Type | Required |
| --- | --- | --- |
| `usage` | `AiContextUsage` | Yes |
| `pct` | `number` | Yes |
| `ringColor` | `string` | Yes |

**`AiModelOption`**

| Field | Type | Required |
| --- | --- | --- |
| `id` | `string` | Yes |
| `name` | `string` | Yes |
| `provider` | `string` | Yes |
| `contextWindow` | `string` | No |
| `tag` | `string` | No |
| `hue` | `Hue` | No |
| `description` | `string` | No |

- `AiModelSelectorChangeEventDetails` = `BaseSelect.Root.ChangeEventDetails`

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-popup-open` | Present when the usage breakdown or model selector popover is open |
| `data-highlighted` | Present on the model under the pointer or keyboard highlight |
| `data-selected` | Present on the chosen model |

### CSS Variables

- `--transform-origin`
