# SslCertExpiryCard

> SSL Certificate (S37) — Domain · days left · auto-renew status · expiry bar

- Install: `npx shadcn@latest add @glaze/ssl-cert-expiry-card`
- Import: `import { SslCertExpiryCard } from '@/components/cards/ssl-cert-expiry-card'`
- Sizes in the 4-column `<Grid>`: `s` 1 × 1, min height 200px (default); `w` 2 × 1, min height 200px
- Domain: ops
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/ssl-cert-expiry-card.json

## Usage

```tsx
import { SslCertExpiryCard } from '@/components/cards/ssl-cert-expiry-card'

export function Example() {
  return (
    <SslCertExpiryCard
      tone="white"
      domain="api.qingyun.io"
      issuer="Let’s Encrypt"
      daysLeft={18}
      totalDays={90}
      expiresAt="2026-12-15"
      autoRenew
    />
  )
}
```

## Props

### SslCertExpiryCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `domain` | `string` | — | Domain the certificate covers |
| `issuer` | `string` | — | Issuer (e.g. "Let’s Encrypt") |
| `daysLeft` | `number` | — | Days of validity left |
| `totalDays?` | `number` | `90` | Total validity days, used for the progress bar ratio |
| `expiresAt` | `string` | — | Certificate expiry date (e.g. "2026-06-18") |
| `autoRenew?` | `boolean` | — | Whether auto-renewal is on; omit to hide the renewal tag |
| `status?` | `Status` | — | Certificate status; inferred from days left when not passed |
| `tone?` | `TileTone` | `'white'` | Card background |

## Built from

- UI components: [hue-tag](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/hue-tag.md), [progress](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/progress.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
