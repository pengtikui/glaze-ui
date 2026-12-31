import * as React from 'react'
import { cn } from 'cn'
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandShortcut,
} from '@/components/ui/command'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { TILE_THEMES, type TileTone } from '@/lib/tokens'

export interface CommandLauncherItem {
  label: string
  shortcut?: string
  group?: string
}

export interface CommandLauncherCardProps extends CardTileProps<'w' | 't' | 'l'> {
  /** Heading of the card */
  title?: string
  /** Hint shown in the empty search field */
  placeholder?: string
  /** Commands in the list */
  items: CommandLauncherItem[]
  /** Called with the command label when a command is chosen */
  onSelect?: (label: string) => void
  /** Card background */
  tone?: TileTone
}

export function CommandLauncherCard({
  title = '快捷命令',
  placeholder = '搜索命令…',
  items,
  onSelect,
  tone = 'white',
  size = 'w',
  className,
  ...props
}: CommandLauncherCardProps) {
  const theme = TILE_THEMES[tone]
  const [lastTriggered, setLastTriggered] = React.useState<string | null>(null)

  return (
    <Tile size={size} tone={tone} className={cn('justify-between gap-2.5 p-5', className)} data-slot="command-launcher-card" {...props}>
      <div className="flex items-center justify-between gap-2 px-1">
        <span className="text-sm font-semibold" style={{ color: theme.soft }}>
          {title}
        </span>
        {lastTriggered && (
          <span
            className="rounded-full px-2.5 py-0.5 text-xs font-medium"
            style={{ backgroundColor: theme.track, color: theme.ink }}
          >
            已执行：{lastTriggered}
          </span>
        )}
      </div>

      <Command className="rounded-inner bg-glaze-n25/80">
        <CommandInput placeholder={placeholder} className="h-10 text-sm" />
        <CommandList className="max-h-30 p-1">
          <CommandEmpty className="py-4 text-xs">没有匹配的命令</CommandEmpty>
          <CommandGroup>
            {items.map((item) => (
              <CommandItem
                key={item.label}
                value={item.label}
                onSelect={() => {
                  setLastTriggered(item.label)
                  onSelect?.(item.label)
                }}
                className="py-1.5 text-sm"
              >
                <span className="truncate font-medium">{item.label}</span>
                {item.shortcut && <CommandShortcut>{item.shortcut}</CommandShortcut>}
              </CommandItem>
            ))}
          </CommandGroup>
        </CommandList>
      </Command>
    </Tile>
  )
}
