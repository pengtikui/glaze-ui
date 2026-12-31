# OnCallCard

> On-Call Rotation (W53) — Primary/backup responder avatars · handoff countdown · page button

- Install: `npx shadcn@latest add @glaze/on-call-card`
- Import: `import { OnCallCard } from '@/components/cards/on-call-card'`
- Sizes in the 4-column `<Grid>`: `w` 2 × 1, min height 200px (default); `f` full width, min height auto
- Domain: ops
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/on-call-card.json

## Usage

```tsx
import { OnCallCard } from '@/components/cards/on-call-card'
import { useToast } from '@/components/ui/toast'

export function Example() {
  const toast = useToast()
  return (
    <OnCallCard
      tone="white"
      team="Core infrastructure"
      scheduleName="APAC P1 rotation"
      primary={{
        name: 'Ryan Walsh',
        role: 'Primary · SRE',
        initials: 'R',
        hue: 'sky',
        status: 'normal',
      }}
      secondary={{
        name: 'Sara Quinn',
        initials: 'N',
        hue: 'mint',
      }}
      handoffIn="Handoff in 6 hr"
      onPage={() => toast({ title: 'Paged Ryan Walsh', status: 'warning' })}
    />
  )
}
```

## Props

### OnCallCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `team` | `string` | — | On-call team name |
| `scheduleName?` | `string` | — | Schedule name |
| `primary` | `OnCallPrimary` | — | Primary on-call info |
| `secondary?` | `OnCallSecondary` | — | Secondary on-call info |
| `handoffIn` | `string` | — | Time until next handoff (e.g. "Handoff in 6 hours") |
| `pageLabel?` | `string` | `'Page on-call'` | Page button text |
| `onPage?` | `() => void` | — | Called when the page on-call button is clicked |
| `tone?` | `TileTone` | `'white'` | Card background |

### Types

**`OnCallPrimary`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | `string` | Yes | Primary on-call name |
| `role` | `string` | Yes | Role or responsibility |
| `initials` | `string` | Yes | Initials shown without an avatar |
| `hue` | `Hue` | Yes | Avatar background |
| `avatarSrc` | `string` | No | Avatar image URL |
| `status` | `Status` | No | Current response status |

**`OnCallSecondary`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | `string` | Yes | Secondary on-call name |
| `initials` | `string` | Yes | Initials shown without an avatar |
| `hue` | `Hue` | Yes | Avatar background |
| `avatarSrc` | `string` | No | Avatar image URL |

## Built from

- UI components: [avatar](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/avatar.md), [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [hue-tag](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/hue-tag.md), [status-dot](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-dot.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
