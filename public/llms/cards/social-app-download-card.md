# SocialAppDownloadCard

> App Download (W35) — App icon · star rating · interactive install/download button

- Install: `npx shadcn@latest add @glaze/social-app-download-card`
- Import: `import { SocialAppDownloadCard } from '@/components/cards/social-app-download-card'`
- Sizes in the 4-column `<Grid>`: `s` 1 × 1, min height 200px; `w` 2 × 1, min height 200px (default); `f` full width, min height auto
- Domain: social
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/social-app-download-card.json

## Usage

```tsx
import { SocialAppDownloadCard } from '@/components/cards/social-app-download-card'
import { useToast } from '@/components/ui/toast'

export function Example() {
  const toast = useToast()
  return (
    <SocialAppDownloadCard
      store="appstore"
      appName="Jotly"
      tagline="Notes and to-dos"
      category="Productivity · Free"
      rating="4.9"
      reviewCount="3.2K ratings"
      versionInfo="v2.4 · 42 MB"
      devices={['iOS', 'macOS', 'iPadOS']}
      appIconHue="periwinkle"
      tone="white"
      onDownload={() => toast({ title: 'Opening App Store', status: 'normal' })}
    />
  )
}
```

## Props

### SocialAppDownloadCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `store?` | `'appstore' \| 'googleplay'` | `'appstore'` | App store channel: appstore or googleplay |
| `appName` | `string` | — | App name |
| `tagline?` | `string` | — | Developer or app subtitle |
| `category?` | `string` | — | App category tag, e.g. Productivity · Free; omit to hide it; not shown in `s` |
| `rating?` | `string` | — | Star rating, e.g. 4.9; omit to hide it |
| `reviewCount?` | `string` | — | Rating count text, e.g. 3.2K ratings; omit to hide it |
| `versionInfo?` | `string` | — | Version and size info, e.g. v2.4 · 42 MB; omit to hide it; not shown in `s` |
| `devices?` | `string[]` | `[]` | Supported platform tags, e.g. ['iOS', 'macOS', 'iPadOS']; omit to hide them; not shown in `s` |
| `appIconSrc?` | `string` | — | App icon URL (renders a pastel rounded app icon when not passed) |
| `appIconHue?` | `Hue` | `'sky'` | App icon background |
| `href?` | `string` | — | Store download link |
| `onDownload?` | `() => void` | — | Called when download is clicked |
| `tone?` | `TileTone` | `'white'` | Card tone |

## Built from

- UI components: [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/motion`, `@glaze/social`, `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
