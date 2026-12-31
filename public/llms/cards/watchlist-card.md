# WatchlistCard

> Watchlist (L23) — Group switcher · sparklines · last price · percent change · star toggle

- Install: `npx shadcn@latest add @glaze/watchlist-card`
- Import: `import { WatchlistCard } from '@/components/cards/watchlist-card'`
- Sizes in the 4-column `<Grid>`: `t` 1 × 2, min height 416px; `l` 2 × 2, min height 416px (default); `f` full width, min height auto
- Domain: finance
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/watchlist-card.json

## Usage

```tsx
import { WatchlistCard } from '@/components/cards/watchlist-card'

export function Example() {
  return (
    <WatchlistCard
      tone="white"
      title="Watchlist"
      selected="COST"
      groups={[
        {
          id: 'cn',
          label: 'Core',
          items: [
            { symbol: 'COST', name: 'Costco', price: '1,688.20', changePct: 1.24, points: [1662, 1668, 1665, 1674, 1671, 1680, 1677, 1684, 1688] },
            { symbol: 'FSLR', name: 'First Solar', price: 268.5, changePct: 2.86, points: [254, 256, 255, 259, 262, 261, 265, 266, 268.5] },
            { symbol: 'BAC', name: 'Bank of America', price: 38.62, changePct: -0.44, points: [39.1, 39.0, 38.9, 39.0, 38.8, 38.7, 38.75, 38.6, 38.62] },
            { symbol: 'RIVN', name: 'Rivian', price: 312.4, changePct: 0.92, points: [305, 307, 306, 309, 308, 311, 310, 313, 312.4] },
            { symbol: 'MET', name: 'MetLife', price: 52.18, changePct: -1.36, points: [53.4, 53.2, 53.3, 52.9, 52.7, 52.8, 52.4, 52.3, 52.18] },
            { symbol: 'AMD', name: 'AMD', price: 96.75, changePct: 0, points: [96.2, 96.9, 96.4, 97.1, 96.6, 96.9, 96.5, 96.8, 96.75] },
          ],
        },
        {
          id: 'hk',
          label: 'Watching',
          items: [
            { symbol: 'META', name: 'Meta', price: 412.6, changePct: 1.08, points: [402, 404, 403, 407, 406, 409, 408, 411, 412.6] },
            { symbol: 'BABA', name: 'Alibaba', price: 86.35, changePct: -0.63, points: [88.1, 87.6, 87.9, 87.2, 87.0, 86.8, 86.9, 86.5, 86.35] },
            { symbol: 'DASH', name: 'DoorDash', price: 168.9, changePct: 2.37, points: [160, 161, 163, 162, 165, 164, 167, 166, 168.9] },
            { symbol: 'SONY', name: 'Sony', price: 28.45, changePct: 3.12, points: [26.8, 27.0, 27.2, 27.1, 27.6, 27.9, 28.0, 28.3, 28.45] },
            { symbol: 'VZ', name: 'Verizon', price: 74.2, changePct: -0.27, points: [74.9, 74.7, 74.8, 74.5, 74.6, 74.3, 74.4, 74.1, 74.2] },
            { symbol: 'PRU', name: 'Prudential', price: 46.85, changePct: -1.05, points: [48.0, 47.8, 47.6, 47.7, 47.3, 47.2, 47.0, 46.9, 46.85] },
          ],
        },
        {
          id: 'us',
          label: 'Tech',
          items: [
            { symbol: 'AAPL', name: 'Apple', price: 238.72, changePct: 0.58, points: [233, 234, 236, 235, 237, 236, 238, 237.5, 238.72] },
            { symbol: 'NVDA', name: 'NVIDIA', price: 142.36, changePct: 3.45, points: [132, 134, 133, 136, 138, 137, 140, 141, 142.36] },
            { symbol: 'MSFT', name: 'Microsoft', price: 436.18, changePct: -0.32, points: [440, 439, 441, 438, 437, 438, 436, 437, 436.18] },
            { symbol: 'TSLA', name: 'Tesla', price: 352.94, changePct: -2.14, points: [366, 364, 361, 363, 358, 356, 357, 354, 352.94] },
            { symbol: 'AMZN', name: 'Amazon', price: 214.05, changePct: 1.17, points: [208, 209, 211, 210, 212, 211, 213, 213.5, 214.05] },
            { symbol: 'PDD', name: 'PDD Holdings', price: 104.62, changePct: 0.74, points: [101, 102, 101.5, 103, 102.6, 103.8, 103.5, 104.2, 104.62] },
          ],
        },
      ]}
    />
  )
}
```

## Props

### WatchlistCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Heading of the card |
| `groups` | `WatchlistGroup[]` | — | Lists of instruments, shown as tabs when there is more than one |
| `defaultGroup?` | `string` | — | Id of the initially visible group (defaults to the first one). |
| `group?` | `string` | — | Controlled visible group id; pair with `onGroupChange`. |
| `onGroupChange?` | `(id: string) => void` | — | Called with the group id when another tab is picked |
| `selected?` | `string` | — | Highlighted symbol. Clicks are tracked locally and re-synced whenever this prop changes. |
| `onSelect?` | `(symbol: string) => void` | — | Called with the symbol when a row is clicked |
| `onFavoriteChange?` | `(symbol: string, favorite: boolean) => void` | — | Fired when the star of a row is toggled (favourite state itself is kept locally). |
| `maxRows?` | `number` | `6` | Maximum rows rendered per group so the list never overflows the tile (default 6). |
| `tone?` | `TileTone` | `'white'` | Card background |

### Types

**`WatchlistItem`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `symbol` | `string` | Yes | — |
| `name` | `string` | Yes | — |
| `price` | `string \| number` | Yes | Last price; numbers are rendered with two decimals, strings as given. |
| `changePct` | `number` | Yes | Signed percentage change (e.g. `-0.86` → `-0.86%`). |
| `points` | `number[]` | Yes | Recent closes for the row sparkline. |

**`WatchlistGroup`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | — |
| `label` | `string` | Yes | Label of the group tab, e.g. Shanghai/Shenzhen. |
| `items` | `WatchlistItem[]` | Yes | — |

## Built from

- UI components: [empty-state](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/empty-state.md), [segmented-control](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/segmented-control.md), [spark-chart](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/spark-chart.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md), [toggle](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toggle.md)
- Styles and helpers: `@glaze/finance`, `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
