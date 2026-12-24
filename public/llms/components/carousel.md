# Carousel

> Horizontal or vertical set of slides to swipe through, built on Embla.

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/carousel
```

- **Registry JSON**: `/r/carousel.json`
- **Import Path**: `@/components/ui/carousel`
- **Exports**: `useCarousel`, `Carousel`, `CarouselContent`, `CarouselItem`, `CarouselControls`, `CarouselPrevious`, `CarouselNext`, `CarouselIndicators`, `CarouselIndicator`
- **NPM Dependencies**: `@base-ui/react`, `@phosphor-icons/react`, `cn`, `embla-carousel-react`
- **Registry Dependencies**: `@glaze/button`, `@glaze/controllable`, `@glaze/motion`, `@glaze/style`

## When to Use & Alternatives

- Browsing a set of similar items in limited space: recommended products, promotions, reviews, or onboarding screens

| Alternative | When to Choose It Instead |
| --- | --- |
| [Grid](/llms/components/grid.md) | There is room to show every card at once |
| [Tabs](/llms/components/tabs.md) | Panels have names and users jump straight to one of them |
| [ScrollArea](/llms/components/scroll-area.md) | Content scrolls freely, without snapping or paging buttons |
| [Stepper](/llms/components/stepper.md) | Ordered steps that need to show completion status |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `Tab / Shift + Tab` | Move focus between buttons, indicators, and slide content; focusing an off-screen slide scrolls to it |
| `← / →` | Go to the previous or next slide while focus is inside the carousel; swapped in right-to-left layouts |
| `↑ / ↓` | Go to the previous or next slide in a vertical carousel |

- **Reduced Motion**: Paging jumps straight to the target slide when the system prefers reduced motion

## API Reference

### useCarousel

Inherits standard Base UI / HTML element props.

### Carousel

Extends: `Omit<React.ComponentProps<'div'>, 'defaultValue'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value?` | `number` | — | Current position, starting at 0 (controlled) |
| `defaultValue?` | `number` | `0` | Initial position, starting at 0 (uncontrolled) |
| `onValueChange?` | `(value: number, eventDetails: CarouselChangeEventDetails) => void` | — | Called when the position changes; cancel it to go back |
| `orientation?` | `CarouselOrientation` | `'horizontal'` | Scroll direction; vertical needs a fixed height on CarouselContent |
| `opts?` | `CarouselOptions` | — | Embla options, e.g. `loop`, `align`, `slidesToScroll`, `dragFree` |
| `plugins?` | `CarouselPlugins` | — | Embla plugins, e.g. autoplay |
| `setApi?` | `(api: CarouselApi) => void` | — | Receives the Embla API once it is ready |

### CarouselContent

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### CarouselItem

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### CarouselControls

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### CarouselPrevious

Inherits standard Base UI / HTML element props.

### CarouselNext

Inherits standard Base UI / HTML element props.

### CarouselIndicators

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### CarouselIndicator

Extends: `Omit<React.ComponentProps<'button'>, 'value'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `number` | — | Position to go to, starting at 0 |

### Supporting Types

#### `CarouselState`

| Property | Type | Required |
| --- | --- | --- |
| `value` | `number` | Yes |
| `count` | `number` | Yes |
| `canScrollPrev` | `boolean` | Yes |
| `canScrollNext` | `boolean` | Yes |

#### `CarouselContextValue`

| Property | Type | Required |
| --- | --- | --- |
| `api` | `CarouselApi \| undefined` | Yes |
| `orientation` | `CarouselOrientation` | Yes |
| `scrollPrev` | `(event?: Event \| React.SyntheticEvent) => void` | Yes |
| `scrollNext` | `(event?: Event \| React.SyntheticEvent) => void` | Yes |
| `scrollTo` | `(value: number, event?: Event \| React.SyntheticEvent) => void` | Yes |

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-orientation` | Scroll direction (horizontal | vertical) |
| `data-active` | Present on the indicator of the current position |

### CSS Variables

- `--tile-accent`
- `--tile-track`

## Source Code

```tsx
import * as React from 'react'
import { useDirection } from '@base-ui/react/direction-provider'
import { mergeProps } from '@base-ui/react/merge-props'
import { CaretDown, CaretLeft, CaretRight, CaretUp } from '@phosphor-icons/react'
import useEmblaCarousel, { type UseEmblaCarouselType } from 'embla-carousel-react'
import { cn } from 'cn'
import { Button, type ButtonProps } from '@/components/ui/button'
import {
  createChangeEventDetails,
  createPressEventDetails,
  type ChangeEventDetails,
} from '@/lib/controllable'
import { useReducedMotionPreference } from '@/lib/motion'

type EmblaParameters = Parameters<typeof useEmblaCarousel>

export type CarouselApi = NonNullable<UseEmblaCarouselType[1]>
/** Embla options. Set the axis with `orientation`, the start with `defaultValue`, and RTL with `<DirectionProvider>`. */
export type CarouselOptions = Omit<
  NonNullable<EmblaParameters[0]>,
  'axis' | 'direction' | 'startIndex'
>
export type CarouselPlugins = NonNullable<EmblaParameters[1]>
export type CarouselOrientation = 'horizontal' | 'vertical'

/** `none` when code moved it, such as an autoplay plugin */
export type CarouselChangeEventDetails = ChangeEventDetails<'drag' | 'trigger-press' | 'keyboard' | 'none'>

export interface CarouselProps extends Omit<React.ComponentProps<'div'>, 'defaultValue'> {
  /** Current position, starting at 0 (controlled) */
  value?: number
  /** Initial position, starting at 0 (uncontrolled) */
  defaultValue?: number
  /** Called when the position changes; cancel it to go back */
  onValueChange?: (value: number, eventDetails: CarouselChangeEventDetails) => void
  /** Scroll direction; vertical needs a fixed height on CarouselContent */
  orientation?: CarouselOrientation
  /** Embla options, e.g. `loop`, `align`, `slidesToScroll`, `dragFree` */
  opts?: CarouselOptions
  /** Embla plugins, e.g. autoplay */
  plugins?: CarouselPlugins
  /** Receives the Embla API once it is ready */
  setApi?: (api: CarouselApi) => void
}

interface CarouselState {
  /** Current position, starting at 0 */
  value: number
  /** Number of positions; fewer than the slides when several show at once */
  count: number
  canScrollPrev: boolean
  canScrollNext: boolean
}

export interface CarouselContextValue extends CarouselState {
  /** Embla API; undefined until mounted */
  api: CarouselApi | undefined
  orientation: CarouselOrientation
  /** Pass the event behind the move, and `onValueChange` reports it */
  scrollPrev: (event?: Event | React.SyntheticEvent) => void
  scrollNext: (event?: Event | React.SyntheticEvent) => void
  scrollTo: (value: number, event?: Event | React.SyntheticEvent) => void
}

const CarouselContext = React.createContext<CarouselContextValue | null>(null)
const CarouselViewportContext = React.createContext<UseEmblaCarouselType[0] | undefined>(undefined)

/** State and actions of the surrounding `<Carousel>`. */
export function useCarousel() {
  const ctx = React.useContext(CarouselContext)
  if (!ctx) throw new Error('Carousel parts must be used inside <Carousel>.')
  return ctx
}

/** These use the arrow keys themselves */
const TEXT_ENTRY = 'input, textarea, select, [contenteditable]:not([contenteditable="false"])'
/** At either end one of the buttons is disabled but keeps focus */
const END_BUTTON =
  '[data-slot=carousel-previous][data-disabled], [data-slot=carousel-next][data-disabled]'

/** Slides that move by dragging, buttons or arrow keys. Name it with `aria-label` or `aria-labelledby`. */
export function Carousel({
  value: controlledValue,
  defaultValue = 0,
  onValueChange,
  orientation = 'horizontal',
  opts,
  plugins,
  setApi,
  className,
  ...props
}: CarouselProps) {
  const direction = useDirection()
  const reducedMotion = useReducedMotionPreference()
  const [viewportRef, api] = useEmblaCarousel(
    {
      ...opts,
      ...(reducedMotion && { duration: 0 }),
      axis: orientation === 'vertical' ? 'y' : 'x',
      direction,
    },
    plugins,
  )

  const [state, setState] = React.useState<CarouselState>({
    value: controlledValue ?? defaultValue,
    count: 0,
    canScrollPrev: false,
    canScrollNext: false,
  })
  // The position the owner knows about: the last one passed in or reported
  const knownValue = React.useRef(state.value)
  // What is moving the slides right now; Embla's own events don't say
  const cause = React.useRef<Event | React.SyntheticEvent | 'drag' | undefined>(undefined)
  const onValueChangeRef = React.useRef(onValueChange)
  React.useEffect(() => {
    onValueChangeRef.current = onValueChange
  }, [onValueChange])

  React.useEffect(() => {
    if (!api) return

    const update = () => {
      // Hidden, e.g. in an inactive tab: nothing can be measured, so keep the position for later
      if (!api.rootNode().offsetWidth) return
      const next = api.selectedScrollSnap()
      if (next !== knownValue.current) {
        const eventDetails: CarouselChangeEventDetails =
          cause.current === 'drag'
            ? createChangeEventDetails('drag')
            : createPressEventDetails(cause.current)
        onValueChangeRef.current?.(next, eventDetails)
        if (eventDetails.isCanceled) {
          // Selecting the old position again runs this function once more
          api.scrollTo(knownValue.current)
          return
        }
        knownValue.current = next
      }
      setState({
        value: next,
        count: api.scrollSnapList().length,
        canScrollPrev: api.canScrollPrev(),
        canScrollNext: api.canScrollNext(),
      })
    }
    const restore = () => {
      if (api.selectedScrollSnap() !== knownValue.current) api.scrollTo(knownValue.current, true)
      update()
    }

    const startDrag = () => {
      cause.current = 'drag'
    }
    const settle = () => {
      cause.current = undefined
    }

    restore()
    api
      .on('select', update)
      .on('reInit', restore)
      .on('pointerDown', startDrag)
      .on('settle', settle)
    return () => {
      api
        .off('select', update)
        .off('reInit', restore)
        .off('pointerDown', startDrag)
        .off('settle', settle)
    }
  }, [api])

  // Depends on state.value too, so the slides return when the owner keeps the old value
  React.useEffect(() => {
    if (!api || controlledValue === undefined) return
    knownValue.current = controlledValue
    if (api.selectedScrollSnap() !== controlledValue) api.scrollTo(controlledValue)
  }, [api, controlledValue, state.value])

  React.useEffect(() => {
    if (api) setApi?.(api)
  }, [api, setApi])

  const ctx = React.useMemo<CarouselContextValue>(
    () => ({
      ...state,
      api,
      orientation,
      scrollPrev(event) {
        cause.current = event
        api?.scrollPrev()
      },
      scrollNext(event) {
        cause.current = event
        api?.scrollNext()
      },
      scrollTo(value, event) {
        cause.current = event
        api?.scrollTo(value)
      },
    }),
    [state, api, orientation],
  )

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
    const target = event.target as HTMLElement
    // Events from popups opened inside a slide bubble here through React, but not through the DOM
    if (!event.currentTarget.contains(target) || target.closest(TEXT_ENTRY)) return
    // Something inside already used the key; Base UI also cancels every key on a disabled button
    if (event.defaultPrevented && !target.closest(END_BUTTON)) return

    const [prevKey, nextKey] =
      orientation === 'vertical'
        ? ['ArrowUp', 'ArrowDown']
        : direction === 'rtl'
          ? ['ArrowRight', 'ArrowLeft']
          : ['ArrowLeft', 'ArrowRight']
    if (event.key !== prevKey && event.key !== nextKey) return
    event.preventDefault()
    if (event.key === prevKey) ctx.scrollPrev(event)
    else ctx.scrollNext(event)
  }

  return (
    <CarouselContext.Provider value={ctx}>
      <CarouselViewportContext.Provider value={viewportRef}>
        <div
          data-slot="carousel"
          data-orientation={orientation}
          role="region"
          aria-roledescription="轮播"
          className={cn(
            'relative flex w-full min-w-0 gap-4',
            orientation === 'vertical' ? 'flex-row items-center' : 'flex-col',
            className,
          )}
          {...mergeProps<'div'>({ onKeyDown: handleKeyDown }, props)}
        />
      </CarouselViewportContext.Provider>
    </CarouselContext.Provider>
  )
}

/**
 * The row (or column) of slides; `className` goes on the row itself, inside the clipping viewport.
 * Slides are 16px apart: for another gap, change `-ml-4` here and `pl-4` on CarouselItem together (`-mt-4` / `pt-4` when vertical).
 */
export function CarouselContent({ className, ...props }: React.ComponentProps<'div'>) {
  const { orientation } = useCarousel()
  const viewportRef = React.useContext(CarouselViewportContext)
  const vertical = orientation === 'vertical'

  return (
    <div
      ref={viewportRef}
      data-slot="carousel-viewport"
      className={cn('min-w-0 overflow-hidden', vertical ? 'flex-1' : 'w-full')}
    >
      <div
        data-slot="carousel-content"
        className={cn(
          // No text selection: with a mouse it would start on every drag
          'flex select-none',
          // Leave the other axis and pinch zoom to the browser on touch screens
          vertical ? '-mt-4 touch-pan-x touch-pinch-zoom flex-col' : '-ml-4 touch-pan-y touch-pinch-zoom',
          className,
        )}
        {...props}
      />
    </div>
  )
}

/** One slide, full width by default; use `basis-1/2`, `basis-1/3`… to show several at once. */
export function CarouselItem({ className, ...props }: React.ComponentProps<'div'>) {
  const { orientation } = useCarousel()
  return (
    <div
      data-slot="carousel-item"
      role="group"
      aria-roledescription="幻灯片"
      className={cn(
        'min-w-0 shrink-0 grow-0 basis-full',
        orientation === 'vertical' ? 'pt-4' : 'pl-4',
        className,
      )}
      {...props}
    />
  )
}

/** Holds the buttons and indicators: below the slides, or beside them when vertical. */
export function CarouselControls({ className, ...props }: React.ComponentProps<'div'>) {
  const { orientation } = useCarousel()
  return (
    <div
      data-slot="carousel-controls"
      className={cn(
        'flex shrink-0 items-center justify-center gap-3',
        orientation === 'vertical' && 'flex-col',
        className,
      )}
      {...props}
    />
  )
}

/** Goes back one position; disabled at the start unless `opts.loop` is on. */
export function CarouselPrevious({
  variant = 'secondary',
  size = 'icon',
  disabled,
  children,
  ...props
}: ButtonProps) {
  const { orientation, canScrollPrev, scrollPrev } = useCarousel()
  const direction = useDirection()
  const Icon =
    orientation === 'vertical' ? CaretUp : direction === 'rtl' ? CaretRight : CaretLeft

  return (
    <Button
      data-slot="carousel-previous"
      variant={variant}
      size={size}
      aria-label={children == null ? '上一张' : undefined}
      disabled={disabled ?? !canScrollPrev}
      // Keep focus at the first slide, so the arrow keys still work
      focusableWhenDisabled
      {...mergeProps<typeof Button>({ onClick: scrollPrev }, props)}
    >
      {children ?? <Icon size={16} weight="bold" />}
    </Button>
  )
}

/** Goes forward one position; disabled at the end unless `opts.loop` is on. */
export function CarouselNext({
  variant = 'secondary',
  size = 'icon',
  disabled,
  children,
  ...props
}: ButtonProps) {
  const { orientation, canScrollNext, scrollNext } = useCarousel()
  const direction = useDirection()
  const Icon =
    orientation === 'vertical' ? CaretDown : direction === 'rtl' ? CaretLeft : CaretRight

  return (
    <Button
      data-slot="carousel-next"
      variant={variant}
      size={size}
      aria-label={children == null ? '下一张' : undefined}
      disabled={disabled ?? !canScrollNext}
      // Keep focus at the last slide, so the arrow keys still work
      focusableWhenDisabled
      {...mergeProps<typeof Button>({ onClick: scrollNext }, props)}
    >
      {children ?? <Icon size={16} weight="bold" />}
    </Button>
  )
}

/** One dot per position, or your own CarouselIndicator items in children. */
export function CarouselIndicators({
  className,
  children,
  ...props
}: React.ComponentProps<'div'>) {
  const { orientation, count } = useCarousel()
  return (
    <div
      data-slot="carousel-indicators"
      role="group"
      aria-label="选择位置"
      className={cn(
        'flex items-center justify-center',
        // Hold the space: the number of dots is only known once the slides are measured
        orientation === 'vertical' ? 'min-w-5 flex-col' : 'min-h-5',
        className,
      )}
      {...props}
    >
      {children ??
        (count > 1 &&
          Array.from({ length: count }, (_, index) => (
            <CarouselIndicator key={index} value={index} />
          )))}
    </div>
  )
}

export interface CarouselIndicatorProps extends Omit<React.ComponentProps<'button'>, 'value'> {
  /** Position to go to, starting at 0 */
  value: number
}

/** Goes to one position. The background fills only the dot; the padding around it is clickable too. */
export function CarouselIndicator({
  value,
  className,
  ...props
}: CarouselIndicatorProps) {
  const { orientation, value: current, scrollTo } = useCarousel()
  const active = value === current

  return (
    <button
      type="button"
      data-slot="carousel-indicator"
      data-active={active ? '' : undefined}
      aria-label={`第 ${value + 1} 张`}
      aria-current={active ? 'true' : undefined}
      className={cn(
        'glaze-hit-area shrink-0 cursor-pointer rounded-full bg-clip-content p-1.5 outline-none [--glaze-hit-size:32px]',
        'transition-[width,height,background-color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none',
        'focus-visible:ring-2 focus-visible:ring-glaze-accent-500',
        active && orientation === 'horizontal' ? 'w-8' : 'w-5',
        active && orientation === 'vertical' ? 'h-8' : 'h-5',
        active
          ? 'bg-[color:var(--tile-accent,var(--glaze-accent-500))]'
          : 'bg-[color:var(--tile-track,var(--glaze-n300))]',
        className,
      )}
      {...mergeProps<'button'>({ onClick: (event) => scrollTo(value, event) }, props)}
    />
  )
}
```
