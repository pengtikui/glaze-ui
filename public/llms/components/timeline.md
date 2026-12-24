# Timeline

> Vertical chronological event list.

- Install: `npx shadcn@latest add @glaze/timeline`
- Import from: `@/components/ui/timeline`
- Exports: `Timeline`, `TimelineItem`, `TimelineConnector`, `TimelineDot`, `TimelineContent`, `TimelineTitle`, `TimelineDescription`, `TimelineTime`
- npm dependencies: `cn`
- Registry dependencies: `@glaze/status-dot`, `@glaze/style`, `@glaze/tile`, `@glaze/tokens`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/timeline.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/timeline-demo.json

## Usage

```tsx
import {
  Timeline,
  TimelineConnector,
  TimelineContent,
  TimelineDescription,
  TimelineDot,
  TimelineItem,
  TimelineTime,
  TimelineTitle,
} from '@/components/ui/timeline'

export function Example() {
  return (
    <Timeline>
      <TimelineItem status="normal">
        <TimelineConnector />
        <TimelineDot />
        <TimelineContent>
          <TimelineTitle>Production release complete</TimelineTitle>
          <TimelineDescription>14 edge nodes switched to v2.5.0</TimelineDescription>
          <TimelineTime>10:24</TimelineTime>
        </TimelineContent>
      </TimelineItem>
    </Timeline>
  )
}
```

## Examples

### Icon dots, statuses, and custom colors

Put an icon inside TimelineDot for an icon dot; the dot color follows status.

```tsx
import { PulseIcon, ShieldCheckIcon, WarningCircleIcon } from '@phosphor-icons/react'
import {
  Timeline,
  TimelineConnector,
  TimelineContent,
  TimelineDescription,
  TimelineDot,
  TimelineItem,
  TimelineTime,
  TimelineTitle,
} from '@/components/ui/timeline'

export function Example() {
  return (
    <Timeline>
      <TimelineItem status="normal">
        <TimelineConnector />
        <TimelineDot><ShieldCheckIcon size={12} weight="bold" /></TimelineDot>
        <TimelineContent>
          <TimelineTitle>Security scan passed</TimelineTitle>
          <TimelineDescription>No high-severity vulnerabilities, image signed</TimelineDescription>
          <TimelineTime>11:05</TimelineTime>
        </TimelineContent>
      </TimelineItem>
      <TimelineItem status="error">
        <TimelineConnector />
        <TimelineDot><WarningCircleIcon size={12} weight="bold" /></TimelineDot>
        <TimelineContent>
          <TimelineTitle>Load test node over limit</TimelineTitle>
          <TimelineTime>10:42</TimelineTime>
        </TimelineContent>
      </TimelineItem>
      <TimelineItem status="info">
        <TimelineConnector />
        <TimelineDot><PulseIcon size={12} weight="bold" /></TimelineDot>
        <TimelineContent>
          <TimelineTitle>Switch traffic mirror</TimelineTitle>
          <TimelineTime>10:15</TimelineTime>
        </TimelineContent>
      </TimelineItem>
      <TimelineItem status="disabled">
        <TimelineConnector />
        <TimelineDot />
        <TimelineContent>
          <TimelineTitle>Old version retired</TimelineTitle>
          <TimelineTime>Yesterday</TimelineTime>
        </TimelineContent>
      </TimelineItem>
    </Timeline>
  )
}
```

### Dark tile adaptation

```tsx
import { Tile } from '@/components/ui/tile'
import {
  Timeline,
  TimelineConnector,
  TimelineContent,
  TimelineDescription,
  TimelineDot,
  TimelineItem,
  TimelineTime,
  TimelineTitle,
} from '@/components/ui/timeline'

export function Example() {
  return (
    <Tile tone="ink" className="p-5">
      <Timeline>
        <TimelineItem status="normal">
          <TimelineConnector />
          <TimelineDot />
          <TimelineContent>
            <TimelineTitle>Certificate auto-renewed</TimelineTitle>
            <TimelineDescription>New certificate valid until 2027-12-20</TimelineDescription>
            <TimelineTime>03:00</TimelineTime>
          </TimelineContent>
        </TimelineItem>
      </Timeline>
    </Tile>
  )
}
```

## When to Use & Alternatives

- Chronological feeds of past events: shipping updates, release history, ticket activity, or audit logs

| Alternative | When to Choose It Instead |
| --- | --- |
| [Stepper](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/stepper.md) | Guiding users sequentially through upcoming steps (wizards, checkout, imports) |
| [AiTraceWaterfall](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/ai-trace-waterfall.md) | Millisecond timeline bars for nested execution spans |

## API Reference

### Timeline

Also takes the props of [`<ol>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/ol).

### TimelineItem

Also takes the props of [`<li>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/li).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `status?` | `Status` | `'normal'` | Semantic status, passed to the default dot color |

### TimelineConnector

Also takes the props of [`<span>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/span).

### TimelineDot

Also takes the props of [`<span>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/span).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `status?` | `Status` | — | Overrides the semantic status of the parent TimelineItem |

### TimelineContent

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### TimelineTitle

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### TimelineDescription

Also takes the props of [`<p>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/p).

### TimelineTime

Also takes the props of [`<time>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/time).

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-status` | Event node status (normal | warning | error | info | disabled) |
