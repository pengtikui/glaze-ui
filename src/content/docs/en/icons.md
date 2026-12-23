---
title: Icons
navLabel: Icons
description: Phosphor everywhere — small icons render directly, large icons go in FeatureIcon.
order: 4
---

## Which One to Use

Choose by the role the icon plays:

| | Small icons | Large icons |
| --- | --- | --- |
| Where | Buttons, inputs, menus, table actions, list rows, inline status | Card hero icons, feature entries, app icons, empty states, result pages |
| Icon size | `14–20px` | `24px` and up |
| Wrapper | Render directly, or wrap with [`<ItemIcon />`](/en/docs/components/item-icon) | [`<FeatureIcon />`](/en/docs/components/feature-icon) |

## Basic Usage

```tsx
import { Plus, ShieldCheck, Wallet } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { FeatureIcon } from '@/components/ui/feature-icon'
import { ItemIcon } from '@/components/ui/item-icon'

export function Example() {
  return (
    <div className="flex items-center gap-3">
      <FeatureIcon icon={<Wallet weight="duotone" />} hue="peach" size="lg" />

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

## Notes

- Both components follow `hue` and adapt contrast inside pastel or dark `<Tile>` surfaces.
- `FeatureIcon` also takes one or two characters: `<FeatureIcon icon="GL" hue="rose" />`.
- See full props on [FeatureIcon](/en/docs/components/feature-icon) and [ItemIcon](/en/docs/components/item-icon).
