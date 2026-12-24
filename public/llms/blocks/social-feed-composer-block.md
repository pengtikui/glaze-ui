# SocialFeedComposerBlock

> Community Feed & Post Composer — Post composer with topic tags and visibility selector synced to a live community feed.

- Pick topics and audience visibility to publish immediately
- Interactive like and engagement counters on feed cards
- Sidebar with top creators leaderboard and community invite

- Install: `npx shadcn@latest add @glaze/social-feed-composer-block`
- Import: `import { SocialFeedComposerBlock } from '@/components/blocks/social-feed-composer-block'`
- Category: social
- Preview route on the docs site: `/view/blocks/social-feed-composer-block?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/social-feed-composer-block.json

## Usage

With no props the block renders its sample data:

```tsx
import { SocialFeedComposerBlock } from '@/components/blocks/social-feed-composer-block'

export function Example() {
  return <SocialFeedComposerBlock />
}
```

To keep the data in your own state or store, pass the value and its change callback (the callback also gets `eventDetails`; call `eventDetails.cancel()` to reject a change):

```tsx
import * as React from 'react'
import { SocialFeedComposerBlock, type FeedPostItem } from '@/components/blocks/social-feed-composer-block'

export function Example({ initialPosts }: { initialPosts: FeedPostItem[] }) {
  const [posts, setPosts] = React.useState(initialPosts)
  return (
    <SocialFeedComposerBlock
      posts={posts}
      onPostsChange={setPosts}
    />
  )
}
```

## Props

### SocialFeedComposerBlock

Also takes the props of [`<section>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/section). Narrowed as `Omit<React.ComponentProps<'section'>, 'title' \| 'onSelect' \| 'onSubmit' \| 'onChange'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'Community'` | Block title |
| `subtitle?` | `string` | — | Block subtitle (shows the post count when omitted) |
| `posts?` | `FeedPostItem[]` | — | Feed posts, newest first; pass it together with onPostsChange to control the list |
| `defaultPosts?` | `FeedPostItem[]` | `DEFAULT_POSTS` | Feed posts the block starts with when it manages the list itself |
| `onPostsChange?` | `(posts: FeedPostItem[], eventDetails: SocialFeedComposerBlockChangeEventDetails) => void` | — | Called with the next list when a post is published |
| `topics?` | `FeedTopicOption[]` | `DEFAULT_TOPICS` | Topics offered in the composer and as feed filters |
| `leaderboard?` | `FeedLeaderboardEntry[]` | `DEFAULT_LEADERBOARD` | Active creators leaderboard on the right |
| `community?` | `FeedCommunityConfig` | `DEFAULT_COMMUNITY` | Community invite card config on the right |
| `currentUser?` | `{ name: string; handle: string; initials: string; hue: Hue }` | `DEFAULT_USER` | Author of the posts written in the composer |
| `onPublish?` | `(post: FeedPostItem) => void` | — | Called with the new post after it is published |
| `onLikeChange?` | `(post: FeedPostItem, liked: boolean) => void` | — | Called with the post and the next state when its like button is pressed |
| `onJoinChange?` | `(joined: boolean) => void` | — | Called with the next state when the join button of the community card is pressed |

### Types

**`FeedTopicOption`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | Topic ID |
| `label` | `string` | Yes | Topic label |
| `hue` | `Hue` | Yes | Tag color |

**`FeedPostItem`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | Unique post ID |
| `platform` | `SocialPlatformId` | Yes | Platform ID |
| `author` | `string` | Yes | Author name |
| `handle` | `string` | Yes | Author handle |
| `timestamp` | `string` | Yes | Published time text |
| `content` | `string` | Yes | Post body |
| `topicId` | `string` | Yes | Topic ID it belongs to |
| `visibility` | `FeedVisibility` | Yes | Visibility |
| `pinned` | `boolean` | No | Whether pinned |
| `likes` | `number` | Yes | Like count |
| `replies` | `string` | Yes | Comment count text |
| `reposts` | `string` | Yes | Repost count text |
| `views` | `string` | No | View count text |
| `tone` | `TileTone` | No | Card tone |

**`FeedLeaderboardEntry`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | `string` | Yes | Creator name |
| `initials` | `string` | Yes | Avatar initials |
| `hue` | `Hue` | Yes | Avatar hue |
| `score` | `string` | Yes | Points or engagement count |
| `sub` | `string` | No | Secondary text |

**`FeedCommunityConfig`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `platform` | `SocialPlatformId` | Yes | Community platform |
| `communityName` | `string` | Yes | Community name |
| `subtitle` | `string` | No | Community details |
| `onlineCount` | `string` | Yes | Online count text |
| `memberCount` | `string` | Yes | Total member count text |
| `members` | `{ label: string; hue: Hue; src?: string }[]` | No | Avatars of active members; the card shows sample avatars when omitted |
| `inviteUrl` | `string` | No | Invite link opened when the visitor joins |

- `SocialFeedComposerBlockChangeEventDetails` = `ChangeEventDetails<'item-press' \| 'keyboard'>`
- `FeedVisibility` = `'public' \| 'followers' \| 'private'`

## Built from

- Cards: [leaderboard-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/leaderboard-card.md), [social-community-invite-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/social-community-invite-card.md), [social-post-highlight-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/social-post-highlight-card.md)
- UI components: [avatar](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/avatar.md), [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [emoji-picker](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/emoji-picker.md), [hue-tag](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/hue-tag.md), [popover](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/popover.md), [segmented-control](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/segmented-control.md), [textarea](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/textarea.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md), [toast](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toast.md)
- Styles and helpers: `@glaze/controllable`, `@glaze/social`, `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
