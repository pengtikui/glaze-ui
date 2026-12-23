import * as React from 'react'
import { Radio as BaseRadio } from '@base-ui/react/radio'
import { RadioGroup as BaseRadioGroup } from '@base-ui/react/radio-group'
import { CheckCircle } from '@phosphor-icons/react'
import { cn } from 'cn'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { HUE_PALETTES, TILE_THEMES, alpha, glass, type Hue } from '@/lib/tokens'

export interface PollCardProps extends CardTileProps {
  /** Poll question */
  question: string
  /** Poll options */
  options: PollOption[]
  /** Selected option ID (controlled) */
  value?: string
  /** Default selected option ID (uncontrolled) */
  defaultValue?: string
  /** Called when a poll option is picked or changed */
  onValueChange?: (optionId: string) => void
  /** Custom text for the total votes at the bottom */
  totalVotesLabel?: string
}

export interface PollOption {
  /** Unique option ID */
  id: string
  /** Option label */
  label: string
  /** Current votes */
  votes: number
  /** Progress bar accent hue */
  hue?: Hue
}

export function PollCard({
  question,
  options,
  value: controlledValue,
  defaultValue,
  onValueChange,
  totalVotesLabel,
  size = 's',
  tone = 'white',
  className,
  ...props
}: PollCardProps) {
  const theme = TILE_THEMES[tone]
  const [internalValue, setInternalValue] = React.useState<string | undefined>(defaultValue)
  const isControlled = controlledValue !== undefined
  const selectedId = isControlled ? controlledValue : internalValue
  const hasVoted = selectedId !== undefined

  const adjustedOptions = React.useMemo(() => {
    if (isControlled) {
      return options.map((opt) => ({ ...opt, count: opt.votes }))
    }
    return options.map((opt) => {
      const added = opt.id === selectedId ? 1 : 0
      const removed = opt.id === defaultValue ? 1 : 0
      return { ...opt, count: Math.max(0, opt.votes + added - removed) }
    })
  }, [isControlled, options, selectedId, defaultValue])

  const totalVotes = adjustedOptions.reduce((sum, opt) => sum + opt.count, 0)

  const trackBg = theme.dark
    ? alpha(theme.ink, 8)
    : theme.id === 'white'
      ? 'var(--glaze-n25)'
      : glass(0.54)

  const handleVote = (optionId: string) => {
    if (!isControlled) {
      setInternalValue(optionId)
    }
    onValueChange?.(optionId)
  }

  return (
    <Tile
      size={size}
      tone={tone}
      data-slot="poll-card"
      className={cn('justify-between gap-3', className)}
      {...props}
    >
      <div className="line-clamp-2 text-[15px] leading-5 font-semibold">{question}</div>

      <BaseRadioGroup
        aria-label={question}
        value={selectedId ?? null}
        onValueChange={(next) => {
          if (next != null) handleVote(next)
        }}
        className="flex flex-col gap-1.5"
      >
        {adjustedOptions.map((opt) => {
          const isSelected = selectedId === opt.id
          const pct = totalVotes > 0 ? Math.round((opt.count / totalVotes) * 100) : 0
          const accentColor = opt.hue ? HUE_PALETTES[opt.hue][500] : theme.accent
          const barBg = isSelected
            ? alpha(accentColor, theme.dark ? 32 : 24)
            : alpha(opt.hue ? accentColor : theme.ink, theme.dark ? 16 : 11)

          return (
            <BaseRadio.Root
              key={opt.id}
              value={opt.id}
              nativeButton
              render={<button type="button" />}
              className="relative flex w-full cursor-pointer items-center justify-between gap-2 overflow-hidden rounded-item border-0 px-3 py-2 text-left text-inherit transition-[box-shadow,filter] duration-150 ease-[cubic-bezier(0.2,0,0,1)] hover:brightness-[0.98] focus-visible:ring-2 focus-visible:ring-glaze-periwinkle-500 outline-none"
              style={{
                backgroundColor: trackBg,
                boxShadow: isSelected ? `inset 0 0 0 1.5px ${accentColor}` : undefined,
              }}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 rounded-item transition-[width] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
                style={{
                  width: hasVoted ? `${pct}%` : '0%',
                  backgroundColor: barBg,
                }}
              />
              <span className="relative z-10 flex min-w-0 items-center gap-1.5">
                {isSelected && (
                  <CheckCircle
                    size={14}
                    weight="fill"
                    className="shrink-0"
                    style={{ color: accentColor }}
                  />
                )}
                <span className={cn('truncate text-[13px] leading-4', isSelected ? 'font-semibold' : 'font-medium')}>
                  {opt.label}
                </span>
              </span>
              {hasVoted && (
                <span
                  className="relative z-10 shrink-0 font-glaze-mono text-[12px] font-semibold tabular-nums"
                  style={{ color: isSelected ? theme.ink : theme.soft }}
                >
                  {pct}%
                </span>
              )}
            </BaseRadio.Root>
          )
        })}
      </BaseRadioGroup>

      <div className="flex items-center justify-between gap-2 text-[12px]" style={{ color: theme.soft }}>
        <span className="truncate tabular-nums">
          {totalVotesLabel ?? `${totalVotes.toLocaleString('zh-CN')} 票`}
        </span>
        <span className="shrink-0">{hasVoted ? '已投票' : '点击投票'}</span>
      </div>
    </Tile>
  )
}
