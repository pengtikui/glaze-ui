---
title: Icons
navLabel: Icons
description: UI icons and feature icons do different jobs — one is small and single-color, the other large, animated, and available in three styles.
order: 4
---

## Two Kinds of Icons

Look at what the icon does on screen first, then pick the library:

| | UI icons | Feature icons |
| --- | --- | --- |
| Where | Buttons, inputs, menus, table actions, list rows, inline status | Card heroes, feature entries, app icons, empty states, result pages |
| Look | Single color, follows the text | Layered, duotone, or line; one color drives every shade, with a motion on hover |
| Size | `14–20px` | `24px` and up |
| Library | One of Phosphor, Lucide, or Remix Icon | Kubai |
| Wrapper | Render directly, or wrap with [`<ItemIcon />`](/en/docs/components/item-icon) for a tinted box | [`<FeatureIcon />`](/en/docs/components/feature-icon) |

Search, preview, and copy icons from all four libraries on the [icons page](/en/icons).

## Choosing a UI Icon Library

The three look alike, so **use one per project**. Mixed stroke widths and corners never quite line up.

| | Phosphor | Lucide | Remix Icon |
| --- | --- | --- | --- |
| Package | `@phosphor-icons/react` | `lucide-react` | `@remixicon/react` |
| Good for | New projects; the default choice | Projects already on shadcn's default icons | Chinese platform logos, or paired line / fill icons |
| Default | `weight="regular"` | `strokeWidth={1.75}` | `RiXxxLine` |
| Selected | `weight="fill"` | `strokeWidth={2.25}` | `RiXxxFill` |
| License | MIT | ISC | Remix Icon License |

Glaze components use Phosphor internally. If you switch to Lucide or Remix, replace the icons in the component source too.

Lucide's default stroke of `2` is heavier than Glaze text. Set it once at the root:

```tsx
import { LucideProvider } from 'lucide-react'

<LucideProvider strokeWidth={1.75}>{children}</LucideProvider>
```

## Basic Usage

```tsx
import { Plus, ShieldCheck } from '@phosphor-icons/react'
import WalletIcon from 'kubai-icons-react/icons/wallet'
import { Button } from '@/components/ui/button'
import { FeatureIcon } from '@/components/ui/feature-icon'
import { ItemIcon } from '@/components/ui/item-icon'

export function Example() {
  return (
    <div className="flex items-center gap-3">
      <FeatureIcon icon={WalletIcon} hue="peach" size="lg" />

      <ItemIcon hue="mint" size="sm">
        <ShieldCheck size={16} weight="duotone" />
      </ItemIcon>

      <Button>
        <Plus size={16} weight="bold" />
        New
      </Button>
    </div>
  )
}
```

## Feature Icons

`FeatureIcon` takes a Kubai icon component and sets its color, size, and motion in both themes. Import icons one by one:

```tsx
import BellIcon from 'kubai-icons-react/icons/bell'
import BellPlusIcon from 'kubai-icons-react/icons/bell-plus' // with a badge
```

### Three Styles

Kubai icons come in three styles. The import path picks the style; `FeatureIcon` takes all of them the same way:

| | Layered | Duotone | Line |
| --- | --- | --- | --- |
| Import path | `kubai-icons-react/icons/*` | `kubai-icons-react/duotone/icons/*` | `kubai-icons-react/line/icons/*` |
| Look | Gradients and a soft shadow | One dark and one light flat tone | Strokes of even width |
| Where | The default: card heroes, empty states, result pages | Many icons on one screen: feature lists, settings groups | Dense pages that need a lighter icon |
| `variant` | `color` (default), `soft` | None | `outline` (default), `line-duo`, `fill`, `solid-tint` |
| `strokeWidth` | None | None | `2` by default |

```tsx
import WalletIcon from 'kubai-icons-react/icons/wallet'
import WalletDuotone from 'kubai-icons-react/duotone/icons/wallet'
import WalletLine from 'kubai-icons-react/line/icons/wallet'

<FeatureIcon icon={WalletIcon} hue="peach" />
<FeatureIcon icon={WalletDuotone} hue="peach" />
<FeatureIcon icon={WalletLine} hue="peach" variant="line-duo" strokeWidth={1.5} />
```

**Use one style per page.** Not every icon comes in all three: open an icon on the [icons page](/en/icons?set=kubai) to see its styles.

### Motion

With a backplate, hovering the backplate plays the motion; without one, hovering the icon does. To play it while a whole card is hovered, pass a controlled `hover`:

```tsx
const [hover, setHover] = React.useState(false)

<Tile onPointerEnter={() => setHover(true)} onPointerLeave={() => setHover(false)}>
  <FeatureIcon icon={BellIcon} hue="lilac" hover={hover} />
</Tile>

<FeatureIcon icon={BellIcon} trigger="none" />   {/* No motion */}
```

With "reduce motion" on, the icon jumps straight to its hold pose.

### Other Sources

When Kubai doesn't have the icon, pass a single-color icon element or one or two characters:

```tsx
<FeatureIcon icon={<CloudCheck weight="duotone" />} hue="aqua" />
<FeatureIcon icon={<RiWechatFill />} hue="mint" />
<FeatureIcon icon="GL" hue="rose" />
```

## Notes

- Keep feature icons out of buttons, menus, and tables, and never below `24px`.
- One feature icon per card at most; use UI icons everywhere else.
- Both components follow `hue` and adapt contrast inside pastel or dark `<Tile>` surfaces.
- Remix Icon's license does not allow using its icons in another icon library or as a trademark.
