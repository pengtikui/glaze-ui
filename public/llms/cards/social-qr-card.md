# SocialQrCard

> QR Contact (S31) — Brand badge · adaptive dot QR code · one-click handle copy

- Install: `npx shadcn@latest add @glaze/social-qr-card`
- Import: `import { SocialQrCard } from '@/components/cards/social-qr-card'`
- Sizes in the 4-column `<Grid>`: `s` 1 × 1, min height 200px (default); `t` 1 × 2, min height 416px
- Domain: social
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/social-qr-card.json

## Usage

```tsx
import { SocialQrCard } from '@/components/cards/social-qr-card'
import { useToast } from '@/components/ui/toast'

export function Example() {
  const toast = useToast()
  return (
    <SocialQrCard
      platform="wechat"
      title="Add me on WeChat"
      handle="linmo_studio"
      tone="mint"
      onCopy={(id) => toast({ title: 'WeChat ID copied', description: id, status: 'normal' })}
    />
  )
}
```

## Props

### SocialQrCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `platform?` | `SocialPlatformId` | `'wechat'` | Social platform preset (e.g. wechat, wechat-mp, xiaohongshu, bilibili, telegram) |
| `title?` | `string` | — | Title (defaults to the platform name + card) |
| `handle` | `string` | — | Account, WeChat ID or short profile link |
| `hint?` | `string` | — | Extra info under the account (optional) |
| `value?` | `string` | `handle` | Text or link in the QR code, such as a profile URL; the account by default |
| `qrImageSrc?` | `string` | — | Image of an official QR code, for platforms that only accept their own |
| `onCopy?` | `(handle: string) => void` | — | Called when the account is copied |
| `tone?` | `TileTone` | `'mint'` | Card tone |

## Built from

- UI components: [copy-button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/copy-button.md), [qr-code](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/qr-code.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/social`, `@glaze/style`, `@glaze/tokens`
- npm: `cn`
