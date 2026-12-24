# SocialChangelogBlock

> Changelog — Product updates by version.

- Filter by added, improved, or fixed
- Version numbers stay in view while scrolling
- Older releases expand on demand

- Install: `npx shadcn@latest add @glaze/social-changelog-block`
- Import: `import { SocialChangelogBlock } from '@/components/blocks/social-changelog-block'`
- Category: social
- Preview route on the docs site: `/view/blocks/social-changelog-block?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/social-changelog-block.json

## Usage

With no props the block renders its sample data:

```tsx
import { SocialChangelogBlock } from '@/components/blocks/social-changelog-block'

export function Example() {
  return <SocialChangelogBlock />
}
```

## Props

### SocialChangelogBlock

Also takes the props of [`<section>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/section). Narrowed as `Omit<React.ComponentProps<'section'>, 'title' \| 'onSelect' \| 'onSubmit' \| 'onChange'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'Changelog'` | Heading above the releases |
| `releases?` | `ChangelogRelease[]` | `DEFAULT_RELEASES` | Releases, newest first |
| `initialCount?` | `number` | `3` | Releases shown before the "show more" button |

### Types

**`ChangelogRelease`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `version` | `string` | Yes | Version number; identifies the release |
| `date` | `string` | Yes | Formatted date |
| `title` | `string` | Yes | Main change of the release |
| `media` | `React.ReactNode` | No | Picture or preview of the main change |
| `changes` | `{ type: ChangeType; text: string }[]` | Yes | Single changes, each tagged as added, improved or fixed |

- `ChangeType` = `'added' \| 'improved' \| 'fixed'`

## Built from

- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [hue-tag](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/hue-tag.md), [segmented-control](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/segmented-control.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
