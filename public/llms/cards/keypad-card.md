# KeypadCard

> Door Keypad (T39) — Code dots · number keys · opened and wrong states

- Install: `npx shadcn@latest add @glaze/keypad-card`
- Import: `import { KeypadCard } from '@/components/cards/keypad-card'`
- Size: `t` — 1 × 2 in the 4-column `<Grid>`, min height 416px
- Domain: controls
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/keypad-card.json

## Usage

```tsx
import { KeypadCard } from '@/components/cards/keypad-card'

export function Example() {
  return <KeypadCard name="Enter 1234" onSubmit={(code) => code === '1234'} />
}
```

## Props

### KeypadCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `string` | — | Place the code opens |
| `length?` | `number` | `4` | Digits to enter |
| `onSubmit?` | `(code: string) => boolean \| Promise<boolean>` | — | Checks a full code; resolve to true to open |

## Built from

- UI components: [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`
- npm: `@phosphor-icons/react`, `cn`
