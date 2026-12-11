import * as React from 'react'
import { cn } from 'cn'

export interface GridProps extends React.ComponentProps<'div'> {}

/**
 * 4 列卡片栅格，平板 2 列、手机 1 列。
 * 固定列数加 `glaze-grid-cols-2` 或 `glaze-grid-cols-1`。
 */
export function Grid({ className, ...props }: GridProps) {
  return <div data-slot="grid" className={cn('glaze-grid', className)} {...props} />
}
