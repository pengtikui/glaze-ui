# SocialAudienceTrendCard

> Audience Trend (L20) — Platform segmented switcher · area trend · engagement rate and daily net gain

- Install: `npx shadcn@latest add @glaze/social-audience-trend-card`
- Import: `import { SocialAudienceTrendCard } from '@/components/cards/social-audience-trend-card'`
- Sizes in the 4-column `<Grid>`: `t` 1 × 2, min height 416px; `l` 2 × 2, min height 416px (default); `f` full width, min height auto
- Domain: social
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/social-audience-trend-card.json

## Usage

```tsx
import { SocialAudienceTrendCard } from '@/components/cards/social-audience-trend-card'

export function Example() {
  return (
    <SocialAudienceTrendCard
      title="Follower growth"
      tone="white"
      channels={[
        {
          id: 'all',
          platform: 'website',
          label: 'All',
          totalFollowers: '312.6K',
          delta: '+18.4K / 30 days',
          engagementRate: '6.8%',
          dailyAvg: '+614',
          hue: 'periwinkle',
          data: [
            { date: '11/01', followers: 294200 },
            { date: '11/06', followers: 297800 },
            { date: '11/11', followers: 301500 },
            { date: '11/16', followers: 304900 },
            { date: '11/21', followers: 308700 },
            { date: '11/26', followers: 312600 },
          ],
        },
        {
          id: 'bili',
          platform: 'bilibili',
          totalFollowers: '92.4K',
          delta: '+7.6K',
          engagementRate: '8.4%',
          dailyAvg: '+253',
          data: [
            { date: '11/01', followers: 84800 },
            { date: '11/06', followers: 86100 },
            { date: '11/11', followers: 87900 },
            { date: '11/16', followers: 89200 },
            { date: '11/21', followers: 91000 },
            { date: '11/26', followers: 92400 },
          ],
        },
        {
          id: 'xhs',
          platform: 'xiaohongshu',
          totalFollowers: '68.5K',
          delta: '+6.2K',
          engagementRate: '9.1%',
          dailyAvg: '+206',
          data: [
            { date: '11/01', followers: 62300 },
            { date: '11/06', followers: 63400 },
            { date: '11/11', followers: 65100 },
            { date: '11/16', followers: 66200 },
            { date: '11/21', followers: 67300 },
            { date: '11/26', followers: 68500 },
          ],
        },
        {
          id: 'x',
          platform: 'x',
          totalFollowers: '49.6K',
          delta: '+2.4K',
          engagementRate: '4.5%',
          dailyAvg: '+80',
          data: [
            { date: '11/01', followers: 47200 },
            { date: '11/06', followers: 47600 },
            { date: '11/11', followers: 48100 },
            { date: '11/16', followers: 48600 },
            { date: '11/21', followers: 49100 },
            { date: '11/26', followers: 49600 },
          ],
        },
      ]}
    />
  )
}
```

## Props

### SocialAudienceTrendCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'Follower growth'` | Card title |
| `channels` | `SocialAudienceTrendSeries[]` | — | Multi-platform follower growth data (switch between platforms with the segmented control) |
| `tone?` | `TileTone` | `'white'` | Card tone |

### Types

**`SocialAudienceTrendSeries`**

| Field | Type | Required |
| --- | --- | --- |
| `id` | `string` | Yes |
| `platform` | `SocialPlatformId` | Yes |
| `label` | `string` | No |
| `totalFollowers` | `string` | Yes |
| `delta` | `string` | Yes |
| `engagementRate` | `string` | Yes |
| `dailyAvg` | `string` | Yes |
| `hue` | `Hue` | No |
| `data` | `{ date: string; followers: number }[]` | Yes |

## Built from

- UI components: [area-chart](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/area-chart.md), [segmented-control](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/segmented-control.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/social`, `@glaze/style`, `@glaze/tokens`
- npm: `cn`
