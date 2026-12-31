# GalleryShowcaseCard

> Gallery Showcase (L11) — 2×2 media tiles or interactive portfolio gallery

- Install: `npx shadcn@latest add @glaze/gallery-showcase-card`
- Import: `import { GalleryShowcaseCard } from '@/components/cards/gallery-showcase-card'`
- Sizes in the 4-column `<Grid>`: `t` 1 × 2, min height 416px; `l` 2 × 2, min height 416px (default); `f` full width, min height auto
- Domain: social
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/gallery-showcase-card.json

## Usage

```tsx
import { GalleryShowcaseCard } from '@/components/cards/gallery-showcase-card'
import { useToast } from '@/components/ui/toast'

export function Example() {
  const toast = useToast()
  return (
    <GalleryShowcaseCard
      tone="white"
      platform="figma"
      title="Linmo Studio"
      handle="@linmo.design"
      subtitle="28 files · 42K remixes"
      items={[
        { id: 'gs1', title: 'Admin UI Kit v2', subtitle: 'UI Kit', likes: 842, views: '18K', hue: 'periwinkle', artStyle: 'ui-grid' },
        { id: 'gs2', title: 'Color palettes', subtitle: 'Color', likes: 624, views: '12K', hue: 'rose', artStyle: 'palette' },
        { id: 'gs3', title: 'Budget app prototype', subtitle: 'iOS', likes: 519, views: '9.4K', hue: 'sky', artStyle: 'mobile-app' },
        { id: 'gs4', title: 'Typography guide', subtitle: 'Type', likes: 412, views: '7.8K', hue: 'mint', artStyle: 'typography' },
      ]}
      onFollowChange={(f) => toast({ title: f ? 'Following' : 'Unfollowed', status: 'normal' })}
      onSelect={(item) => toast({ title: `Preview: ${item.title}`, status: 'info' })}
    />
  )
}
```

## Props

### GalleryShowcaseCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Card title (album mode) or author/studio name (portfolio mode) |
| `subtitle?` | `string` | — | Subtitle or summary data, e.g. `482 photos` / `28 open files · 42K reuses` |
| `handle?` | `string` | — | Account handle (optional, portfolio mode) |
| `platform?` | `SocialPlatformId` | — | Design platform preset (renders the platform badge and follow button when passed) |
| `items` | `GalleryShowcaseItem[]` | — | Gallery or work items: up to four are shown, two in `t` |
| `following?` | `boolean` | — | Follow state (controlled) |
| `defaultFollowing?` | `boolean` | `false` | Default follow state |
| `onFollowChange?` | `(following: boolean) => void` | — | Called when follow is toggled |
| `onSelect?` | `(item: GalleryShowcaseItem) => void` | — | Called when a work or album is clicked |
| `onLikeChange?` | `(id: string, liked: boolean) => void` | — | Called when the like state changes |

### Types

**`GalleryShowcaseItem`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | Unique ID |
| `title` | `string` | Yes | Work or album title |
| `subtitle` | `string` | No | Count or category tag, e.g. `128 photos`, `UI Kit` |
| `hue` | `Hue` | Yes | Preview hue |
| `imageSrc` | `string` | No | Cover image URL (optional) |
| `artStyle` | `'ui-grid' \| 'mobile-app' \| 'palette' \| 'typography'` | No | Preview layout style (portfolio mode) |
| `likes` | `number` | No | Like count (shows the like/save bar when passed) |
| `views` | `string` | No | View count text |
| `href` | `string` | No | External link |

## Built from

- UI components: [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/motion`, `@glaze/social`, `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
