import * as React from 'react'
import { cn } from 'cn'

export interface AspectRatioProps extends React.ComponentProps<'div'> {
  /** Width divided by height, such as 16 / 9 */
  ratio: number
}

/** Box that keeps its ratio at any width. Fill it with `size-full` content, plus `object-cover` for images; taller content overflows. */
export function AspectRatio({ ratio, className, style, ...props }: AspectRatioProps) {
  return (
    <div
      data-slot="aspect-ratio"
      style={{ '--aspect-ratio': ratio, ...style } as React.CSSProperties}
      className={cn('relative aspect-(--aspect-ratio) min-h-0 w-full', className)}
      {...props}
    />
  )
}
