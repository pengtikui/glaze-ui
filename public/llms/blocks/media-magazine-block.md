# MediaMagazineBlock

> Magazine Front Page — Lead story, ranking, and articles in newspaper columns.

- Filter stories by topic
- Author details on hover
- Pages of stories

- Install: `npx shadcn@latest add @glaze/media-magazine-block`
- Import: `import { MediaMagazineBlock } from '@/components/blocks/media-magazine-block'`
- Category: media
- Preview route on the docs site: `/view/blocks/media-magazine-block?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/media-magazine-block.json

## Usage

With no props the block renders its sample data:

```tsx
import { MediaMagazineBlock } from '@/components/blocks/media-magazine-block'

export function Example() {
  return <MediaMagazineBlock />
}
```

## Props

### MediaMagazineBlock

Also takes the props of [`<section>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/section). Narrowed as `Omit<React.ComponentProps<'section'>, 'title'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'Longform'` | Name of the publication |
| `issue?` | `string` | `'Issue 128 · December 24'` | Issue number and date beside the name |
| `lead?` | `MediaStory` | `DEFAULT_LEAD` | Story at the top, with the largest headline |
| `popular?` | `{ title: string; href: string; minutes: number }[]` | `DEFAULT_POPULAR` | Ranked list beside the lead story |
| `stories?` | `MediaStory[]` | `DEFAULT_STORIES` | Stories in the columns below; topics are read from them |
| `authors?` | `MediaAuthor[]` | `DEFAULT_AUTHORS` | People looked up by a story's `author` |
| `pageSize?` | `number` | `4` | Stories per page |

### Types

**`MediaStory`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `title` | `string` | Yes | Headline; also the key of the story, so keep it unique |
| `summary` | `string` | Yes | One or two sentences under the headline |
| `href` | `string` | Yes | Link of the headline |
| `topic` | `string` | Yes | Topic the story is filed under, used by the topic filter |
| `author` | `string` | Yes | `id` of an entry in `authors` |
| `minutes` | `number` | Yes | Reading time in minutes |
| `picture` | `string` | No | Picture URL; a story without one gets a larger headline |

**`MediaAuthor`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | Unique author id, referenced by a story's `author` |
| `name` | `string` | Yes | Name in the byline |
| `role` | `string` | Yes | Job title in the preview card |
| `bio` | `string` | Yes | Short biography in the preview card |
| `articles` | `number` | Yes | Number of articles published |
| `hue` | `Hue` | Yes | Avatar color |

## Built from

- UI components: [aspect-ratio](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/aspect-ratio.md), [avatar](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/avatar.md), [menu](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/menu.md), [overflow-list](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/overflow-list.md), [pagination](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/pagination.md), [preview-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/preview-card.md)
- Styles and helpers: `@glaze/scenes`, `@glaze/style`, `@glaze/tokens`
- npm: `cn`
