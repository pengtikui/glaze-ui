---
title: Icons
navLabel: Icons
description: UI icons and feature icons do different jobs — one is small and single-color, the other large, animated, and available in three styles.
order: 4
---

## Two Kinds of Icons

Look at what the icon does on screen first, then pick the library:

| Feature | UI icons | Feature icons |
| --- | --- | --- |
| Where | Buttons, inputs, menus, table actions, list rows, inline status | Card heroes, feature entries, app icons, empty states, result pages |
| Look | Single color, follows the text | Layered, duotone, or line; one color drives every shade, with a motion on hover |
| Size | `14–20px` | `24px` and up |
| Library | One of Phosphor, Lucide, or Remix Icon | Kubai |
| Wrapper | Render directly, or wrap with [`<ItemIcon />`](/en/docs/components/item-icon) for a tinted box | [`<FeatureIcon />`](/en/docs/components/feature-icon) |

Search, preview, and copy icons from all four libraries on the [icons page](/en/icons).

## Choosing a UI Icon Library

The three look alike, so **use one per project**. Mixed stroke widths and corners never quite line up.

| Feature | Phosphor | Lucide | Remix Icon |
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
import { PlusIcon, ShieldCheckIcon } from '@phosphor-icons/react'
import WalletIcon from 'kubai-icons-react/icons/wallet'
import { Button } from '@/components/ui/button'
import { FeatureIcon } from '@/components/ui/feature-icon'
import { ItemIcon } from '@/components/ui/item-icon'

export function Example() {
  return (
    <div className="flex items-center gap-3">
      <FeatureIcon hue="peach" size="xl">
        <WalletIcon />
      </FeatureIcon>

      <ItemIcon hue="mint" size="sm">
        <ShieldCheckIcon weight="duotone" />
      </ItemIcon>

      <Button>
        <PlusIcon size={16} weight="bold" />
        New
      </Button>
    </div>
  )
}
```

## Feature Icons

Put the icon inside `FeatureIcon`, which sets its color and size in both themes. Settings such as `variant` and `trigger` go on the icon itself. Import icons one by one:

```tsx
import BellIcon from 'kubai-icons-react/icons/bell'
import BellPlusIcon from 'kubai-icons-react/icons/bell-plus' // with a badge
```

### Three Styles

Kubai icons come in three styles. The import path picks the style; `FeatureIcon` takes all of them the same way:

| Feature | Layered | Duotone | Line |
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

<FeatureIcon hue="peach"><WalletIcon /></FeatureIcon>
<FeatureIcon hue="peach"><WalletDuotone /></FeatureIcon>
<FeatureIcon hue="peach"><WalletLine variant="line-duo" strokeWidth={1.5} /></FeatureIcon>
```

**Use one style per page.** Not every icon comes in all three: open an icon on the [icons page](/en/icons?set=kubai) to see its styles.

### Motion

With a backplate, hovering the backplate plays the motion; without one, hovering the icon does. To play it while a whole card is hovered, add `data-kubai-trigger` to the card and `trigger="parent"` to the icon:

```tsx
<Tile data-kubai-trigger="">
  <FeatureIcon hue="lilac"><BellIcon trigger="parent" /></FeatureIcon>
</Tile>

{/* Controlled by state */}
<FeatureIcon hue="lilac"><BellIcon hover={active} /></FeatureIcon>

{/* No motion */}
<FeatureIcon><BellIcon trigger="none" /></FeatureIcon>
```

With "reduce motion" on, the icon jumps straight to its hold pose.

### Other Sources

When Kubai doesn't have the icon, use a single-color icon or one or two characters:

```tsx
<FeatureIcon hue="aqua"><CloudCheck weight="duotone" /></FeatureIcon>
<FeatureIcon hue="mint"><RiWechatFill /></FeatureIcon>
<FeatureIcon hue="rose">GL</FeatureIcon>
```

## Notes

- Keep feature icons out of buttons, menus, and tables, and never below `24px`.
- One feature icon per card at most; use UI icons everywhere else.
- Both components share one `size` scale: `sm` 32px and `md` 40px, plus `lg` 48px, `xl` 64px, and `2xl` 80px on `FeatureIcon`. The icon scales along, so it needs no `size` of its own.
- Both components follow `hue` and adapt contrast inside pastel or dark `<Tile>` surfaces.
- Remix Icon's license does not allow using its icons in another icon library or as a trademark.
