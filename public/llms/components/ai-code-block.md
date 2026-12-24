# AiCodeBlock

> Code block with diff highlighting and terminal output for AI responses.

- Install: `npx shadcn@latest add @glaze/ai-code-block`
- Import from: `@/components/ui/ai-code-block`
- Exports: `AiCodeBlock`, `AiCodeBlockHeader`, `AiCodeBlockTitle`, `AiCodeBlockActions`, `AiCodeBlockWrapButton`, `AiCodeBlockCopyButton`, `AiCodeBlockContent`, `AiTerminal`
- npm dependencies: `@base-ui/react`, `@phosphor-icons/react`, `cn`
- Registry dependencies: `@glaze/copy-button`, `@glaze/motion`, `@glaze/status-pill`, `@glaze/style`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/ai-code-block.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/ai-code-block-demo.json

## Usage

```tsx
import {
  AiCodeBlock,
  AiCodeBlockActions,
  AiCodeBlockContent,
  AiCodeBlockCopyButton,
  AiCodeBlockHeader,
  AiCodeBlockTitle,
  AiCodeBlockWrapButton,
  AiTerminal,
} from '@/components/ui/ai-code-block'

const DIFF = `--- a/skeleton.css
+++ b/skeleton.css
- .skeleton { opacity: 0.5; }
+ .skeleton {
+   animation: shimmer 2.2s linear infinite;
+ }`

export function Example() {
  return (
    <>
      <AiCodeBlock language="diff" diff code={DIFF}>
        <AiCodeBlockHeader>
          <AiCodeBlockTitle>src/styles/skeleton.css</AiCodeBlockTitle>
          <AiCodeBlockActions>
            <AiCodeBlockWrapButton />
            <AiCodeBlockCopyButton />
          </AiCodeBlockActions>
        </AiCodeBlockHeader>
        <AiCodeBlockContent className="max-h-60" />
      </AiCodeBlock>
      <AiTerminal
        command="pnpm run lint && pnpm test"
        output="✓ 18 test suites passed"
        status="success"
        exitCode={0}
        className="max-h-50"
      />
    </>
  )
}
```

## Examples

### Dark variant and terminal

Use variant="dark" for a dark background and status="running" to show an active cursor.

```tsx
import {
  AiCodeBlock,
  AiCodeBlockActions,
  AiCodeBlockContent,
  AiCodeBlockCopyButton,
  AiCodeBlockHeader,
  AiCodeBlockTitle,
  AiTerminal,
} from '@/components/ui/ai-code-block'

export function Example() {
  return (
    <div className="flex flex-col gap-3">
      <AiCodeBlock
        variant="dark"
        language="ts"
        code={"const result = await streamText({ model: google('gemini-3-pro') })"}
      >
        <AiCodeBlockHeader>
          <AiCodeBlockTitle>agent.ts</AiCodeBlockTitle>
          <AiCodeBlockActions>
            <AiCodeBlockCopyButton />
          </AiCodeBlockActions>
        </AiCodeBlockHeader>
        <AiCodeBlockContent />
      </AiCodeBlock>
      <AiTerminal command="pnpm test --watch" output="Running 18 test suites..." status="running" />
    </div>
  )
}
```

### Hidden line numbers and terminal error state

Set showLineNumbers={false} on AiCodeBlock to hide line numbers; AiTerminal supports status="error", exitCode, and custom cwd.

```tsx
import {
  AiCodeBlock,
  AiCodeBlockActions,
  AiCodeBlockContent,
  AiCodeBlockCopyButton,
  AiCodeBlockHeader,
  AiCodeBlockTitle,
  AiCodeBlockWrapButton,
  AiTerminal,
} from '@/components/ui/ai-code-block'

export function Example() {
  return (
    <div className="flex flex-col gap-3">
      <AiCodeBlock language="bash" showLineNumbers={false} code="curl https://api.example.com/health">
        <AiCodeBlockHeader>
          <AiCodeBlockTitle />
          <AiCodeBlockActions>
            <AiCodeBlockWrapButton />
            <AiCodeBlockCopyButton />
          </AiCodeBlockActions>
        </AiCodeBlockHeader>
        <AiCodeBlockContent />
      </AiCodeBlock>
      <AiTerminal
        cwd="~/services/order-api"
        command="pnpm run typecheck"
        output="error TS2339: Property 'tenantId' does not exist."
        status="error"
        exitCode={1}
      />
    </div>
  )
}
```

## When to Use & Alternatives

- Syntax-labeled code snippets and terminal output with one-click copy

| Alternative | When to Choose It Instead |
| --- | --- |
| [AiDiffReview](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/ai-diff-review.md) | Reviewing and approving line-level code changes |
| [JsonViewer](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/json-viewer.md) | Collapsible JSON tree inspection with JSONPath copy |

## API Reference

### AiCodeBlock

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `code` | `string` | — | Source code that is shown and copied |
| `language?` | `string` | `'tsx'` | Language name shown in the header |
| `showLineNumbers?` | `boolean` | `true` | Shows line numbers beside the code |
| `diff?` | `boolean` | `false` | Colors +/- lines as a unified diff |
| `variant?` | `'light' \| 'dark'` | `'light'` | light for white or pastel cards, dark for a dark terminal look |

### AiCodeBlockHeader

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### AiCodeBlockTitle

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### AiCodeBlockActions

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### AiCodeBlockWrapButton

Also takes the props of [`<button>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button).

### AiCodeBlockCopyButton

Also takes the props of [CopyButton](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/copy-button.md). Narrowed as `Omit<CopyButtonProps, 'value'>`.

### AiCodeBlockContent

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div). Narrowed as `Omit<React.ComponentProps<'div'>, 'children'>`.

### AiTerminal

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div). Narrowed as `Omit<React.ComponentProps<'div'>, 'children'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `command?` | `string` | — | Command shown after the $ prompt, also copied with the output |
| `output` | `string` | — | Text printed by the command |
| `status?` | `'running' \| 'success' \| 'error'` | `'success'` | Run state, shown as a pill in the title bar |
| `exitCode?` | `number` | — | Exit code shown in the status pill after the command ends |
| `cwd?` | `string` | `'~/projects/shop-web'` | Working directory shown in the title bar |

### Types

**`AiCodeBlockContextValue`**

| Field | Type | Required |
| --- | --- | --- |
| `code` | `string` | Yes |
| `language` | `string` | Yes |
| `showLineNumbers` | `boolean` | Yes |
| `diff` | `boolean` | Yes |
| `isDark` | `boolean` | Yes |
| `wrap` | `boolean` | Yes |
| `setWrap` | `React.Dispatch<React.SetStateAction<boolean>>` | Yes |

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-variant` | Code block surface theme (light | dark) |
| `data-status` | Terminal execution status (running | success | error) |

### CSS Variables

- `--radius-inner`
