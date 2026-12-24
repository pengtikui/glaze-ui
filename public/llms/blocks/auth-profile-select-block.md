# AuthProfileSelectBlock

> Profile Picker — Choose a profile on a shared device and enter its PIN.

- Four-digit PIN checked when complete
- Locks for 30 seconds after three wrong tries
- Guest mode

- Install: `npx shadcn@latest add @glaze/auth-profile-select-block`
- Import: `import { AuthProfileSelectBlock } from '@/components/blocks/auth-profile-select-block'`
- Category: auth
- Preview route on the docs site: `/view/blocks/auth-profile-select-block?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/auth-profile-select-block.json

## Usage

With no props the block renders its sample data:

```tsx
import { AuthProfileSelectBlock } from '@/components/blocks/auth-profile-select-block'

export function Example() {
  return <AuthProfileSelectBlock />
}
```

## Props

### AuthProfileSelectBlock

Also takes the props of [Tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md). Narrowed as `Omit<TileProps, 'title' \| 'size' \| 'tone' \| 'render'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'Who’s here?'` | Heading shown while no profile is picked |
| `profiles?` | `AuthProfile[]` | `DEFAULT_PROFILES` | Profiles to choose from |
| `picture?` | `string` | `SCENES.night` | Fills the background |
| `hint?` | `string` | `'Sample PIN: 1234'` | Line below the PIN boxes, such as a hint |
| `maxAttempts?` | `number` | `3` | Wrong tries allowed before the PIN is locked for 30 seconds |
| `onVerify?` | `(profileId: string, pin: string) => boolean \| Promise<boolean>` | `(_, pin) => pin === '1234'` | Checks the PIN on your server; the sample accepts 1234 |
| `onSignIn?` | `(profileId: string) => void` | — | Called after the right PIN, or right away for a profile without one |
| `onGuest?` | `() => void` | — | Called when the guest button is pressed |

### Types

**`AuthProfile`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | Identifier passed to onVerify and onSignIn |
| `name` | `string` | Yes | — |
| `hue` | `Hue` | Yes | Avatar color when there is no picture |
| `picture` | `string` | No | Picture instead of the first letter |
| `open` | `boolean` | No | Signs in without asking for a PIN |

## Built from

- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [otp-field](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/otp-field.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/scenes`, `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`, `motion`
