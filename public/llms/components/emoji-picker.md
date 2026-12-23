# EmojiPicker

> Emoji panel with search, categories, and skin tones.

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/emoji-picker
```

- **Registry JSON**: `/r/emoji-picker.json`
- **Import Path**: `@/components/ui/emoji-picker`
- **Exports**: `EmojiPicker`, `EmojiPickerSearch`, `EmojiPickerCategories`, `EmojiPickerList`, `EmojiPickerFooter`, `EmojiPickerPreview`, `EmojiPickerSkinTone`
- **NPM Dependencies**: `@phosphor-icons/react`, `cn`, `emoji-picker-react`
- **Registry Dependencies**: `@glaze/input`, `@glaze/style`

## When to Use & Alternatives

- Adding emoji to chat and comments, or reacting to messages
- Choosing an icon for a page, group, or status

| Alternative | When to Choose It Instead |
| --- | --- |
| [TriggerMenu](/llms/components/trigger-menu.md) | Suggesting emoji at the caret after typing : |
| [ToggleGroup](/llms/components/toggle-group.md) | Only a few fixed reactions are offered |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `← → ↑ ↓` | Move between emoji |
| `Enter` | Pick the emoji |
| `Space` | Open skin tones when the emoji has them |
| `A–Z` | Return to the search box and filter |

## API Reference

### EmojiPicker

Extends: `Omit<
    React.ComponentProps<typeof Picker.Root>,
    'onEmojiClick' | 'appearance' | 'components' | 'colorScheme' | 'cssLayer' | 'onSelect'
  >`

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

Extends: `Omit<React.ComponentProps<'div'>, 'children'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `surface?` | `InputSurface` | `'soft'` | Background: soft on white cards, white on the page background |
| `size?` | `InputSize` | `'sm'` | Height: sm 32px, md 40px |

### EmojiPickerCategories

Extends: `React.ComponentProps<typeof Picker.CategoryNav>`

Inherits standard Base UI / HTML element props.

### EmojiPickerList

Extends: `Omit<React.ComponentProps<typeof Picker.Viewport>, 'children'>`

Inherits standard Base UI / HTML element props.

### EmojiPickerFooter

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### EmojiPickerPreview

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### EmojiPickerSkinTone

Extends: `React.ComponentProps<typeof Picker.SkinTone>`

Inherits standard Base UI / HTML element props.

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-epr-active` | Present on the hovered or focused emoji and the current category |
| `data-epr-part` | Name of an inner element, for styling |

## Source Code

```tsx
import * as React from 'react'
import * as Picker from 'emoji-picker-react/primitives'
import {
  Airplane,
  ArrowClockwise,
  CircleNotch,
  ClockCounterClockwise,
  Flag,
  ForkKnife,
  Hash,
  Lightbulb,
  MagnifyingGlass,
  PawPrint,
  Smiley,
  SoccerBall,
  Sparkle,
  X,
  type Icon,
} from '@phosphor-icons/react'
import { cn } from 'cn'
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  type InputSize,
  type InputSurface,
} from '@/components/ui/input'

/** Everything known about the picked emoji: code points, names, skin tone */
export type EmojiDetails = Picker.EmojiClickData
export type EmojiSkinTone = Picker.SkinTonesValue

export interface EmojiPickerProps
  extends Omit<
    React.ComponentProps<typeof Picker.Root>,
    'onEmojiClick' | 'appearance' | 'components' | 'colorScheme' | 'cssLayer' | 'onSelect'
  > {
  /** Called with the emoji character and its details */
  onEmojiSelect?: (emoji: string, details: EmojiDetails) => void
  /** Emoji names and search words: an object, or a loader defined outside the component. Chinese by default */
  emojiData?: Picker.EmojiDataInput
  /** Which emojis fill the first group: last used or most used */
  suggestedEmojisMode?: Picker.SuggestionModeValue
  /** Current skin tone; use with `onSkinToneChange` */
  skinTone?: EmojiSkinTone
  /** Called when another skin tone is picked */
  onSkinToneChange?: Picker.SkinToneChangeHandler
  /** Your own images, shown as an extra group */
  customEmojis?: Picker.CustomEmoji[]
  /** Interface text; anything left out keeps the default */
  labels?: Partial<Picker.PickerLabels>
}

const SMILEYS_NAME = '表情与人物'

async function loadEmojiData(): Promise<Picker.EmojiData> {
  const module = await import('emoji-picker-react/data/emojis-zh')
  const data = module.default as Picker.EmojiData
  // The data calls its first group "people & body", though it opens with the smileys
  const smileys = { ...data.categories.smileys_people, name: SMILEYS_NAME } as Picker.CategoryConfig
  return { ...data, categories: { ...data.categories, smileys_people: smileys } }
}

const LABELS: Partial<Picker.PickerLabels> = {
  searchPlaceholder: '搜索表情',
  searchLabel: '搜索表情',
  searchClear: '清空',
  searchResultsNone: '没有匹配的表情',
  searchResultsOne: '找到 1 个表情',
  searchResultsMany: '找到 %n 个表情',
  searchResults: '搜索结果',
  categoryNavigation: '表情分类',
  loading: '正在载入',
  loadingError: '载入失败',
  retryLoading: '重试',
  skinToneNeutral: '默认肤色',
  skinToneLight: '浅肤色',
  skinToneMediumLight: '中浅肤色',
  skinToneMedium: '中等肤色',
  skinToneMediumDark: '中深肤色',
  skinToneDark: '深肤色',
}

const CATEGORY_ICONS: Record<string, Icon> = {
  suggested: ClockCounterClockwise,
  smileys_people: Smiley,
  animals_nature: PawPrint,
  food_drink: ForkKnife,
  travel_places: Airplane,
  activities: SoccerBall,
  objects: Lightbulb,
  symbols: Hash,
  flags: Flag,
}

const FOCUS_RING = 'outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-glaze-accent-500'

const COMPONENTS: Picker.PickerComponents = {
  Emoji({ emoji, className, ...props }) {
    return (
      <button
        {...props}
        className={cn(className, 'cursor-pointer rounded-icon', FOCUS_RING, emoji.isActive && 'bg-glaze-n50')}
      />
    )
  },
  CategoryHeader({ category: _category, className, ...props }) {
    return (
      <h3
        {...props}
        className={cn(className, 'flex items-center bg-glaze-n0 text-xs font-medium text-glaze-n600')}
      />
    )
  },
  CategoryButton({ category, className, children: _children, ...props }) {
    const CategoryIcon = CATEGORY_ICONS[category.id] ?? Sparkle
    return (
      <button
        {...props}
        title={category.name}
        className={cn(
          className,
          'glaze-hit-area flex size-7 cursor-pointer items-center justify-center rounded-icon transition-colors duration-150 [--glaze-hit-size:32px]',
          FOCUS_RING,
          category.isActive
            ? 'bg-glaze-accent-100 text-glaze-accent-700'
            : 'text-glaze-n500 hover:bg-glaze-n50 hover:text-glaze-n900',
        )}
      >
        <CategoryIcon size={16} weight={category.isActive ? 'fill' : 'regular'} aria-hidden />
      </button>
    )
  },
}

/** Emoji panel; put the search, categories, list and footer you need inside. Set the size with `className`. */
export function EmojiPicker({
  onEmojiSelect,
  emojiData = loadEmojiData,
  suggestedEmojisMode = 'recent',
  labels,
  className,
  children,
  ...props
}: EmojiPickerProps) {
  const mergedLabels = React.useMemo(() => ({ ...LABELS, ...labels }), [labels])
  return (
    <Picker.Root
      data-slot="emoji-picker"
      // Shares Tailwind's own base layer, so utilities win over the library's CSS
      cssLayer="base"
      emojiStyle="native"
      emojiData={emojiData}
      suggestedEmojisMode={suggestedEmojisMode}
      // A popover moves focus here itself; on a page the panel shouldn't take it
      autoFocusSearch={false}
      labels={mergedLabels}
      components={COMPONENTS}
      onEmojiClick={(details) => onEmojiSelect?.(details.emoji, details)}
      className={cn(
        'h-90 w-83 max-w-full overflow-hidden text-sm text-glaze-n900',
        className,
      )}
      {...props}
    >
      <Picker.Panel className="flex h-full min-h-0 flex-col">
        {children}
      </Picker.Panel>
    </Picker.Root>
  )
}

export interface EmojiPickerSearchProps extends Omit<React.ComponentProps<'div'>, 'children'> {
  /** Background: soft on white cards, white on the page background */
  surface?: InputSurface
  /** Height: sm 32px, md 40px */
  size?: InputSize
}

/** Search box; typing filters the list below. */
export function EmojiPickerSearch({
  surface = 'soft',
  size = 'sm',
  className,
  ...props
}: EmojiPickerSearchProps) {
  const { search } = Picker.useSearchState()
  const { clear } = Picker.useSearchActions()
  return (
    <div data-slot="emoji-picker-search" className={cn('shrink-0 px-3 pt-3 pb-1', className)} {...props}>
      <InputGroup surface={surface} size={size} className="px-3">
        <InputGroupAddon>
          <MagnifyingGlass size={15} aria-hidden />
        </InputGroupAddon>
        <Picker.SearchInput as={InputGroupInput} />
        {search && (
          <InputGroupAddon align="inline-end">
            <InputGroupButton aria-label="清空" onClick={clear} className="-mr-1">
              <X size={13} aria-hidden />
            </InputGroupButton>
          </InputGroupAddon>
        )}
      </InputGroup>
    </div>
  )
}

/** Row of group icons; click one to jump there. */
export function EmojiPickerCategories({
  className,
  ...props
}: React.ComponentProps<typeof Picker.CategoryNav>) {
  return (
    <Picker.CategoryNav
      data-slot="emoji-picker-categories"
      className={cn(
        'shrink-0 px-3 py-1.5 [&>[role=tablist]]:w-full [&>[role=tablist]]:justify-between [&>[role=tablist]]:p-0',
        className,
      )}
      {...props}
    />
  )
}

/** Scrolling grid of emojis, with the empty, loading and error states built in. */
export function EmojiPickerList({
  className,
  ...props
}: Omit<React.ComponentProps<typeof Picker.Viewport>, 'children'>) {
  return (
    <Picker.Viewport
      data-slot="emoji-picker-list"
      className={cn(
        'min-h-0 flex-1',
        '[&_[data-epr-part=variation-picker]]:rounded-overlay [&_[data-epr-part=variation-picker]]:border [&_[data-epr-part=variation-picker]]:border-glaze-n100 [&_[data-epr-part=variation-picker]]:bg-glaze-n0 [&_[data-epr-part=variation-picker]]:shadow-glaze-overlay',
        className,
      )}
      {...props}
    >
      <Picker.List />
      <Picker.Empty className="flex h-full items-center justify-center p-6 text-sm text-glaze-n600" />
      <Picker.Loading className="flex h-full items-center justify-center p-6 text-glaze-n500">
        <CircleNotch size={18} aria-hidden className="animate-spin motion-reduce:animate-none" />
      </Picker.Loading>
      <Picker.LoadError className="flex h-full flex-col items-center justify-center gap-2 p-6 text-sm text-glaze-n600">
        {({ retry }) => (
          <>
            载入失败
            <InputGroupButton onClick={retry} className="h-8 px-3 text-glaze-n700">
              <ArrowClockwise size={14} aria-hidden />
              重试
            </InputGroupButton>
          </>
        )}
      </Picker.LoadError>
    </Picker.Viewport>
  )
}

/** Bottom row for the preview and skin tones. */
export function EmojiPickerFooter({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="emoji-picker-footer"
      className={cn(
        'flex h-13 shrink-0 items-center justify-between gap-3 border-t border-glaze-n50 px-3',
        className,
      )}
      {...props}
    />
  )
}

/** The hovered or focused emoji with its name. */
export function EmojiPickerPreview({ className, children, ...props }: React.ComponentProps<'div'>) {
  const active = Picker.useActiveEmoji()
  return (
    <div
      data-slot="emoji-picker-preview"
      className={cn('flex min-w-0 flex-1 items-center gap-2.5', className)}
      {...props}
    >
      {active ? (
        <>
          <span aria-hidden className="text-2xl">
            {active.isCustom ? <img src={active.imageUrl} alt="" className="size-6" /> : active.emoji}
          </span>
          <span className="truncate text-sm text-glaze-n700">{active.names.at(-1)}</span>
        </>
      ) : (
        (children ?? <span className="text-sm text-glaze-n500">选一个表情</span>)
      )}
    </div>
  )
}

/** Skin tone for people and hands; opens sideways when clicked. */
export function EmojiPickerSkinTone({ className, ...props }: React.ComponentProps<typeof Picker.SkinTone>) {
  return (
    <Picker.SkinTone
      data-slot="emoji-picker-skin-tone"
      className={cn('shrink-0', className)}
      {...props}
    />
  )
}
```
