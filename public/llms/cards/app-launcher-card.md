# AppLauncherCard

> App Launcher (W3) — 8-tile colorful app shortcut grid

- Install: `npx shadcn@latest add @glaze/app-launcher-card`
- Import: `import { AppLauncherCard } from '@/components/cards/app-launcher-card'`
- Sizes in the 4-column `<Grid>`: `s` 1 × 1, min height 200px; `w` 2 × 1, min height 200px (default); `f` full width, min height auto
- Domain: controls
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/app-launcher-card.json

## Usage

```tsx
import ActivityIcon from 'kubai-icons-react/icons/activity'
import CodeIcon from 'kubai-icons-react/icons/code'
import FileTextIcon from 'kubai-icons-react/icons/file-text'
import ImagesIcon from 'kubai-icons-react/icons/images'
import KanbanIcon from 'kubai-icons-react/icons/kanban'
import PenToolIcon from 'kubai-icons-react/icons/pen-tool'
import ShieldIcon from 'kubai-icons-react/icons/shield'
import TerminalIcon from 'kubai-icons-react/icons/terminal'
import { AppLauncherCard } from '@/components/cards/app-launcher-card'

export function Example() {
  return (
    <AppLauncherCard
      tone="white"
      title="Apps"
      summary="8 apps"
      apps={[
        { id: '1', name: 'Docs', icon: <FileTextIcon />, hue: 'sky' },
        { id: '2', name: 'Code', icon: <CodeIcon />, hue: 'periwinkle' },
        { id: '3', name: 'Boards', icon: <KanbanIcon />, hue: 'mint' },
        { id: '4', name: 'Monitoring', icon: <ActivityIcon />, hue: 'peach', count: 2 },
        { id: '5', name: 'Design', icon: <PenToolIcon />, hue: 'lilac' },
        { id: '6', name: 'Photos', icon: <ImagesIcon />, hue: 'rose' },
        { id: '7', name: 'Terminal', icon: <TerminalIcon />, hue: 'aqua' },
        { id: '8', name: 'Security', icon: <ShieldIcon />, hue: 'lemon' },
      ]}
    />
  )
}
```

## Props

### AppLauncherCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Heading of the card |
| `summary` | `string` | — | Short text at the right of the heading |
| `apps` | `AppLauncherItem[]` | — | Apps in the grid; only the first 8 are shown |
| `tone?` | `TileTone` | `'white'` | Card background |

### Types

**`AppLauncherItem`**

| Field | Type | Required |
| --- | --- | --- |
| `id` | `string` | Yes |
| `name` | `string` | Yes |
| `icon` | `React.ReactNode` | Yes |
| `hue` | `Hue` | Yes |
| `count` | `number` | No |
| `href` | `string` | No |
| `onClick` | `() => void` | No |

## Built from

- UI components: [feature-icon](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/feature-icon.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `cn`
