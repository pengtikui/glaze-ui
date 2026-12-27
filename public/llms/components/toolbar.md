# Toolbar

> Horizontal bar of buttons, groups, and separators.

- Install: `npx shadcn@latest add @glaze/toolbar`
- Import from: `@/components/ui/toolbar`
- Exports: `Toolbar`, `ToolbarButton`, `ToolbarGroup`, `ToolbarSeparator`, `ToolbarLink`, `ToolbarInput`
- Built on: `@base-ui/react/toolbar` ([Base UI docs](https://base-ui.com/react/components/toolbar.md))
- npm dependencies: `@base-ui/react`, `cn`
- Registry dependencies: `@glaze/motion`, `@glaze/style`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/toolbar.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/toolbar-demo.json

## Usage

```tsx
import { TextBIcon, TextItalicIcon, TextUnderlineIcon } from '@phosphor-icons/react'
import { Toolbar, ToolbarButton, ToolbarGroup, ToolbarLink, ToolbarSeparator } from '@/components/ui/toolbar'

export function Example() {
  return (
    <Toolbar>
      <ToolbarGroup>
        <ToolbarButton aria-label="Bold"><TextBIcon size={16} weight="bold" /></ToolbarButton>
        <ToolbarButton aria-label="Italic"><TextItalicIcon size={16} weight="bold" /></ToolbarButton>
        <ToolbarButton aria-label="Underline"><TextUnderlineIcon size={16} weight="bold" /></ToolbarButton>
      </ToolbarGroup>
      <ToolbarSeparator />
      <ToolbarLink href="#docs">Help</ToolbarLink>
    </Toolbar>
  )
}
```

## Examples

### Editor toolbar

```tsx
import * as React from 'react'
import { TextBIcon, TextItalicIcon } from '@phosphor-icons/react'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { Toolbar, ToolbarSeparator } from '@/components/ui/toolbar'

const FONT_SIZES = [
  { value: '14', label: '14 px' },
  { value: '16', label: '16 px' },
]

export function Example() {
  const [formats, setFormats] = React.useState(['bold'])
  const [fontSize, setFontSize] = React.useState('14')
  return (
    <Toolbar>
      <ToggleGroup size="sm" multiple value={formats} onValueChange={setFormats} className="bg-transparent p-0">
        <ToggleGroupItem value="bold" aria-label="Bold"><TextBIcon size={15} /></ToggleGroupItem>
        <ToggleGroupItem value="italic" aria-label="Italic"><TextItalicIcon size={15} /></ToggleGroupItem>
      </ToggleGroup>
      <ToolbarSeparator />
      <Select items={FONT_SIZES} value={fontSize} onValueChange={(v) => v && setFontSize(v)}>
        <SelectTrigger aria-label="Font size" size="sm" surface="white" className="w-24">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {FONT_SIZES.map((o) => (
            <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>
          ))}
        </SelectContent>
      </Select>
    </Toolbar>
  )
}
```

### Groups and disabled items

```tsx
import { Toolbar, ToolbarButton, ToolbarGroup, ToolbarSeparator } from '@/components/ui/toolbar'

export function Example() {
  return (
    <Toolbar>
      <ToolbarGroup>
        <ToolbarButton>Undo</ToolbarButton>
        <ToolbarButton disabled>Redo</ToolbarButton>
      </ToolbarGroup>
      <ToolbarSeparator />
      <ToolbarGroup>
        <ToolbarButton>Format</ToolbarButton>
      </ToolbarGroup>
    </Toolbar>
  )
}
```

### Embedded input and vertical layout

Embed a search box with ToolbarInput and switch to a vertical toolbar with orientation="vertical".

```tsx
import { TextBIcon, TextItalicIcon, TextUnderlineIcon } from '@phosphor-icons/react'
import { Toolbar, ToolbarButton, ToolbarInput, ToolbarSeparator } from '@/components/ui/toolbar'

export function Example() {
  return (
    <div className="flex items-center gap-6">
      <Toolbar>
        <ToolbarInput placeholder="Filter logs…" className="w-40" />
        <ToolbarSeparator />
        <ToolbarButton>Refresh</ToolbarButton>
      </Toolbar>
      <Toolbar orientation="vertical" className="flex-col rounded-inner">
        <ToolbarButton aria-label="Bold"><TextBIcon size={15} /></ToolbarButton>
        <ToolbarButton aria-label="Italic"><TextItalicIcon size={15} /></ToolbarButton>
        <ToolbarButton aria-label="Underline"><TextUnderlineIcon size={15} /></ToolbarButton>
      </Toolbar>
    </div>
  )
}
```

## API Reference

### Toolbar

Also takes the props of [Base UI Toolbar.Root](https://base-ui.com/react/components/toolbar.md).

### ToolbarButton

Also takes the props of [Base UI Toolbar.Button](https://base-ui.com/react/components/toolbar.md).

### ToolbarGroup

Also takes the props of [Base UI Toolbar.Group](https://base-ui.com/react/components/toolbar.md).

### ToolbarSeparator

Also takes the props of [Base UI Toolbar.Separator](https://base-ui.com/react/components/toolbar.md).

### ToolbarLink

Also takes the props of [Base UI Toolbar.Link](https://base-ui.com/react/components/toolbar.md).

### ToolbarInput

Also takes the props of [Base UI Toolbar.Input](https://base-ui.com/react/components/toolbar.md).

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-orientation` | Layout orientation |
