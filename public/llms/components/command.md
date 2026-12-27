# Command

> A palette for finding pages and running commands.

- Install: `npx shadcn@latest add @glaze/command`
- Import from: `@/components/ui/command`
- Exports: `Command`, `CommandDialog`, `CommandDialogTrigger`, `CommandDialogContent`, `CommandDialogTitle`, `CommandDialogDescription`, `CommandDialogClose`, `CommandInput`, `CommandList`, `CommandEmpty`, `CommandLoading`, `CommandGroup`, `CommandSeparator`, `CommandItem`, `CommandShortcut`, `CommandFooter`
- npm dependencies: `@base-ui/react`, `@phosphor-icons/react`, `cmdk`, `cn`
- Registry dependencies: `@glaze/kbd`, `@glaze/motion`, `@glaze/style`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/command.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/command-demo.json

## Usage

```tsx
import { FolderPlusIcon, GearIcon, SparkleIcon } from '@phosphor-icons/react'
import {
  Command,
  CommandEmpty,
  CommandFooter,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from '@/components/ui/command'

export function Example() {
  return (
    <Command className="max-w-md">
      <CommandInput placeholder="Search commands or pages" />
      <CommandList>
        <CommandEmpty>No matching commands</CommandEmpty>
        <CommandGroup heading="Quick actions">
          <CommandItem onSelect={() => console.log('new')}>
            <FolderPlusIcon size={16} />
            <span>New project</span>
            <CommandShortcut>⌘N</CommandShortcut>
          </CommandItem>
          <CommandItem onSelect={() => console.log('ai')}>
            <SparkleIcon size={16} />
            <span>Open AI assistant</span>
            <CommandShortcut>⌘J</CommandShortcut>
          </CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Settings">
          <CommandItem onSelect={() => console.log('settings')}>
            <GearIcon size={16} />
            <span>Preferences</span>
            <CommandShortcut>⌘,</CommandShortcut>
          </CommandItem>
        </CommandGroup>
      </CommandList>
      <CommandFooter>
        <span>↑↓ Select · Enter to run</span>
      </CommandFooter>
    </Command>
  )
}
```

## Examples

### Command dialog

Use the button to open this dialog. On this site, ⌘K / Ctrl+K opens site search.

```tsx
import * as React from 'react'
import { Button } from '@/components/ui/button'
import {
  Command,
  CommandDialog,
  CommandDialogContent,
  CommandDialogTitle,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandShortcut,
} from '@/components/ui/command'

export function Example() {
  const [open, setOpen] = React.useState(false)
  return (
    <>
      <Button onClick={() => setOpen(true)}>Command palette</Button>
      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandDialogContent>
          <CommandDialogTitle>Command palette</CommandDialogTitle>
          <Command loop>
            <CommandInput autoFocus placeholder="Search pages or actions" />
            <CommandList>
              <CommandEmpty>No matching results</CommandEmpty>
              <CommandGroup heading="Go to">
                <CommandItem onSelect={() => setOpen(false)}>
                  <span>Open projects</span>
                  <CommandShortcut>G C</CommandShortcut>
                </CommandItem>
              </CommandGroup>
            </CommandList>
          </Command>
        </CommandDialogContent>
      </CommandDialog>
    </>
  )
}
```

### Async loading and soft surface

Use surface="soft" inside white tiles; set shouldFilter={false} for remote search alongside CommandLoading.

```tsx
import * as React from 'react'
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandLoading,
} from '@/components/ui/command'

export function Example() {
  const [query, setQuery] = React.useState('')
  const [loading, setLoading] = React.useState(false)
  const [results, setResults] = React.useState(['cn-sh-gateway-01', 'cn-bj-worker-04'])

  React.useEffect(() => {
    setLoading(true)
    const timer = window.setTimeout(() => {
      const all = ['cn-sh-gateway-01', 'cn-bj-worker-04', 'ap-sg-edge-02']
      setResults(query ? all.filter((n) => n.includes(query)) : all)
      setLoading(false)
    }, 300)
    return () => window.clearTimeout(timer)
  }, [query])

  return (
    <Command surface="soft" shouldFilter={false} className="max-w-md">
      <CommandInput value={query} onValueChange={setQuery} placeholder="Search nodes remotely…" />
      {loading && <CommandLoading>Querying cluster nodes…</CommandLoading>}
      <CommandList aria-busy={loading}>
        {!loading && results.length === 0 && <CommandEmpty>No matching nodes</CommandEmpty>}
        {!loading && results.length > 0 && (
          <CommandGroup heading="Online nodes">
            {results.map((node) => (
              <CommandItem key={node} value={node}>{node}</CommandItem>
            ))}
          </CommandGroup>
        )}
      </CommandList>
    </Command>
  )
}
```

## When to Use & Alternatives

- Search pages, navigate, and run commands from one palette
- CommandShortcut displays the key combination. Bind the shortcut in your app

| Alternative | When to Choose It Instead |
| --- | --- |
| [Combobox](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/combobox.md) | Dropdown search for a single form field |
| [Menu](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/menu.md) | One group of actions behind a single button, not a search across pages |
| [TriggerMenu](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/trigger-menu.md) | Picking a command by typing / inside a text field |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `⌘K / Ctrl+K` | Bind this shortcut in your app to open CommandDialog |
| `↑ / ↓` | Move between matching commands |
| `Enter` | Run the highlighted command |
| `Esc` | Dismiss CommandDialog |

## API Reference

### Command

Also takes the props of [cmdk Command](https://github.com/pacocoursey/cmdk#readme).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `surface?` | `'white' \| 'soft'` | `'white'` | Background: white on the page background, soft inside a white card |

### CommandDialog

No props.

### CommandDialogTrigger

Also takes the props of [Base UI Dialog.Trigger](https://base-ui.com/react/components/dialog.md).

### CommandDialogContent

Also takes the props of [Base UI Dialog.Popup](https://base-ui.com/react/components/dialog.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `showCloseButton?` | `boolean` | `true` | Close button in the top-right corner |

### CommandDialogTitle

Also takes the props of [Base UI Dialog.Title](https://base-ui.com/react/components/dialog.md).

### CommandDialogDescription

Also takes the props of [Base UI Dialog.Description](https://base-ui.com/react/components/dialog.md).

### CommandDialogClose

Also takes the props of [Base UI Dialog.Close](https://base-ui.com/react/components/dialog.md).

### CommandInput

Also takes the props of [cmdk Command.Input](https://github.com/pacocoursey/cmdk#readme).

### CommandList

Also takes the props of [cmdk Command.List](https://github.com/pacocoursey/cmdk#readme).

### CommandEmpty

Also takes the props of [cmdk Command.Empty](https://github.com/pacocoursey/cmdk#readme).

### CommandLoading

Also takes the props of [cmdk Command.Loading](https://github.com/pacocoursey/cmdk#readme).

### CommandGroup

Also takes the props of [cmdk Command.Group](https://github.com/pacocoursey/cmdk#readme).

### CommandSeparator

Also takes the props of [cmdk Command.Separator](https://github.com/pacocoursey/cmdk#readme).

### CommandItem

Also takes the props of [cmdk Command.Item](https://github.com/pacocoursey/cmdk#readme).

### CommandShortcut

No props.

### CommandFooter

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-selected` | Present on the highlighted command item (cmdk) |
| `data-disabled` | Present on disabled command items |
| `data-open` | Present when CommandDialog is open |

### CSS Variables

- `--radius-tile`
- `--glaze-dur-base`
- `--glaze-dur-modal-exit`
