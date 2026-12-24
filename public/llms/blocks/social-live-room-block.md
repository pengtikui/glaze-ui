# SocialLiveRoomBlock

> Live Room — A live stream with chat, gifts and a featured product.

- Live chat
- Gifts
- Featured product

- Install: `npx shadcn@latest add @glaze/social-live-room-block`
- Import: `import { SocialLiveRoomBlock } from '@/components/blocks/social-live-room-block'`
- Category: social
- Preview route on the docs site: `/view/blocks/social-live-room-block?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/social-live-room-block.json

## Usage

With no props the block renders its sample data:

```tsx
import { SocialLiveRoomBlock } from '@/components/blocks/social-live-room-block'

export function Example() {
  return <SocialLiveRoomBlock />
}
```

To keep the data in your own state or store, pass the value and its change callback (the callback also gets `eventDetails`; call `eventDetails.cancel()` to reject a change):

```tsx
import * as React from 'react'
import { SocialLiveRoomBlock, type LiveMessage } from '@/components/blocks/social-live-room-block'

export function Example({ initialMessages }: { initialMessages: LiveMessage[] }) {
  const [messages, setMessages] = React.useState(initialMessages)
  return (
    <SocialLiveRoomBlock
      messages={messages}
      onMessagesChange={setMessages}
    />
  )
}
```

## Props

### SocialLiveRoomBlock

Also takes the props of [`<section>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/section). Narrowed as `Omit<React.ComponentProps<'section'>, 'title'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'How to keep a bouquet in shape'` | Stream title over the video |
| `host?` | `{ name: string; hue: Hue; followers: string }` | `{ name: 'Kapok Flowers', hue: 'rose', followers: '32K followers' }` | Streamer shown in the top bar: name, avatar color and follower count as text |
| `cover?` | `string` | `SCENES.flowers` | Still or poster of the stream |
| `stream?` | `React.ReactNode` | — | Video shown in place of the cover, such as a `<video>` |
| `viewers?` | `number` | `2816` | People watching now |
| `product?` | `LiveProduct` | `DEFAULT_PRODUCT` | Product pinned over the stream; a new stock number replaces the count kept after purchases |
| `gifts?` | `LiveGift[]` | `DEFAULT_GIFTS` | Gifts in the bar under the stream |
| `messages?` | `LiveMessage[]` | — | Chat messages, oldest first; pass it together with onMessagesChange to control the chat |
| `defaultMessages?` | `LiveMessage[]` | `DEFAULT_MESSAGES` | Messages the chat starts with when it manages the list itself |
| `onMessagesChange?` | `(messages: LiveMessage[], eventDetails: SocialLiveRoomBlockChangeEventDetails) => void` | — | Called with the next list when the viewer sends a message or an incoming one arrives |
| `incoming?` | `LiveMessage[]` | `DEFAULT_INCOMING` | Messages that keep coming in, one every few seconds; an empty list turns them off |
| `coins?` | `number` | — | Coins the viewer has; pass it together with onCoinsChange to control the balance |
| `defaultCoins?` | `number` | `300` | Coins the viewer has at first |
| `onCoinsChange?` | `(coins: number, eventDetails: SocialLiveRoomBlockChangeEventDetails) => void` | — | Called with the balance left when a gift is sent |
| `likes?` | `number` | — | Like count; pass it together with onLikesChange to control it |
| `defaultLikes?` | `number` | `12840` | Like count the room starts with when it keeps the count itself |
| `onLikesChange?` | `(likes: number, eventDetails: SocialLiveRoomBlockChangeEventDetails) => void` | — | Called with the next count when the viewer taps the like button |
| `following?` | `boolean` | — | Whether the viewer follows the host; pass it together with onFollowingChange to control it |
| `defaultFollowing?` | `boolean` | `false` | Whether the viewer follows the host at first |
| `onFollowingChange?` | `(following: boolean, eventDetails: SocialLiveRoomBlockChangeEventDetails) => void` | — | Called with the next state when the follow button is pressed |
| `onMessageSend?` | `(text: string) => void` | — | Called with the text when the viewer sends a chat message |
| `onGiftSend?` | `(gift: LiveGift) => void` | — | Called with the gift when the viewer sends one |
| `onProductBuy?` | `(product: LiveProduct) => void` | — | Called with the pinned product when Buy is pressed |

### Types

**`LiveMessage`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `user` | `string` | Yes | Sender name |
| `hue` | `Hue` | Yes | Color of the sender name |
| `text` | `string` | Yes | — |

**`LiveGift`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | — |
| `name` | `string` | Yes | — |
| `emoji` | `string` | Yes | — |
| `coins` | `number` | Yes | Price in coins |

**`LiveProduct`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | `string` | Yes | — |
| `image` | `string` | Yes | Image URL |
| `price` | `string` | Yes | Price as shown, with its currency symbol |
| `stock` | `number` | Yes | Units left; Buy is disabled at zero |

- `SocialLiveRoomBlockChangeEventDetails` = `ChangeEventDetails<'item-press' \| 'none'>`

## Built from

- UI components: [avatar](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/avatar.md), [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [emoji-picker](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/emoji-picker.md), [popover](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/popover.md)
- Styles and helpers: `@glaze/controllable`, `@glaze/scenes`, `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`, `motion`
