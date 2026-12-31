# OtpVerifyCard

> Two-Factor Verify (W28) — 6-digit verification code input with live validation

- Install: `npx shadcn@latest add @glaze/otp-verify-card`
- Import: `import { OtpVerifyCard } from '@/components/cards/otp-verify-card'`
- Sizes in the 4-column `<Grid>`: `s` 1 × 1, min height 200px; `w` 2 × 1, min height 200px (default); `f` full width, min height auto
- Domain: controls
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/otp-verify-card.json

## Usage

```tsx
import { OtpVerifyCard } from '@/components/cards/otp-verify-card'
import { useToast } from '@/components/ui/toast'

export function Example() {
  const toast = useToast()
  return (
    <OtpVerifyCard
      tone="white"
      expectedCode="248910"
      onVerify={(_, ok) =>
        toast({
          title: ok ? 'Verified' : 'Wrong code. Try 248910',
          status: ok ? 'normal' : 'warning',
        })
      }
    />
  )
}
```

## Props

### OtpVerifyCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'Two-step verification'` | Heading of the card |
| `subtitle?` | `string` | `'Enter the 6-digit code from your authenticator app'` | Instruction under the heading |
| `expectedCode?` | `string` | — | Code accepted as correct, also shown on the card as a hint; any 6 digits pass when omitted |
| `iconHue?` | `Hue` | `'accent'` | Color of the shield icon |
| `tone?` | `TileTone` | `'white'` | Card background |
| `onVerify?` | `(code: string, ok: boolean) => void` | — | Called on submit with the entered code and whether it matched |

## Built from

- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [item-icon](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/item-icon.md), [otp-field](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/otp-field.md), [status-pill](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-pill.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
