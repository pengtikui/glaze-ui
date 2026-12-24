# SocialGithubContribCard

> GitHub Contributions (W34) — 7×18 contribution heatmap · streak · language bar and follow button

- Install: `npx shadcn@latest add @glaze/social-github-contrib-card`
- Import: `import { SocialGithubContribCard } from '@/components/cards/social-github-contrib-card'`
- Size: `w` — 2 × 1 in the 4-column `<Grid>`, min height 200px
- Domain: social
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/social-github-contrib-card.json

## Usage

```tsx
import { SocialGithubContribCard } from '@/components/cards/social-github-contrib-card'
import { useToast } from '@/components/ui/toast'

const CONTRIBUTION_WEEKS = [
  [0, 2, 0, 0, 0, 0, 0],
  [1, 0, 2, 1, 0, 1, 4],
  [1, 0, 3, 0, 0, 0, 0],
  [3, 2, 2, 4, 1, 0, 2],
  [3, 4, 3, 1, 1, 4, 2],
  [4, 3, 1, 1, 0, 1, 2],
  [0, 2, 0, 2, 0, 1, 0],
  [2, 1, 3, 1, 1, 0, 2],
  [0, 4, 4, 2, 2, 2, 1],
  [1, 1, 1, 2, 0, 3, 1],
  [3, 1, 0, 4, 0, 1, 2],
  [3, 0, 0, 2, 4, 3, 0],
  [2, 1, 2, 1, 0, 2, 3],
  [0, 0, 0, 2, 4, 3, 1],
  [3, 2, 4, 1, 0, 3, 0],
  [0, 0, 0, 1, 0, 3, 4],
  [1, 1, 0, 0, 1, 3, 0],
  [2, 0, 4, 1, 0, 1, 3],
]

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
| `weeks` | `number[][]` | — | Contribution levels 0–4, one array of 7 days per week, oldest week first |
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
