import * as React from 'react'
import { cn } from 'cn'
import { MagnifyingGlassIcon } from '@phosphor-icons/react'
import {
  Command,
  CommandDialog,
  CommandDialogContent,
  CommandDialogDescription,
  CommandDialogTitle,
  CommandEmpty,
  CommandFooter,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandShortcut,
} from '@/components/ui/command'
import { Kbd } from '@/components/ui/kbd'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { PRESS_CLASS } from '@/lib/motion'
import { alpha, TILE_THEMES, type TileTone, glass } from '@/lib/tokens'

export interface CommandPaletteBarCardProps extends CardTileProps<'f'> {
  /** Placeholder of the search trigger and the palette input */
  placeholder?: string
  /** Commands shown as buttons and listed in the palette, with their shortcut text */
  quickActions: { label: string; shortcut: string }[]
  /** Called with the command label when a button or palette item is chosen */
  onAction?: (label: string) => void
  /** Card background */
  tone?: TileTone
}

export function CommandPaletteBarCard({
  placeholder = '搜索命令…',
  quickActions,
  onAction,
  tone = 'ink',
  size = 'f',
  className,
  ...props
}: CommandPaletteBarCardProps) {
  const [open, setOpen] = React.useState(false)
  const [query, setQuery] = React.useState('')
  const theme = TILE_THEMES[tone]

  return (
    <>
      <Tile size={size} tone={tone} className={cn('@container justify-center gap-4 p-5', className)} data-slot="command-palette-bar-card" {...props}>
        <div className="flex flex-col gap-3 @xl:flex-row @xl:items-center">
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="flex h-11 min-w-0 cursor-pointer items-center justify-between gap-3 rounded-full bg-glaze-n0 px-4 text-start text-sm transition-colors outline-none hover:bg-glaze-n25 focus-visible:ring-2 focus-visible:ring-glaze-accent-500 @xl:flex-1"
          >
            <span className="flex min-w-0 items-center gap-2.5">
              <MagnifyingGlassIcon size={16} weight="bold" className="shrink-0 text-glaze-n500" />
              <span className="truncate text-glaze-n600">{placeholder}</span>
            </span>
            <Kbd size="md" className="px-2.5">
              ⌘K
            </Kbd>
          </button>

          <div className="flex flex-wrap gap-2">
            {quickActions.map((a) => (
              <button
                key={a.label}
                type="button"
                onClick={() => onAction?.(a.label)}
                className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-3.5 py-2 text-xs font-medium whitespace-nowrap hover:brightness-95 ${PRESS_CLASS}`}
                style={{
                  backgroundColor: theme.dark
                    ? alpha(theme.ink, 12)
                    : theme.id === 'white'
                      ? 'var(--glaze-n50)'
                      : glass(0.7),
                  color: theme.ink,
                }}
              >
                <span>{a.label}</span>
                <span className="font-glaze-mono text-xs" style={{ color: theme.soft }}>
                  {a.shortcut}
                </span>
              </button>
            ))}
          </div>
        </div>
      </Tile>

      <CommandDialog
        open={open}
        onOpenChange={(next) => {
          setOpen(next)
          if (!next) setQuery('')
        }}
      >
        <CommandDialogContent className="max-w-[520px]">
          <CommandDialogTitle>命令面板</CommandDialogTitle>
          <CommandDialogDescription>搜索并执行命令</CommandDialogDescription>
          <Command loop>
            <CommandInput
              autoFocus
              value={query}
              onValueChange={setQuery}
              placeholder={placeholder}
            />
            <CommandList>
              <CommandEmpty>没有匹配的命令</CommandEmpty>
              <CommandGroup heading="快捷命令">
                {quickActions.map((a) => (
                  <CommandItem
                    key={a.label}
                    value={a.label}
                    keywords={[a.shortcut]}
                    onSelect={() => {
                      onAction?.(a.label)
                      setOpen(false)
                      setQuery('')
                    }}
                  >
                    <span className="font-semibold">{a.label}</span>
                    <CommandShortcut>{a.shortcut}</CommandShortcut>
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
            <CommandFooter>
              <span>↑↓ 选择 · Enter 执行 · Esc 关闭</span>
              <span>{quickActions.length} 条命令</span>
            </CommandFooter>
          </Command>
        </CommandDialogContent>
      </CommandDialog>
    </>
  )
}
