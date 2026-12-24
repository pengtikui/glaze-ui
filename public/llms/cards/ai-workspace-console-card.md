# AiWorkspaceConsoleCard

> AI Code Workspace (F13) — Changed file tree · code/diff review · terminal output

- Install: `npx shadcn@latest add @glaze/ai-workspace-console-card`
- Import: `import { AiWorkspaceConsoleCard } from '@/components/cards/ai-workspace-console-card'`
- Size: `f` — full width in the 4-column `<Grid>`, min height auto
- Domain: ai
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/ai-workspace-console-card.json

## Usage

```tsx
import { AiWorkspaceConsoleCard } from '@/components/cards/ai-workspace-console-card'

export function Example() {
  return (
    <AiWorkspaceConsoleCard
      tree={[
        {
          path: 'src',
          name: 'src/api',
          type: 'folder',
          children: [
            { path: 'src/api/orders.ts', name: 'orders.ts', type: 'file', status: 'added' },
            { path: 'src/api/export.ts', name: 'export.ts', type: 'file', status: 'added' },
            { path: 'src/api/rate-limit.ts', name: 'rate-limit.ts', type: 'file', status: 'modified' },
          ],
        },
      ]}
      defaultPath="src/api/rate-limit.ts"
      terminalCommand="pnpm run typecheck && pnpm test"
      terminalOutput={'✓ 0 TypeScript diagnostics\n✓ 42/42 assertions passed in 1.18s'}
      files={{
        'src/api/orders.ts': {
          path: 'src/api/orders.ts',
          language: 'ts',
          code: `export async function listOrders(page = 1) {\n  return db.order.findMany({ skip: (page - 1) * 20, take: 20 })\n}`,
        },
        'src/api/export.ts': {
          path: 'src/api/export.ts',
          language: 'ts',
          code: `export async function exportOrders(month: string) {\n  const rows = await listOrders()\n  return toCsv(rows, month)\n}`,
        },
        'src/api/rate-limit.ts': {
          path: 'src/api/rate-limit.ts',
          language: 'diff',
          diff: true,
          code: `--- a/rate-limit.ts\n+++ b/rate-limit.ts\n- const LIMIT = 60\n+ const LIMIT = 120\n+ const WINDOW_MS = 60_000`,
        },
      }}
    />
  )
}
```

## Props

### AiWorkspaceConsoleCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'Code changes'` | Heading of the card |
| `subtitle?` | `string` | — | Line under the heading; omit to hide it |
| `tree` | `AiWorkspaceTreeNode[]` | — | Root nodes of the file tree |
| `files` | `Record<string, AiWorkspaceFileEntry>` | — | File contents keyed by the `path` of their tree node |
| `defaultPath` | `string` | — | Key in `files` of the file opened at first |
| `terminalCommand?` | `string` | — | Command shown in the terminal block; omit to hide the terminal and the tests-passed pill |
| `terminalOutput?` | `string` | — | Output shown under the command, lines separated by `\n` |
| `tone?` | `TileTone` | `'white'` | Card background |

### Types

**`AiWorkspaceTreeNode`**

| Field | Type | Required |
| --- | --- | --- |
| `path` | `string` | Yes |
| `name` | `string` | Yes |
| `type` | `'file' \| 'folder'` | Yes |
| `status` | `'added' \| 'modified' \| 'deleted'` | No |
| `children` | `AiWorkspaceTreeNode[]` | No |

**`AiWorkspaceFileEntry`**

| Field | Type | Required |
| --- | --- | --- |
| `path` | `string` | Yes |
| `language` | `string` | Yes |
| `code` | `string` | Yes |
| `diff` | `boolean` | No |

## Built from

- UI components: [ai-artifact](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/ai-artifact.md), [ai-code-block](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/ai-code-block.md), [copy-button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/copy-button.md), [hue-tag](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/hue-tag.md), [status-pill](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-pill.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md), [tree-view](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tree-view.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
