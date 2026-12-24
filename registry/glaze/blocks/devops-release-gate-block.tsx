import * as React from 'react'
import { RocketLaunchIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { BulletTargetCard } from '@/components/cards/bullet-target-card'
import { MetricCard } from '@/components/cards/metric-card'
import {
  WebhookRetryCard,
  type WebhookAttempt,
} from '@/components/cards/webhook-retry-card'
import type { BulletItem } from '@/components/ui/bullet-chart'
import { Button } from '@/components/ui/button'
import { HoldButton } from '@/components/ui/hold-button'
import { StatusPill } from '@/components/ui/status-pill'
import { Tile } from '@/components/ui/tile'
import { useToast } from '@/components/ui/toast'
import { createChangeEventDetails, useControllableState, type ChangeEventDetails } from '@/lib/controllable'

export type DevOpsReleaseGateBlockChangeEventDetails = ChangeEventDetails<'item-press' | 'none'>

export interface DevOpsReleaseGateBlockProps
  extends Omit<React.ComponentProps<'section'>, 'title' | 'onSelect' | 'onSubmit' | 'onChange'> {
  /** Block title (optional; shows a header bar when set) */
  title?: string
  /** Subtitle (release environment or window) */
  subtitle?: string
  /** Current canary release version */
  releaseVersion?: string
  /** Stable version to roll back to */
  stableVersion?: string
  /** Average deploys per week */
  deployFrequency?: string | number
  /** Remaining SLO error budget percentage */
  sloBudgetRemaining?: string | number
  /** Canary rollout stage percentages */
  stages?: readonly number[]
  /** Current canary stage index; pass it together with onStageIndexChange to control it */
  stageIndex?: number
  /** Canary stage index selected by default */
  defaultStageIndex?: number
  /** Called with the next stage index when the canary is promoted or restarted */
  onStageIndexChange?: (stageIndex: number, eventDetails: DevOpsReleaseGateBlockChangeEventDetails) => void
  /** Rolled-back state; pass it together with onRolledBackChange to control it */
  rolledBack?: boolean
  /** Whether the block starts rolled back when it keeps that state itself */
  defaultRolledBack?: boolean
  /** Called with the next state when the release is rolled back or the canary restarts */
  onRolledBackChange?: (rolledBack: boolean, eventDetails: DevOpsReleaseGateBlockChangeEventDetails) => void
  /** SLO gate bullet chart metrics */
  gateMetrics?: readonly BulletItem[]
  /** Release hook delivery and retry config */
  webhook?: ReleaseWebhookConfig
  /** Called with the new traffic percentage when the canary is promoted */
  onPromote?: (trafficPct: number) => void
  /** Called with the stable version when rollback is confirmed with a long press */
  onRollback?: (stableVersion: string) => void
  /** Called with the first stage percentage when the canary restarts after a rollback */
  onRestartRollout?: (trafficPct: number) => void
  /** Called when the retry hook now button is clicked */
  onWebhookRetry?: () => void
}

export interface ReleaseWebhookConfig {
  /** Card title */
  title: string
  /** Callback URL */
  endpoint: string
  /** Most recent failure reason */
  errorMessage: string
  /** Retry queue records */
  attempts: WebhookAttempt[]
}

const DEFAULT_STAGES = [10, 25, 50, 100] as const

const DEFAULT_GATE_METRICS: BulletItem[] = [
  { label: '5xx 错误率', value: 0.04, target: 0.1, max: 0.3, unit: '%', hue: 'mint' },
  { label: 'P99 延迟', value: 42, target: 50, max: 100, unit: 'ms', hue: 'sky' },
  { label: '错误预算消耗', value: 13.6, target: 25, max: 100, unit: '%', hue: 'peach' },
]

const DEFAULT_WEBHOOK: ReleaseWebhookConfig = {
  title: '发布钩子投递',
  endpoint: 'POST https://ops.acme.dev/hooks/release',
  errorMessage: 'HTTP 502 Bad Gateway · 正在等待 15m 重试',
  attempts: [
    { delay: '即时', state: 'failed', code: '502' },
    { delay: '1m', state: 'failed', code: '502' },
    { delay: '5m', state: 'failed', code: '502' },
    { delay: '15m', state: 'retrying' },
    { delay: '1h', state: 'pending' },
  ],
}

export function DevOpsReleaseGateBlock({
  title,
  subtitle,
  releaseVersion = 'gateway-edge@v4.12.0',
  stableVersion = 'v4.11.4',
  deployFrequency = 14,
  sloBudgetRemaining = 86.4,
  stages = DEFAULT_STAGES,
  stageIndex: stageIndexProp,
  defaultStageIndex = 1,
  onStageIndexChange,
  rolledBack: rolledBackProp,
  defaultRolledBack = false,
  onRolledBackChange,
  gateMetrics = DEFAULT_GATE_METRICS,
  webhook = DEFAULT_WEBHOOK,
  onPromote,
  onRollback,
  onRestartRollout,
  onWebhookRetry,
  className,
  ...props
}: DevOpsReleaseGateBlockProps) {
  const toast = useToast()
  const safeStages = stages.length > 0 ? stages : DEFAULT_STAGES
  const [stageIdx, setStageIdx] = useControllableState<number, DevOpsReleaseGateBlockChangeEventDetails>(
    stageIndexProp,
    Math.min(Math.max(0, defaultStageIndex), safeStages.length - 1),
    onStageIndexChange,
  )
  const [rolledBack, setRolledBack] = useControllableState<boolean, DevOpsReleaseGateBlockChangeEventDetails>(
    rolledBackProp,
    defaultRolledBack,
    onRolledBackChange,
  )
  const trafficPct = rolledBack ? 0 : (safeStages[stageIdx] ?? safeStages[0])

  return (
    <section
      data-slot="devops-release-gate-block"
      className={cn('flex w-full flex-col gap-4', className)}
      {...props}
    >
      {(title || subtitle) && (
        <div>
          {title && (
            <h2 className="m-0 font-glaze-display text-xl leading-7 font-semibold text-glaze-sky-900">
              {title}
            </h2>
          )}
          {subtitle && (
            <p className="m-0 mt-1 text-sm leading-5 text-glaze-n700">{subtitle}</p>
          )}
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <MetricCard
          label="部署频率"
          value={deployFrequency}
          unit="/ 周"
          tone="aqua"
          className="min-h-36"
        />
        <MetricCard
          label="SLO 错误预算剩余"
          value={sloBudgetRemaining}
          unit="%"
          tone="mint"
          className="min-h-36"
        />
        <MetricCard
          label="当前灰度流量"
          value={trafficPct}
          unit="%"
          icon={<RocketLaunchIcon size={18} weight="duotone" />}
          tone="periwinkle"
          className="min-h-36"
        />
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="flex flex-col gap-4 lg:col-span-7">
          <BulletTargetCard
            title="发布卡点与错误预算"
            subtitle={rolledBack ? `已切回 ${stableVersion}` : releaseVersion}
            items={gateMetrics}
            size="f"
            tone="white"
          />

          <Tile
            size="f"
            tone="white"
            className="flex-row flex-wrap items-center justify-between gap-3 py-4"
          >
            <div className="flex items-center gap-2.5">
              <HoldButton
                size="sm"
                variant="danger"
                duration={1100}
                disabled={rolledBack}
                onConfirm={() => {
                  if (!setRolledBack(true, createChangeEventDetails('none'))) return
                  if (onRollback) {
                    onRollback(stableVersion)
                  } else {
                    toast({ title: `已触发生产紧急回滚至 ${stableVersion}`, status: 'warning' })
                  }
                }}
              >
                长按回滚
              </HoldButton>
              <StatusPill
                status={rolledBack ? 'warning' : trafficPct === 100 ? 'normal' : 'info'}
                size="sm"
              >
                {rolledBack ? '已回滚' : trafficPct === 100 ? '全量生效' : `灰度 ${trafficPct}%`}
              </StatusPill>
            </div>

            <div className="flex items-center gap-2">
              {rolledBack ? (
                <Button
                  size="sm"
                  variant="primary"
                  onClick={(event) => {
                    const initialPct = safeStages[0]
                    if (!setRolledBack(false, createChangeEventDetails('item-press', event))) return
                    setStageIdx(0, createChangeEventDetails('item-press', event))
                    if (onRestartRollout) {
                      onRestartRollout(initialPct)
                    } else {
                      toast({ title: `已重新开启 ${initialPct}% 灰度`, status: 'info' })
                    }
                  }}
                >
                  重新灰度
                </Button>
              ) : (
                <Button
                  size="sm"
                  variant="primary"
                  disabled={stageIdx >= safeStages.length - 1}
                  onClick={(event) => {
                    const next = Math.min(safeStages.length - 1, stageIdx + 1)
                    const nextPct = safeStages[next]
                    if (!setStageIdx(next, createChangeEventDetails('item-press', event))) return
                    if (onPromote) {
                      onPromote(nextPct)
                    } else {
                      toast({ title: `灰度流量已推进至 ${nextPct}%`, status: 'normal' })
                    }
                  }}
                >
                  {stageIdx >= safeStages.length - 1 ? '已全量' : `推进至 ${safeStages[stageIdx + 1]}%`}
                </Button>
              )}
            </div>
          </Tile>
        </div>

        <div className="lg:col-span-5">
          <WebhookRetryCard
            title={webhook.title}
            endpoint={webhook.endpoint}
            errorMessage={webhook.errorMessage}
            attempts={webhook.attempts}
            onRetry={onWebhookRetry}
            size="f"
            className="h-full"
          />
        </div>
      </div>
    </section>
  )
}
