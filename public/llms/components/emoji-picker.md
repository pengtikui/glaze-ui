# EmojiPicker

> Emoji panel with search, categories, and skin tones.

- Install: `npx shadcn@latest add @glaze/emoji-picker`
- Import from: `@/components/ui/emoji-picker`
- Exports: `EmojiPicker`, `EmojiPickerSearch`, `EmojiPickerCategories`, `EmojiPickerList`, `EmojiPickerFooter`, `EmojiPickerPreview`, `EmojiPickerSkinTone`
- npm dependencies: `@phosphor-icons/react`, `cn`, `emoji-picker-react`
- Registry dependencies: `@glaze/input`, `@glaze/style`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/emoji-picker.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/emoji-picker-demo.json

## Usage

```tsx
import * as React from 'react'
import {
  EmojiPicker,
  EmojiPickerCategories,
  EmojiPickerFooter,
  EmojiPickerList,
  EmojiPickerPreview,
  EmojiPickerSearch,
  EmojiPickerSkinTone,
} from '@/components/ui/emoji-picker'

export function Example() {
  const [emoji, setEmoji] = React.useState('🎉')

  return (
    <div className="flex flex-col items-center gap-3">
      <span aria-live="polite" className="text-3xl">
        {emoji}
      </span>
      <EmojiPicker
        onEmojiSelect={setEmoji}
        className="rounded-overlay border border-glaze-n100 bg-glaze-n0"
      >
        <EmojiPickerSearch />
        <EmojiPickerCategories />
        <EmojiPickerList />
        <EmojiPickerFooter>
          <EmojiPickerPreview />
          <EmojiPickerSkinTone />
        </EmojiPickerFooter>
      </EmojiPicker>
    </div>
  )
}
```

## Examples

### Insert into an input

Put it in a Popover and write the emoji at the caret.

```tsx
import * as React from 'react'
import { SmileyIcon } from '@phosphor-icons/react'
import { EmojiPicker, EmojiPickerCategories, EmojiPickerList, EmojiPickerSearch } from '@/components/ui/emoji-picker'
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from '@/components/ui/input'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'

export function Example() {
  const inputRef = React.useRef<HTMLInputElement>(null)
  const [open, setOpen] = React.useState(false)
  const [text, setText] = React.useState('See you this weekend')

  return (
    <InputGroup className="max-w-sm">
      <InputGroupInput ref={inputRef} aria-label="Message" value={text} onValueChange={setText} />
      <InputGroupAddon align="inline-end">
        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger render={<InputGroupButton aria-label="Pick an emoji" />}>
            <SmileyIcon size={18} />
          </PopoverTrigger>
          <PopoverContent align="end" finalFocus={inputRef} className="w-auto gap-0 p-0">
            <EmojiPicker
              autoFocusSearch
              onEmojiSelect={(emoji) => {
                const caret = inputRef.current?.selectionStart ?? text.length
                setText(text.slice(0, caret) + emoji + text.slice(caret))
                setOpen(false)
              }}
            >
              <EmojiPickerSearch />
              <EmojiPickerCategories />
              <EmojiPickerList />
            </EmojiPicker>
          </PopoverContent>
        </Popover>
      </InputGroupAddon>
    </InputGroup>
  )
}
```

### React to a message

```tsx
import * as React from 'react'
import { SmileyStickerIcon } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { EmojiPicker, EmojiPickerList, EmojiPickerSearch } from '@/components/ui/emoji-picker'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { Toggle } from '@/components/ui/toggle'

export function Example() {
  const [open, setOpen] = React.useState(false)
  const [mine, setMine] = React.useState(['👍'])
  const [emojis, setEmojis] = React.useState([
    { emoji: '👍', others: 3 },
    { emoji: '🎂', others: 5 },
  ])

  return (
    <div className="flex flex-col items-start gap-2">
      <p className="m-0 rounded-inner bg-glaze-n25 px-4 py-2.5 text-sm text-glaze-n900">
        It's Lin's birthday, cake at 4 pm in the meeting room
      </p>
      <div className="flex flex-wrap items-center gap-1.5">
        {emojis.map(({ emoji, others }) => (
          <Toggle
            key={emoji}
            size="sm"
            pressed={mine.includes(emoji)}
            onPressedChange={(pressed) =>
              setMine(pressed ? [...mine, emoji] : mine.filter((item) => item !== emoji))
            }
          >
            {emoji} {others + (mine.includes(emoji) ? 1 : 0)}
          </Toggle>
        ))}
        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger render={<Button variant="ghost" size="icon" aria-label="Add a reaction" className="size-8" />}>
            <SmileyStickerIcon size={18} />
          </PopoverTrigger>
          <PopoverContent align="start" className="w-auto gap-0 p-0">
            <EmojiPicker
              autoFocusSearch
              className="h-72"
              onEmojiSelect={(emoji) => {
                if (!emojis.some((item) => item.emoji === emoji)) setEmojis([...emojis, { emoji, others: 0 }])
                if (!mine.includes(emoji)) setMine([...mine, emoji])
                setOpen(false)
              }}
            >
              <EmojiPickerSearch />
              <EmojiPickerList />
            </EmojiPicker>
          </PopoverContent>
        </Popover>
      </div>
    </div>
  )
}
```

## When to Use & Alternatives

- Adding emoji to chat and comments, or reacting to messages
- Choosing an icon for a page, group, or status

| Alternative | When to Choose It Instead |
| --- | --- |
| [TriggerMenu](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/trigger-menu.md) | Suggesting emoji at the caret after typing : |
| [ToggleGroup](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toggle-group.md) | Only a few fixed reactions are offered |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `← → ↑ ↓` | Move between emoji |
| `Enter` | Pick the emoji |
| `Space` | Open skin tones when the emoji has them |
| `A–Z` | Return to the search box and filter |

## API Reference

### EmojiPicker

Also takes the props of [emoji-picker-react Root](https://github.com/ealush/emoji-picker-react#props). Narrowed as `Omit< React.ComponentProps<typeof Picker.Root>, 'onEmojiClick' \| 'appearance' \| 'components' \| 'colorScheme' \| 'cssLayer' \| 'onSelect' >`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `onEmojiSelect?` | `(emoji: string, details: EmojiDetails) => void` | — | Called with the emoji character and its details |
| `emojiData?` | `Picker.EmojiDataInput` | `loadEmojiData` | Emoji names and search words: an object, or a loader defined outside the component. Chinese by default |
| `suggestedEmojisMode?` | `Picker.SuggestionModeValue` | `'recent'` | Which emojis fill the first group: last used or most used |
| `skinTone?` | `EmojiSkinTone` | — | Current skin tone; use with `onSkinToneChange` |
| `onSkinToneChange?` | `Picker.SkinToneChangeHandler` | — | Called when another skin tone is picked |
| `customEmojis?` | `Picker.CustomEmoji[]` | — | Your own images, shown as an extra group |
| `labels?` | `Partial<Picker.PickerLabels>` | — | Interface text; anything left out keeps the default |

### EmojiPickerSearch

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div). Narrowed as `Omit<React.ComponentProps<'div'>, 'children'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `surface?` | `InputSurface` | `'soft'` | Background: soft on white cards, white on the page background |
| `size?` | `InputSize` | `'sm'` | Height: sm 32px, md 40px |

### EmojiPickerCategories

Also takes the props of [emoji-picker-react CategoryNav](https://github.com/ealush/emoji-picker-react#props).

### EmojiPickerList

Also takes the props of [emoji-picker-react Viewport](https://github.com/ealush/emoji-picker-react#props). Narrowed as `Omit<React.ComponentProps<typeof Picker.Viewport>, 'children'>`.

### EmojiPickerFooter

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### EmojiPickerPreview

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### EmojiPickerSkinTone

Also takes the props of [emoji-picker-react SkinTone](https://github.com/ealush/emoji-picker-react#props).

### Types

- `EmojiDetails` = `Picker.EmojiClickData` — Everything known about the picked emoji: code points, names, skin tone
- `EmojiSkinTone` = `Picker.SkinTonesValue`

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-epr-active` | Present on the hovered or focused emoji and the current category |
| `data-epr-part` | Name of an inner element, for styling |
