# AiCodeReviewBlock

> Code Review — Go through AI changes one at a time, then merge.

- File tree
- Accept or reject each change
- Review progress

- Install: `npx shadcn@latest add @glaze/ai-code-review-block`
- Import: `import { AiCodeReviewBlock } from '@/components/blocks/ai-code-review-block'`
- Category: ai
- Preview route on the docs site: `/view/blocks/ai-code-review-block?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/ai-code-review-block.json

## Usage

With no props the block renders its sample data:

```tsx
import { AiCodeReviewBlock } from '@/components/blocks/ai-code-review-block'

export function Example() {
  return <AiCodeReviewBlock />
}
```

## Props

### AiCodeReviewBlock

Also takes the props of [`<section>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/section). Narrowed as `Omit<React.ComponentProps<'section'>, 'title'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'Fix cart rounding errors'` | Pull request title |
| `branch?` | `string` | `'fix/cart-total'` | Branch being merged |
| `base?` | `string` | `'main'` | Branch it goes into |
| `files?` | `ReviewFile[]` | `DEFAULT_FILES` | Changed files with the hunks to review |
| `decisions?` | `Record<string, AiDiffDecision>` | — | Decision per hunk id; pass it together with onDecisionsChange to control the review |
| `defaultDecisions?` | `Record<string, AiDiffDecision>` | `{}` | Decisions the review starts with when it keeps them itself |
| `onDecisionsChange?` | `(decisions: Record<string, AiDiffDecision>, eventDetails: AiCodeReviewBlockChangeEventDetails) => void` | — | Called with the next decisions when a hunk is accepted or rejected, or all are accepted |
| `onMerge?` | `(decisions: Record<string, AiDiffDecision>) => void` | — | Called with the decision on every change when merging |

### Types

**`ReviewFile`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `path` | `string` | Yes | Path from the repository root |
| `hunks` | `ReviewHunk[]` | Yes | Changes in this file, top to bottom |

**`ReviewHunk`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | Key of the hunk in `decisions`, unique across all files |
| `range` | `string` | Yes | Line range, such as `@@ -12,4 +12,6 @@` |
| `diff` | `string` | Yes | Unified diff; lines start with `+`, `-`, or a space |
| `note` | `string` | No | Reviewer's remark on the change |
| `risky` | `boolean` | No | Marks a remark that should be looked at first |

- `AiCodeReviewBlockChangeEventDetails` = `ChangeEventDetails<'item-press'>`

## Built from

- UI components: [ai-diff-review](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/ai-diff-review.md), [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [tree-view](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tree-view.md)
- Styles and helpers: `@glaze/controllable`, `@glaze/style`
- npm: `@phosphor-icons/react`, `cn`
