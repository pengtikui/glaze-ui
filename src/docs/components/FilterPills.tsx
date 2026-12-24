import type * as React from 'react'
import { cn } from 'cn'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

export interface FilterPillsProps {
  value: string
  onValueChange: (value: string) => void
  options: { value: string; label: React.ReactNode }[]
  'aria-label': string
  className?: string
}

/** Single-choice filter above a list. One option is always on. */
export function FilterPills({ value, onValueChange, options, className, ...props }: FilterPillsProps) {
  return (
    <ToggleGroup
      size="sm"
      value={[value]}
      onValueChange={([next]) => next && onValueChange(next as string)}
      className={cn('flex flex-wrap gap-1.5 rounded-none bg-transparent p-0', className)}
      {...props}
    >
      {options.map((option) => (
        <ToggleGroupItem key={option.value} value={option.value} className="bg-glaze-n0">
          {option.label}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  )
}
