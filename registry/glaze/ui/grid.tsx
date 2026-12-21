import * as React from 'react'
import { cn } from 'cn'

export interface GridProps extends React.ComponentProps<'div'> {}

/**
 * 4-column card grid; 2 columns on tablets, 1 on phones.
 * Fix the column count with `glaze-grid-cols-2` or `glaze-grid-cols-1`.
 */
export function Grid({ className, ...props }: GridProps) {
  return <div data-slot="grid" className={cn('glaze-grid', className)} {...props} />
}
