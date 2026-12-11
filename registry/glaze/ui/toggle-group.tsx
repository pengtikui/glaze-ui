import * as React from 'react'
import { ToggleGroup as BaseToggleGroup } from '@base-ui/react/toggle-group'
import { cn } from 'cn'
import { Toggle, type ToggleProps } from '@/components/ui/toggle'

export interface ToggleGroupProps extends React.ComponentProps<typeof BaseToggleGroup> {
  /** 组内按钮的默认尺寸 */
  size?: 'sm' | 'md'
}

const ToggleGroupSizeContext = React.createContext<'sm' | 'md' | undefined>(undefined)

export function ToggleGroup({ size, className, ...props }: ToggleGroupProps) {
  return (
    <ToggleGroupSizeContext.Provider value={size}>
      <BaseToggleGroup
        data-slot="toggle-group"
        data-size={size}
        className={cn('inline-flex items-center gap-1 rounded-full bg-glaze-n50 p-1', className)}
        {...props}
      />
    </ToggleGroupSizeContext.Provider>
  )
}

/** 组内的一个按钮，`size` 默认取 ToggleGroup 的设置。 */
export function ToggleGroupItem({ size, ...props }: ToggleProps) {
  const groupSize = React.useContext(ToggleGroupSizeContext)
  return <Toggle data-slot="toggle-group-item" size={size ?? groupSize} {...props} />
}
