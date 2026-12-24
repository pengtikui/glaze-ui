# AiArtifact

> Preview pane and checkpoints for AI-generated artifacts.

- Install: `npx shadcn@latest add @glaze/ai-artifact`
- Import from: `@/components/ui/ai-artifact`
- Exports: `AiArtifact`, `AiArtifactHeader`, `AiArtifactHeading`, `AiArtifactTitle`, `AiArtifactDescription`, `AiArtifactActions`, `AiArtifactViewToggle`, `AiArtifactContent`, `AiCheckpoint`, `AiCheckpointLabel`, `AiCheckpointTime`, `AiCheckpointRestore`
- npm dependencies: `@phosphor-icons/react`, `cn`
- Registry dependencies: `@glaze/controllable`, `@glaze/motion`, `@glaze/segmented-control`, `@glaze/style`, `@glaze/tokens`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/ai-artifact.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/ai-artifact-demo.json

## Usage

```tsx
import { SparkleIcon } from '@phosphor-icons/react'
import {
  AiArtifact,
  AiArtifactActions,
  AiArtifactContent,
  AiArtifactDescription,
  AiArtifactHeader,
  AiArtifactHeading,
  AiArtifactTitle,
  AiArtifactViewToggle,
  AiCheckpoint,
  AiCheckpointLabel,
  AiCheckpointRestore,
  AiCheckpointTime,
} from '@/components/ui/ai-artifact'
import {
  AiCodeBlock,
  AiCodeBlockActions,
  AiCodeBlockContent,
  AiCodeBlockCopyButton,
  AiCodeBlockHeader,
  AiCodeBlockTitle,
} from '@/components/ui/ai-code-block'
import { CopyButton } from '@/components/ui/copy-button'
import { Tile } from '@/components/ui/tile'

const source = `<Tile tone="accent" className="p-5">
  <span>Live inference throughput</span>
  <strong>118 tok/s</strong>
</Tile>`

export function Example() {
  return (
    <div className="flex flex-col gap-4">
      <AiArtifact defaultView="preview">
        <AiArtifactHeader>
          <AiArtifactHeading>
            <AiArtifactTitle badge="TSX">Throughput card</AiArtifactTitle>
            <AiArtifactDescription>Generated 2 min ago</AiArtifactDescription>
          </AiArtifactHeading>
          <AiArtifactActions>
            <AiArtifactViewToggle />
            <CopyButton value={source} />
          </AiArtifactActions>
        </AiArtifactHeader>
        <AiArtifactContent view="preview">
          <Tile tone="accent" className="min-h-28 p-5">
            <div className="flex items-center gap-1.5 text-xs font-medium">
              <SparkleIcon size={14} weight="duotone" />
              <span>Live inference throughput</span>
            </div>
            <span className="mt-2 font-glaze-display text-3xl font-bold">118 tok/s</span>
          </Tile>
        </AiArtifactContent>
        <AiArtifactContent view="code">
          <AiCodeBlock language="tsx" code={source}>
            <AiCodeBlockHeader>
              <AiCodeBlockTitle />
              <AiCodeBlockActions>
                <AiCodeBlockCopyButton />
              </AiCodeBlockActions>
            </AiCodeBlockHeader>
            <AiCodeBlockContent />
          </AiCodeBlock>
        </AiArtifactContent>
      </AiArtifact>
      <AiCheckpoint>
        <AiCheckpointLabel>Checkpoint #2 · Card generated</AiCheckpointLabel>
        <AiCheckpointTime>11:32</AiCheckpointTime>
        <AiCheckpointRestore />
      </AiCheckpoint>
    </div>
  )
}
```

## Examples

### With file tree

Compose with TreeView to list changed files associated with the artifact.

```tsx
import * as React from 'react'
import { FileCodeIcon } from '@phosphor-icons/react'
import { HueTag } from '@/components/ui/hue-tag'
import {
  TreeView,
  TreeViewItem,
  TreeViewItemContent,
  TreeViewItemTrigger,
} from '@/components/ui/tree-view'

export function Example() {
  const [selected, setSelected] = React.useState('src/services/auth/token.ts')
  return (
    <TreeView value={selected} onValueChange={setSelected} defaultExpanded={['src']}>
      <TreeViewItem value="src" branch>
        <TreeViewItemTrigger>src/services/auth</TreeViewItemTrigger>
        <TreeViewItemContent>
          <TreeViewItem value="src/services/auth/token.ts">
            <TreeViewItemTrigger icon={<FileCodeIcon size={14} weight="duotone" />}>
              <span className="font-glaze-mono">token.ts</span>
              <HueTag hue="mint" size="xs" className="ml-auto">A</HueTag>
            </TreeViewItemTrigger>
          </TreeViewItem>
        </TreeViewItemContent>
      </TreeViewItem>
    </TreeView>
  )
}
```

### Controlled view switching, custom hues, and checkpoints

Switch between preview and code with view and onViewChange; an AiCheckpoint without AiCheckpointRestore is read-only.

```tsx
import * as React from 'react'
import { FileCodeIcon } from '@phosphor-icons/react'
import {
  AiArtifact,
  AiArtifactActions,
  AiArtifactContent,
  AiArtifactDescription,
  AiArtifactHeader,
  AiArtifactHeading,
  AiArtifactTitle,
  AiArtifactViewToggle,
  AiCheckpoint,
  AiCheckpointLabel,
  AiCheckpointRestore,
  AiCheckpointTime,
} from '@/components/ui/ai-artifact'

export function Example() {
  const [view, setView] = React.useState<'preview' | 'code'>('preview')
  const [version, setVersion] = React.useState<'v1' | 'v2'>('v2')

  return (
    <div className="flex flex-col gap-3">
      <AiArtifact view={view} onViewChange={setView}>
        <AiArtifactHeader>
          <AiArtifactHeading icon={<FileCodeIcon size={16} />}>
            <AiArtifactTitle badge={version.toUpperCase()}>Order timeout monitor card</AiArtifactTitle>
            <AiArtifactDescription>Current view: {view}</AiArtifactDescription>
          </AiArtifactHeading>
          <AiArtifactActions>
            <AiArtifactViewToggle />
          </AiArtifactActions>
        </AiArtifactHeader>
        <AiArtifactContent view="preview">Preview ({version})</AiArtifactContent>
        <AiArtifactContent view="code">Code ({version})</AiArtifactContent>
      </AiArtifact>
      <AiCheckpoint>
        <AiCheckpointLabel>Checkpoint #1 · Initial version</AiCheckpointLabel>
        <AiCheckpointTime>11:20</AiCheckpointTime>
        <AiCheckpointRestore onClick={() => setVersion('v1')}>Restore v1</AiCheckpointRestore>
      </AiCheckpoint>
      <AiCheckpoint>
        <AiCheckpointLabel>Checkpoint #2 · Current version (read-only)</AiCheckpointLabel>
        <AiCheckpointTime>11:32</AiCheckpointTime>
      </AiCheckpoint>
    </div>
  )
}
```

## When to Use & Alternatives

- Dedicated container for generated deliverables (documents, components, HTML) with copy and preview/source switching

| Alternative | When to Choose It Instead |
| --- | --- |
| [AiCodeBlock](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/ai-code-block.md) | Short inline code block in chat without a separate artifact header or live preview |

## API Reference

### AiArtifact

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `hue?` | `Hue` | `'accent'` | Color of the file icon and the title badge |
| `view?` | `AiArtifactView` | — | Current view (controlled) |
| `defaultView?` | `AiArtifactView` | `'preview'` | Initial view when uncontrolled |
| `onViewChange?` | `(view: AiArtifactView, eventDetails: SegmentedControlChangeEventDetails) => void` | — | Called with the new view when the preview / source toggle changes |

### AiArtifactHeader

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### AiArtifactHeading

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `icon?` | `React.ReactNode` | — | Replaces the file icon on the left |

### AiArtifactTitle

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `badge?` | `React.ReactNode` | — | Small tag after the title, e.g. the file type |

### AiArtifactDescription

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### AiArtifactActions

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### AiArtifactViewToggle

Also takes the props of [SegmentedControl](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/segmented-control.md), `AiArtifactView` (this page). Narrowed as `Omit<SegmentedControlProps<AiArtifactView>, 'value' \| 'defaultValue' \| 'onValueChange'>`.

### AiArtifactContent

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `view?` | `AiArtifactView` | — | Shown only in the matching view; always shown when omitted |

### AiCheckpoint

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### AiCheckpointLabel

Also takes the props of [`<span>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/span).

### AiCheckpointTime

Also takes the props of [`<time>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/time).

### AiCheckpointRestore

Also takes the props of [`<button>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button).

### Types

**`AiArtifactContextValue`**

| Field | Type | Required |
| --- | --- | --- |
| `hue` | `Hue` | Yes |
| `view` | `AiArtifactView` | Yes |
| `setView` | `(view: AiArtifactView, eventDetails: SegmentedControlChangeEventDetails) => void` | Yes |

- `AiArtifactView` = `'preview' \| 'code'`

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-view` | Active view mode (preview | code) |

### CSS Variables

- `--radius-tile`
- `--radius-inner`
