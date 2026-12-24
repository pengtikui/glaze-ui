# AiDiffReview

> Review and accept or reject AI-generated code patches hunk by hunk.

- Install: `npx shadcn@latest add @glaze/ai-diff-review`
- Import from: `@/components/ui/ai-diff-review`
- Exports: `AiDiffReview`, `AiDiffReviewHeader`, `AiDiffReviewHunk`, `AiDiffReviewHunkHeader`, `AiDiffReviewHunkTitle`, `AiDiffReviewHunkActions`, `AiDiffReviewReject`, `AiDiffReviewAccept`, `AiDiffReviewDecision`, `AiDiffReviewUndo`, `AiDiffReviewCode`, `AiDiffReviewActions`
- npm dependencies: `@base-ui/react`, `@phosphor-icons/react`, `cn`
- Registry dependencies: `@glaze/button`, `@glaze/controllable`, `@glaze/status-pill`, `@glaze/style`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/ai-diff-review.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/ai-diff-review-demo.json

## Usage

```tsx
import {
  AiDiffReview,
  AiDiffReviewCode,
  AiDiffReviewHeader,
  AiDiffReviewHunk,
  AiDiffReviewHunkActions,
  AiDiffReviewHunkHeader,
  AiDiffReviewHunkTitle,
} from '@/components/ui/ai-diff-review'

const patch = `  const rows = await db.orders.findMany({
-   where: { userId },
+   where: { userId, createdAt: { gte: since } },
+   orderBy: { createdAt: 'desc' },
    take: 20,
  })`

export function Example() {
  return (
    <AiDiffReview filePath="src/services/orders.ts" additions={2} deletions={1}>
      <AiDiffReviewHeader />
      <AiDiffReviewHunk>
        <AiDiffReviewHunkHeader>
          <AiDiffReviewHunkTitle>@@ -42,4 +42,6 @@</AiDiffReviewHunkTitle>
          <AiDiffReviewHunkActions />
        </AiDiffReviewHunkHeader>
        <AiDiffReviewCode diff={patch} />
      </AiDiffReviewHunk>
    </AiDiffReview>
  )
}
```

## Examples

### Multi-hunk review and batch actions

Render multiple controlled AiDiffReviewHunk blocks within one file alongside AiDiffReviewActions for bulk accept or reject.

```tsx
import * as React from 'react'
import { Button } from '@/components/ui/button'
import {
  AiDiffReview,
  AiDiffReviewActions,
  AiDiffReviewCode,
  AiDiffReviewHeader,
  AiDiffReviewHunk,
  AiDiffReviewHunkActions,
  AiDiffReviewHunkHeader,
  AiDiffReviewHunkTitle,
  type AiDiffDecision,
} from '@/components/ui/ai-diff-review'
import { HueTag } from '@/components/ui/hue-tag'

const hunk1 = `- const burstLimit = 40
+ const burstLimit = 120
+ const windowMs = 60_000`

const hunk2 = `  if (exceeded) {
-   return new Response('Too Many Requests', { status: 429 })
+   return new Response('Too Many Requests', {
+     status: 429,
+     headers: { 'Retry-After': '30' },
+   })
  }`

export function Example() {
  const [d1, setD1] = React.useState<AiDiffDecision>('accepted')
  const [d2, setD2] = React.useState<AiDiffDecision>('pending')

  return (
    <AiDiffReview filePath="src/api/rate-limit.ts" additions={5} deletions={2}>
      <AiDiffReviewHeader>
        <HueTag size="xs">2 changes</HueTag>
      </AiDiffReviewHeader>
      <AiDiffReviewHunk decision={d1} onDecisionChange={setD1}>
        <AiDiffReviewHunkHeader>
          <AiDiffReviewHunkTitle>@@ -12,4 +12,5 @@</AiDiffReviewHunkTitle>
          <AiDiffReviewHunkActions />
        </AiDiffReviewHunkHeader>
        <AiDiffReviewCode diff={hunk1} />
      </AiDiffReviewHunk>
      <AiDiffReviewHunk decision={d2} onDecisionChange={setD2}>
        <AiDiffReviewHunkHeader>
          <AiDiffReviewHunkTitle>@@ -38,3 +39,5 @@</AiDiffReviewHunkTitle>
          <AiDiffReviewHunkActions />
        </AiDiffReviewHunkHeader>
        <AiDiffReviewCode diff={hunk2} />
      </AiDiffReviewHunk>
      <AiDiffReviewActions>
        <Button size="sm" variant="secondary" onClick={() => { setD1('rejected'); setD2('rejected') }}>Reject all</Button>
        <Button size="sm" variant="primary" onClick={() => { setD1('accepted'); setD2('accepted') }}>Accept all</Button>
      </AiDiffReviewActions>
    </AiDiffReview>
  )
}
```

## When to Use & Alternatives

- Line-by-line additions/deletions across multi-file coding agent edits with per-file or global accept/reject

| Alternative | When to Choose It Instead |
| --- | --- |
| [AiCodeBlock](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/ai-code-block.md) | Read-only code snippets or terminal output without before/after diff review |
| [AiConfirmation](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/ai-confirmation.md) | Approving shell commands or API calls rather than file patches |

## API Reference

### AiDiffReview

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `filePath` | `string` | — | Path of the changed file |
| `additions?` | `number` | — | Number of added lines |
| `deletions?` | `number` | — | Number of removed lines |

### AiDiffReviewHeader

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### AiDiffReviewHunk

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `decision?` | `AiDiffDecision` | — | Current review state (controlled) |
| `defaultDecision?` | `AiDiffDecision` | `'pending'` | Initial review state (uncontrolled) |
| `onDecisionChange?` | `(decision: AiDiffDecision, eventDetails: AiDiffDecisionChangeEventDetails) => void` | — | Called when the change is accepted, rejected or reopened |

### AiDiffReviewHunkHeader

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### AiDiffReviewHunkTitle

Also takes the props of [`<span>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/span).

### AiDiffReviewHunkActions

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### AiDiffReviewReject

No props.

### AiDiffReviewAccept

No props.

### AiDiffReviewDecision

Also takes the props of [StatusPill](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-pill.md). Narrowed as `Omit<StatusPillProps, 'status'>`.

### AiDiffReviewUndo

No props.

### AiDiffReviewCode

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div). Narrowed as `Omit<React.ComponentProps<'div'>, 'children'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `diff` | `string` | — | Code in unified diff format (lines start with `+` / `-`) |

### AiDiffReviewActions

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### Types

**`AiDiffReviewContextValue`**

| Field | Type | Required |
| --- | --- | --- |
| `filePath` | `string` | Yes |
| `additions` | `number` | No |
| `deletions` | `number` | No |

**`HunkContextValue`**

| Field | Type | Required |
| --- | --- | --- |
| `decision` | `AiDiffDecision` | Yes |
| `decide` | `(decision: AiDiffDecision, event: React.SyntheticEvent) => void` | Yes |

- `AiDiffDecision` = `'pending' \| 'accepted' \| 'rejected'`
- `AiDiffDecisionChangeEventDetails` = `ChangeEventDetails<'trigger-press'>`

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-decision` | Hunk review decision (pending | accepted | rejected) |

### CSS Variables

- `--radius-inner`
