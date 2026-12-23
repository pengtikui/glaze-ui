import * as React from 'react'
import { Radio as BaseRadio } from '@base-ui/react/radio'
import { cn } from 'cn'

/** The radio itself, used inside RadioGroup; compose the text label with an outer `<label>` or Field. Renders the default dot when children is omitted. */
export function Radio({
  className,
  children,
  ...props
}: React.ComponentProps<typeof BaseRadio.Root>) {
  return (
    <BaseRadio.Root
      data-slot="radio"
      className={cn(
        'glaze-hit-area [--glaze-hit-size:32px] relative box-border inline-flex h-5 w-5 shrink-0 cursor-pointer items-center justify-center rounded-full border-[1.5px] p-0 outline-none',
        'transition-[transform,border-color,background-color] duration-150 ease-[cubic-bezier(0.2,0,0,1)] active:[transform:scale(0.97)]',
        'border-glaze-n400 bg-glaze-n0 hover:border-glaze-n600',
        'data-checked:border-glaze-n900 data-checked:bg-glaze-inverse',
        'focus-visible:ring-2 focus-visible:ring-glaze-accent-500 focus-visible:ring-offset-2',
        'data-disabled:pointer-events-none data-disabled:opacity-45',
        className,
      )}
      {...props}
    >
      {children ?? <RadioIndicator />}
    </BaseRadio.Root>
  )
}

/** Dot shown when checked. */
export function RadioIndicator({
  className,
  ...props
}: React.ComponentProps<typeof BaseRadio.Indicator>) {
  return (
    <BaseRadio.Indicator
      data-slot="radio-indicator"
      className={cn(
        'pointer-events-none h-2 w-2 rounded-full bg-glaze-on-inverse transition-[opacity,transform] duration-150 ease-[cubic-bezier(0.2,0,0,1)] data-ending-style:[transform:scale(0.4)] data-ending-style:opacity-0 data-starting-style:[transform:scale(0.4)] data-starting-style:opacity-0',
        className,
      )}
      {...props}
    />
  )
}
