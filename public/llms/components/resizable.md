# Resizable

> Split-pane layout with draggable resize handles.

- Install: `npx shadcn@latest add @glaze/resizable`
- Import from: `@/components/ui/resizable`
- Exports: `ResizablePanelGroup`, `ResizablePanel`, `ResizableHandle`, `ResizableSeparatorOverlay`, `useDefaultLayout`, `useGroupRef`, `usePanelRef`, `useParentGroup`, `useParentPanel`
- npm dependencies: `@phosphor-icons/react`, `cn`, `react-resizable-panels`
- Registry dependencies: `@glaze/style`, `@glaze/tokens`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/resizable.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/resizable-demo.json

## Usage

```tsx
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from '@/components/ui/resizable'

export function WorkspaceExample() {
  return (
    <div className="h-[340px] w-full overflow-hidden rounded-tile bg-glaze-n0">
      <ResizablePanelGroup orientation="horizontal">
        <ResizablePanel defaultSize="26%" minSize="18%" maxSize="42%">
          {/* File tree */}
        </ResizablePanel>
        <ResizableHandle withHandle />
        <ResizablePanel defaultSize="74%" minSize="40%">
          <ResizablePanelGroup orientation="vertical">
            <ResizablePanel defaultSize="66%" minSize="35%">
              {/* Editor */}
            </ResizablePanel>
            <ResizableHandle withHandle />
            <ResizablePanel defaultSize="34%" minSize="22%">
              {/* Terminal output */}
            </ResizablePanel>
          </ResizablePanelGroup>
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  )
}
```

## Examples

### Handle styles

variant accepts line, pill, or gap; hue sets the highlight color while dragging.

```tsx
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from '@/components/ui/resizable'
import { Tile } from '@/components/ui/tile'

export function GapTilesExample() {
  return (
    <div className="h-[210px] w-full">
      <ResizablePanelGroup orientation="horizontal">
        <ResizablePanel defaultSize="38%" minSize="22%">
          <Tile tone="accent" className="h-full min-h-0">Orders</Tile>
        </ResizablePanel>
        <ResizableHandle variant="gap" />
        <ResizablePanel defaultSize="62%" minSize="30%">
          <Tile tone="white" className="h-full min-h-0">Revenue</Tile>
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  )
}
```

### Vertical split

```tsx
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from '@/components/ui/resizable'

export function VerticalSplitExample() {
  return (
    <div className="h-[310px] w-full overflow-hidden rounded-tile bg-glaze-n0">
      <ResizablePanelGroup orientation="vertical">
        <ResizablePanel defaultSize="48%" minSize="26%">
          {/* SQL editor */}
        </ResizablePanel>
        <ResizableHandle withHandle />
        <ResizablePanel defaultSize="52%" minSize="26%">
          {/* Results table */}
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  )
}
```

### Collapsible panel

A collapsible panel dragged below minSize collapses to collapsedSize; use usePanelRef to collapse and expand it from code.

```tsx
import { Button } from '@/components/ui/button'
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
  useGroupRef,
  usePanelRef,
} from '@/components/ui/resizable'

export function CollapsibleExample() {
  const groupRef = useGroupRef()
  const sidebarRef = usePanelRef()

  return (
    <div className="flex flex-col gap-3">
      <div className="flex gap-2">
        <Button
          size="sm"
          variant="secondary"
          onClick={() =>
            sidebarRef.current?.isCollapsed()
              ? sidebarRef.current.expand()
              : sidebarRef.current?.collapse()
          }
        >
          Hide sidebar
        </Button>
        <Button
          size="sm"
          variant="ghost"
          onClick={() => groupRef.current?.setLayout({ nav: 28, content: 72 })}
        >
          Reset
        </Button>
      </div>
      <div className="h-[240px] overflow-hidden rounded-tile bg-glaze-n0">
        <ResizablePanelGroup groupRef={groupRef} orientation="horizontal">
          <ResizablePanel
            id="nav"
            panelRef={sidebarRef}
            defaultSize="28%"
            minSize="18%"
            maxSize="45%"
            collapsible
            collapsedSize="7%"
          >
            {/* Nav items */}
          </ResizablePanel>
          <ResizableHandle withHandle />
          <ResizablePanel id="content" defaultSize="72%" minSize="40%">
            {/* Main content */}
          </ResizablePanel>
        </ResizablePanelGroup>
      </div>
    </div>
  )
}
```

### Snap points

snapSizes sets the snap points; snapBehavior accepts on-drag or on-release.

```tsx
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from '@/components/ui/resizable'

export function SnapViewportExample() {
  return (
    <div className="h-[210px] overflow-hidden rounded-tile bg-glaze-n0">
      <ResizablePanelGroup orientation="horizontal" snapBehavior="on-drag">
        <ResizablePanel
          id="stage"
          defaultSize="55%"
          minSize="35%"
          maxSize="90%"
          snapSizes={['35%', '55%', '75%', '90%']}
        >
          {/* Preview */}
        </ResizablePanel>
        <ResizableHandle withHandle />
        <ResizablePanel id="backdrop" defaultSize="45%" minSize="10%">
          {/* Empty space */}
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  )
}
```

### Drag preview line

With resizePreviewMode="separator" and ResizableSeparatorOverlay, dragging moves only a preview line and the layout updates on release.

```tsx
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
  ResizableSeparatorOverlay,
} from '@/components/ui/resizable'

export function DeferredPreviewExample() {
  return (
    <div className="h-[200px] overflow-hidden rounded-tile bg-glaze-n0">
      <ResizablePanelGroup
        orientation="horizontal"
        resizePreviewMode="separator"
        onLayoutChanged={(layout, meta) => {
          if (meta.isUserInteraction) console.log('Committed:', layout)
        }}
      >
        <ResizableSeparatorOverlay className="w-1" />
        <ResizablePanel id="left" defaultSize="45%" minSize="25%">
          {/* Chart */}
        </ResizablePanel>
        <ResizableHandle withHandle />
        <ResizablePanel id="right" defaultSize="55%" minSize="25%">
          {/* Table */}
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  )
}
```

### Persisted layout

```tsx
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
  useDefaultLayout,
} from '@/components/ui/resizable'

export function PersistedLayoutExample() {
  const { defaultLayout, onLayoutChanged } = useDefaultLayout({
    id: 'my-dashboard-split',
    storage: typeof window !== 'undefined' ? window.localStorage : undefined,
  })

  return (
    <div className="h-[190px] overflow-hidden rounded-tile bg-glaze-n0">
      <ResizablePanelGroup
        orientation="horizontal"
        defaultLayout={defaultLayout}
        onLayoutChanged={onLayoutChanged}
      >
        <ResizablePanel id="colA" defaultSize="25%" minSize="15%" />
        <ResizableHandle variant="pill" />
        <ResizablePanel id="colB" defaultSize="50%" minSize="25%" />
        <ResizableHandle variant="pill" />
        <ResizablePanel id="colC" defaultSize="25%" minSize="15%" />
      </ResizablePanelGroup>
    </div>
  )
}
```

### Inbox

```tsx
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from '@/components/ui/resizable'

export function MailWorkbench() {
  return (
    <div className="h-[290px] overflow-hidden rounded-tile bg-glaze-n0">
      <ResizablePanelGroup orientation="horizontal">
        <ResizablePanel id="mail-list" defaultSize="38%" minSize="28%" maxSize="52%">
          {/* Message list */}
        </ResizablePanel>
        <ResizableHandle withHandle />
        <ResizablePanel id="mail-detail" defaultSize="62%" minSize="42%">
          {/* Message preview */}
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  )
}
```

### Locked handle and pixel sizes

Set disabled on ResizableHandle to lock it; panels also accept pixel values (e.g. defaultSize={180}).

```tsx
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from '@/components/ui/resizable'

export function DisabledAndPixelExample() {
  return (
    <div className="h-44 overflow-hidden rounded-tile bg-glaze-n0">
      <ResizablePanelGroup orientation="horizontal">
        <ResizablePanel id="fixed-nav" defaultSize={180} minSize={140} maxSize={240}>
          Locked
        </ResizablePanel>
        <ResizableHandle withHandle disabled />
        <ResizablePanel id="flex-main" minSize="30%">
          Workspace
        </ResizablePanel>
        <ResizableHandle withHandle />
        <ResizablePanel id="flex-side" defaultSize="30%" minSize="20%">
          Properties
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  )
}
```

## When to Use & Alternatives

- Workbenches, IDEs, split mail views, or log viewers where users drag handles to resize panes

| Alternative | When to Choose It Instead |
| --- | --- |
| [Grid](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/grid.md) | Responsive Bento card layouts without manual drag resizing |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `← / →` | Resize side-by-side panels with the handle focused |
| `↑ / ↓` | Resize stacked panels with the handle focused |
| `Home / End` | Move the handle to its minimum or maximum position |
| `Enter` | Collapse or restore the panel before the handle if it is collapsible |

## API Reference

### ResizablePanelGroup

Also takes the props of [react-resizable-panels GroupProps](https://github.com/bvaughn/react-resizable-panels#readme).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `orientation?` | `ResizableOrientation` | `'horizontal'` | Panel direction: horizontal (side by side) or vertical (stacked) |
| `className?` | `string` | — | Custom class name for the outer container |

### ResizablePanel

Also takes the props of [react-resizable-panels PanelProps](https://github.com/bvaughn/react-resizable-panels#readme).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `className?` | `string` | — | Class name for the panel content (react-resizable-panels v4 applies it to the inner flex child) |

### ResizableHandle

Also takes the props of [react-resizable-panels SeparatorProps](https://github.com/bvaughn/react-resizable-panels#readme).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `withHandle?` | `boolean` | `false` | Whether to show a pill handle with a grip icon in the middle of the separator |
| `variant?` | `ResizableHandleVariant` | `'line'` | Separator style: line (thin line), pill (soft pill track), gap (transparent gap, for separating cards) |
| `hue?` | `Hue` | `'accent'` | Accent color on hover, focus and drag |
| `className?` | `string` | — | Custom class name for the separator container |

### ResizableSeparatorOverlay

Also takes the props of [react-resizable-panels SeparatorOverlayProps](https://github.com/bvaughn/react-resizable-panels#readme).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `hue?` | `Hue` | `'accent'` | Accent color of the preview line |
| `className?` | `string` | — | Custom class name for the preview line |

### useDefaultLayout

Hook; see the examples above.

### useGroupRef

Hook; see the examples above.

### usePanelRef

Hook; see the examples above.

### useParentGroup

Hook; see the examples above.

### useParentPanel

Hook; see the examples above.

### Types

- `ResizableOrientation` = `Orientation`
- `ResizableHandleVariant` = `'line' \| 'pill' \| 'gap'`

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-orientation` | Panel group orientation (horizontal | vertical) |
| `data-variant` | Resize handle visual variant (line | pill | gap) |
| `data-separator` | Handle interaction state (inactive | hover | focus | active | disabled) |
| `data-separator-overlay` | Deferred preview line state (active | inactive) |

### CSS Variables

- `--glaze-resize-soft`
- `--glaze-resize-hover`
- `--glaze-resize-active`
- `--glaze-resize-ink`
