import * as React from 'react'
import { Smiley, SmileySticker } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import {
  EmojiPicker,
  EmojiPickerCategories,
  EmojiPickerFooter,
  EmojiPickerList,
  EmojiPickerPreview,
  EmojiPickerSearch,
  EmojiPickerSkinTone,
} from '@/components/ui/emoji-picker'
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from '@/components/ui/input'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { Toggle } from '@/components/ui/toggle'
import type { ComponentDemoGroup } from '@/docs/examples/types'

function EmojiPickerHeroDemo() {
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

function EmojiPickerPopoverDemo() {
  const inputRef = React.useRef<HTMLInputElement>(null)
  const [open, setOpen] = React.useState(false)
  const [text, setText] = React.useState('周末见')

  return (
    <InputGroup className="max-w-sm">
      <InputGroupInput ref={inputRef} aria-label="消息" value={text} onValueChange={setText} />
      <InputGroupAddon align="inline-end">
        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger render={<InputGroupButton aria-label="选择表情" />}>
            <Smiley size={18} />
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

function EmojiPickerReactionsDemo() {
  const [open, setOpen] = React.useState(false)
  const [mine, setMine] = React.useState(['👍'])
  const [emojis, setEmojis] = React.useState([
    { emoji: '👍', others: 3 },
    { emoji: '🎂', others: 5 },
  ])

  return (
    <div className="flex flex-col items-start gap-2">
      <p className="m-0 rounded-inner bg-glaze-n25 px-4 py-2.5 text-sm text-glaze-n900">
        今天小林生日，下午四点会议室切蛋糕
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
          <PopoverTrigger render={<Button variant="ghost" size="icon" aria-label="添加回应" className="size-8" />}>
            <SmileySticker size={18} />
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

export const EMOJI_PICKER_DEMOS: Record<string, ComponentDemoGroup> = {
  'emoji-picker': {
    hero: {
      minHeight: 480,
      render: () => <EmojiPickerHeroDemo />,
      code: `import * as React from 'react'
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
}`,
    },
    examples: [
      {
        id: 'popover',
        title: '插入到输入框',
        description: '放进 Popover，选中后把表情写到光标处。',
        minHeight: 200,
        render: () => <EmojiPickerPopoverDemo />,
        code: `import * as React from 'react'
import { Smiley } from '@phosphor-icons/react'
import { EmojiPicker, EmojiPickerCategories, EmojiPickerList, EmojiPickerSearch } from '@/components/ui/emoji-picker'
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from '@/components/ui/input'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'

export function Example() {
  const inputRef = React.useRef<HTMLInputElement>(null)
  const [open, setOpen] = React.useState(false)
  const [text, setText] = React.useState('周末见')

  return (
    <InputGroup className="max-w-sm">
      <InputGroupInput ref={inputRef} aria-label="消息" value={text} onValueChange={setText} />
      <InputGroupAddon align="inline-end">
        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger render={<InputGroupButton aria-label="选择表情" />}>
            <Smiley size={18} />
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
}`,
      },
      {
        id: 'reactions',
        title: '回应消息',
        minHeight: 180,
        render: () => <EmojiPickerReactionsDemo />,
        code: `import * as React from 'react'
import { SmileySticker } from '@phosphor-icons/react'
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
        今天小林生日，下午四点会议室切蛋糕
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
          <PopoverTrigger render={<Button variant="ghost" size="icon" aria-label="添加回应" className="size-8" />}>
            <SmileySticker size={18} />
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
}`,
      },
    ],
  },
}
