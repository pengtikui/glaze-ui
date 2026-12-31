# DiskPartitionsCard

> Disk Partitions (T8) — Per-volume Meters · mount paths

- Install: `npx shadcn@latest add @glaze/disk-partitions-card`
- Import: `import { DiskPartitionsCard } from '@/components/cards/disk-partitions-card'`
- Sizes in the 4-column `<Grid>`: `t` 1 × 2, min height 416px (default); `l` 2 × 2, min height 416px
- Domain: ops
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/disk-partitions-card.json

## Usage

```tsx
import { DiskPartitionsCard } from '@/components/cards/disk-partitions-card'

export function Example() {
  return (
    <DiskPartitionsCard
      tone="white"
      title="Volumes"
      volumes={[
        { name: 'nvme-system', usedGb: 180, totalGb: 512, mount: '/' },
        { name: 'raid-media', usedGb: 8400, totalGb: 10000, mount: '/mnt/media' },
        { name: 'ssd-docker', usedGb: 310, totalGb: 512, mount: '/var/lib/docker' },
      ]}
    />
  )
}
```

## Props

### DiskPartitionsCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Heading of the card |
| `volumes` | `{ name: string; usedGb: number; totalGb: number; mount: string }[]` | — | Volumes with used and total space in GB and their mount point |
| `tone?` | `TileTone` | `'white'` | Card background |

## Built from

- UI components: [meter](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/meter.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `cn`
