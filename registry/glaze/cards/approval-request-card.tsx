import * as React from 'react'
import { ArrowCounterClockwiseIcon, CheckIcon, XIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { HueTag } from '@/components/ui/hue-tag'
import { StatusPill } from '@/components/ui/status-pill'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { TILE_THEMES, alpha, glass, type Hue } from '@/lib/tokens'

export type ApprovalState = 'pending' | 'approved' | 'rejected'

export interface ApprovalRequestCardProps extends CardTileProps<'w' | 'f'> {
  /** Approval item title */
  title: string
  /** Approval category tag (e.g. expense claim, release approval) */
  category?: string
  /** Requester info */
  requester: ApprovalRequester
  /** Approval summary */
  summary: string
  /** Amount or key metadata (e.g. `¥12,800`) */
  amountOrMeta?: string
  /** Submission time text */
  submittedAt?: string
  /** Approval state (controlled) */
  state?: ApprovalState
  /** Default approval state (uncontrolled) */
  defaultState?: ApprovalState
  /** Called with the approve or reject decision */
  onDecision?: (decision: 'approved' | 'rejected') => void
}

export interface ApprovalRequester {
  /** Requester name */
  name: string
  /** Title or department */
  role?: string
  /** Avatar initials */
  initials: string
  /** Avatar hue */
  hue: Hue
  /** Optional avatar image URL */
  avatarSrc?: string
}

export function ApprovalRequestCard({
  title,
  category,
  requester,
  summary,
  amountOrMeta,
  submittedAt,
  state: controlledState,
  defaultState = 'pending',
  onDecision,
  size = 'w',
  tone = 'white',
  className,
  ...props
}: ApprovalRequestCardProps) {
  const theme = TILE_THEMES[tone]
  const [internalState, setInternalState] = React.useState<ApprovalState>(defaultState)
  const isControlled = controlledState !== undefined
  const currentState = isControlled ? controlledState : internalState

  const decide = (next: 'approved' | 'rejected') => {
    if (!isControlled) {
      setInternalState(next)
    }
    onDecision?.(next)
  }

  const revert = () => {
    if (!isControlled) {
      setInternalState('pending')
    }
  }

  const revertBg = theme.dark
    ? alpha(theme.ink, 14)
    : theme.id === 'white'
      ? 'var(--glaze-n50)'
      : glass(0.6)

  return (
    <Tile
      size={size}
      tone={tone}
      data-slot="approval-request-card"
      className={cn('justify-between gap-3', className)}
      {...props}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0 flex-1 basis-32">
          <div className="flex flex-wrap items-center gap-2">
            {category && (
              <HueTag hue={requester.hue} size="xs">
                {category}
              </HueTag>
            )}
            <span className="truncate font-glaze-display text-base leading-6 font-semibold">
              {title}
            </span>
          </div>
          <p
            className="mt-1.5 line-clamp-2 text-sm leading-5"
            style={{ color: theme.soft }}
          >
            {summary}
          </p>
        </div>

        {(amountOrMeta || submittedAt) && (
          <div className="ms-auto flex shrink-0 flex-col items-end gap-0.5 text-end">
            {amountOrMeta && (
              <span className="font-glaze-display text-xl leading-6 font-semibold whitespace-nowrap tabular-nums">
                {amountOrMeta}
              </span>
            )}
            {submittedAt && (
              <span className="text-xs whitespace-nowrap" style={{ color: theme.soft }}>
                {submittedAt}
              </span>
            )}
          </div>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <Avatar size="sm" hue={requester.hue}>
            {requester.avatarSrc && <AvatarImage src={requester.avatarSrc} alt={requester.name} />}
            <AvatarFallback>{requester.initials}</AvatarFallback>
          </Avatar>
          <div className="min-w-0">
            <div className="truncate text-sm leading-4 font-semibold">{requester.name}</div>
            {requester.role && (
              <div className="truncate text-xs leading-4" style={{ color: theme.soft }}>
                {requester.role}
              </div>
            )}
          </div>
        </div>

        {currentState === 'pending' ? (
          <div className="flex shrink-0 items-center gap-2">
            <Button
              size="sm"
              variant={theme.dark ? 'dark-surface' : 'secondary'}
              onClick={() => decide('rejected')}
            >
              <XIcon size={14} weight="bold" />
              驳回
            </Button>
            <Button
              size="sm"
              variant={theme.dark ? 'dark-surface' : 'primary'}
              onClick={() => decide('approved')}
            >
              <CheckIcon size={14} weight="bold" />
              通过
            </Button>
          </div>
        ) : (
          <div className="flex shrink-0 items-center gap-2">
            <StatusPill
              status={currentState === 'approved' ? 'normal' : 'error'}
              size="sm"
            >
              {currentState === 'approved' ? '已通过' : '已驳回'}
            </StatusPill>
            {!isControlled && (
              <button
                type="button"
                onClick={revert}
                className="inline-flex cursor-pointer items-center gap-1 rounded-full border-0 px-2.5 py-1 text-xs font-medium transition-opacity hover:opacity-80 focus-visible:ring-2 focus-visible:ring-glaze-accent-500 outline-none"
                style={{ backgroundColor: revertBg, color: theme.soft }}
              >
                <ArrowCounterClockwiseIcon size={12} weight="bold" />
                撤销
              </button>
            )}
          </div>
        )}
      </div>
    </Tile>
  )
}
