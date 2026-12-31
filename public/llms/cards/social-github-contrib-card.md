# SocialGithubContribCard

> GitHub Contributions (W34) — 7×18 contribution heatmap · streak · language bar and follow button

- Install: `npx shadcn@latest add @glaze/social-github-contrib-card`
- Import: `import { SocialGithubContribCard } from '@/components/cards/social-github-contrib-card'`
- Sizes in the 4-column `<Grid>`: `w` 2 × 1, min height 200px (default); `l` 2 × 2, min height 416px; `f` full width, min height auto
- Domain: social
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/social-github-contrib-card.json

## Usage

```tsx
import { SocialGithubContribCard } from '@/components/cards/social-github-contrib-card'
import { useToast } from '@/components/ui/toast'

const CONTRIBUTION_WEEKS = Array.from({ length: 52 }, (_, week) =>
  Array.from({ length: 7 }, (_, day) => {
    const noise = Math.abs(Math.sin(week * 12.9898 + day * 78.233) * 43758.5453) % 1
    const level = Math.floor(noise * (day < 5 ? 5 : 3.5) * (0.7 + 0.3 * Math.cos((51 - week) / 5)))
    return week > 45 ? Math.max(1, level) : level
  }),
)

export function Example() {
  const toast = useToast()
  return (
    <SocialGithubContribCard
      username="pengtikui"
      subtitle="132 repos · New York"
      totalCommits="1,428"
      streak="42-day streak"
      stars="4.6K"
      weeks={CONTRIBUTION_WEEKS}
      languages={[
        { name: 'TypeScript', percent: 68, hue: 'sky' },
        { name: 'CSS', percent: 20, hue: 'lilac' },
        { name: 'Rust', percent: 12, hue: 'peach' },
      ]}
      tone="white"
      onFollowChange={(f) => toast({ title: f ? 'Following @pengtikui' : 'Unfollowed', status: 'normal' })}
    />
  )
}
```

## Props

### SocialGithubContribCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `username` | `string` | — | GitHub user or organization name, e.g. pengtikui |
| `subtitle?` | `string` | — | Subtitle or repository name |
| `totalCommits` | `string` | — | Total commits this year, e.g. 1,428 |
| `streak?` | `string` | — | Commit streak text, e.g. 42 days; omit to hide it |
| `stars?` | `string` | — | Total stars; omit to hide the pill |
| `weeks` | `number[][]` | — | Contribution levels 0–4, one array of 7 days per week, oldest week first: the last 18 weeks are drawn, up to 52 in `f` |
| `languages?` | `GithubLanguageStat[]` | `[]` | Top language share bar; omit to hide it |
| `href?` | `string` | — | GitHub profile link |
| `onFollowChange?` | `(following: boolean) => void` | — | Called when Follow is toggled |
| `tone?` | `TileTone` | `'white'` | Card tone |

### Types

**`GithubLanguageStat`**

| Field | Type | Required |
| --- | --- | --- |
| `name` | `string` | Yes |
| `percent` | `number` | Yes |
| `hue` | `Hue` | Yes |

## Built from

- UI components: [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/motion`, `@glaze/social`, `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
