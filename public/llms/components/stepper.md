# Stepper

> Horizontal or vertical step flow with summaries for completed steps.

- Install: `npx shadcn@latest add @glaze/stepper`
- Import from: `@/components/ui/stepper`
- Exports: `Stepper`, `StepperItem`, `StepperSeparator`, `StepperIndicator`, `StepperContent`, `StepperTitle`, `StepperDescription`, `StepperSummary`
- npm dependencies: `@phosphor-icons/react`, `cn`
- Registry dependencies: `@glaze/style`, `@glaze/tile`, `@glaze/tokens`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/stepper.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/stepper-demo.json

## Usage

```tsx
import {
  Stepper,
  StepperContent,
  StepperIndicator,
  StepperItem,
  StepperSeparator,
  StepperSummary,
  StepperTitle,
} from '@/components/ui/stepper'

export function Example() {
  return (
    <Stepper value={1} orientation="vertical">
      <StepperItem value={0}>
        <StepperSeparator />
        <StepperIndicator />
        <StepperContent>
          <StepperTitle>Choose region</StepperTitle>
          <StepperSummary>Shanghai</StepperSummary>
        </StepperContent>
      </StepperItem>
      <StepperItem value={1}>
        <StepperSeparator />
        <StepperIndicator />
        <StepperContent>
          <StepperTitle>Configure size</StepperTitle>
        </StepperContent>
      </StepperItem>
    </Stepper>
  )
}
```

## Examples

### Horizontal stepper

```tsx
import {
  Stepper,
  StepperContent,
  StepperDescription,
  StepperIndicator,
  StepperItem,
  StepperSeparator,
  StepperTitle,
} from '@/components/ui/stepper'

export function Example() {
  return (
    <Stepper value={1} orientation="horizontal">
      <StepperItem value={0}>
        <StepperIndicator />
        <StepperSeparator />
        <StepperContent>
          <StepperTitle>Upload data</StepperTitle>
          <StepperDescription>Import a CSV file</StepperDescription>
        </StepperContent>
      </StepperItem>
      <StepperItem value={1}>
        <StepperIndicator />
        <StepperSeparator />
        <StepperContent>
          <StepperTitle>Map fields</StepperTitle>
          <StepperDescription>Match target columns</StepperDescription>
        </StepperContent>
      </StepperItem>
      <StepperItem value={2}>
        <StepperIndicator />
        <StepperSeparator />
        <StepperContent>
          <StepperTitle>Validate</StepperTitle>
          <StepperDescription>Confirm import</StepperDescription>
        </StepperContent>
      </StepperItem>
    </Stepper>
  )
}
```

### Hue, custom indicator, and tile adaptation

Pass hue to set the accent color and render custom icon children inside StepperIndicator.

```tsx
import { CodeIcon, PulseIcon, ShieldCheckIcon } from '@phosphor-icons/react'
import {
  Stepper,
  StepperContent,
  StepperIndicator,
  StepperItem,
  StepperSeparator,
  StepperTitle,
} from '@/components/ui/stepper'

export function Example() {
  return (
    <Stepper value={1} orientation="horizontal" hue="mint">
      <StepperItem value={0}>
        <StepperIndicator><CodeIcon size={14} weight="bold" /></StepperIndicator>
        <StepperSeparator />
        <StepperContent><StepperTitle>Build image</StepperTitle></StepperContent>
      </StepperItem>
      <StepperItem value={1}>
        <StepperIndicator><ShieldCheckIcon size={14} weight="bold" /></StepperIndicator>
        <StepperSeparator />
        <StepperContent><StepperTitle>Security check</StepperTitle></StepperContent>
      </StepperItem>
      <StepperItem value={2}>
        <StepperIndicator><PulseIcon size={14} weight="bold" /></StepperIndicator>
        <StepperSeparator />
        <StepperContent><StepperTitle>Monitor rollout</StepperTitle></StepperContent>
      </StepperItem>
    </Stepper>
  )
}
```

## When to Use & Alternatives

- Multi-step wizards, approval pipelines, or import flows showing current step and completion status

| Alternative | When to Choose It Instead |
| --- | --- |
| [Timeline](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/timeline.md) | Historical event logs rather than workflow progress |
| [Tabs](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tabs.md) | Independent panels that can be visited in any order |
| [Questionnaire](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/questionnaire.md) | Each step is a question that collects an answer |

## API Reference

### Stepper

Also takes the props of [`<ol>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/ol).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `number` | — | Current step, starting at 0 |
| `orientation?` | `StepperOrientation` | `'horizontal'` | Orientation |
| `hue?` | `Hue` | — | Accent color |

### StepperItem

Also takes the props of [`<li>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/li). Narrowed as `Omit<React.ComponentProps<'li'>, 'value'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `number` | — | Position of the step, starting at 0 |

### StepperSeparator

Also takes the props of [`<span>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/span).

### StepperIndicator

Also takes the props of [`<span>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/span).

### StepperContent

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### StepperTitle

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### StepperDescription

Also takes the props of [`<p>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/p).

### StepperSummary

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### Types

**`StepperContextValue`**

| Field | Type | Required |
| --- | --- | --- |
| `value` | `number` | Yes |
| `orientation` | `StepperOrientation` | Yes |
| `hue` | `Hue` | No |

**`StepItemContextValue`**

| Field | Type | Required |
| --- | --- | --- |
| `value` | `number` | Yes |
| `status` | `StepStatus` | Yes |

- `StepperOrientation` = `'horizontal' \| 'vertical'`
- `StepStatus` = `'complete' \| 'active' \| 'pending'`

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-orientation` | Layout orientation (horizontal | vertical) |
| `data-status` | Step status (complete | active | pending) |
