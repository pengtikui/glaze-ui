# SwitchCard

> Quick Switch (S11) — Icon · live Switch toggle

- Install: `npx shadcn@latest add @glaze/switch-card`
- Import: `import { SwitchCard } from '@/components/cards/switch-card'`
- Size: `s` — 1 × 1 in the 4-column `<Grid>`, min height 200px
- Domain: controls
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/switch-card.json

## Usage

```tsx
import * as React from 'react'
import DatabaseIcon from 'kubai-icons-react/icons/database'
import { SwitchCard } from '@/components/cards/switch-card'

export function Example() {
  const [demoSwitch, setDemoSwitch] = React.useState(false)
  return (
    <SwitchCard
      tone="white"
      title="Nightly backup"
      description={demoSwitch ? 'On · 03:00' : 'Paused'}
      checked={demoSwitch}
      onCheckedChange={setDemoSwitch}
      icon={<DatabaseIcon />}
      iconHue="mint"
    />
  )
}
```

## Props

### SwitchCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Name of the setting, also the accessible label of the switch |
| `description` | `string` | — | Line under the name |
| `checked?` | `boolean` | — | Whether the switch is on, for controlled use |
| `defaultChecked?` | `boolean` | `true` | Whether the switch is on at first, for uncontrolled use |
| `onCheckedChange?` | `(checked: boolean) => void` | — | Called with the new state when the switch is toggled |
| `icon?` | `React.ReactNode` | — | Icon above the text; a rotate icon when omitted |
| `iconHue?` | `Hue` | `'mint'` | Color of the icon and the switch |
| `tone?` | `TileTone` | `'white'` | Card background |

## Built from

- UI components: [feature-icon](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/feature-icon.md), [switch](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/switch.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/tokens`
- npm: `kubai-icons-react`
