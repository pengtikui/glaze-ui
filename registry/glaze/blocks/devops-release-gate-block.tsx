import * as React from 'react'
import { RocketLaunch } from '@phosphor-icons/react'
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

export interface DevOpsReleaseGateBlockProps
  extends Omit<React.ComponentProps<'section'>, 'title' | 'onSelect' | 'onSubmit' | 'onChange'> {
  /** 区块标题（可选，传入时显示顶部标题栏） */
  title?: string
  /** 副标题（发布环境或窗口说明） */
  subtitle?: string
  /** 当前灰度发布版本标识 */
  releaseVersion?: string
  /** 回滚目标稳定版本标识 */
  stableVersion?: string
  /** 周均部署频率数值 */
  deployFrequency?: string | number
  /** SLO 错误预算剩余百分比 */
  sloBudgetRemaining?: string | number
  /** 灰度放量阶段百分比列表 */
  stages?: readonly number[]
  /** 默认所处的灰度阶段索引 */
  defaultStageIndex?: number
  /** SLO 卡点子弹图指标 */
  gateMetrics?: readonly BulletItem[]
  /** 发布钩子投递与重试配置 */
  webhook?: ReleaseWebhookConfig
  /** 推进灰度流量时触发 */
  onPromote?: (trafficPct: number) => void
  /** 长按确认回滚时触发 */
  onRollback?: (stableVersion: string) => void
  /** 回滚后重新发起灰度时触发 */
  onRestartRollout?: (trafficPct: number) => void
  /** 点击钩子立即重试时触发 */
  onWebhookRetry?: () => void
}

export interface ReleaseWebhookConfig {
  /** 卡片标题 */
  title: string
  /** 回调地址 */
  endpoint: string
  /** 最近一次失败原因 */
  errorMessage: string
  /** 重试队列记录 */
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
  defaultStageIndex = 1,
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
  const [stageIdx, setStageIdx] = React.useState(() =>
    Math.min(Math.max(0, defaultStageIndex), safeStages.length - 1),
  )
  const [rolledBack, setRolledBack] = React.useState(false)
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
            <h2 className="m-0 font-glaze-display text-[22px] leading-[28px] font-semibold text-glaze-sky-900">
              {title}
            </h2>
          )}
          {subtitle && (
            <p className="m-0 mt-1 text-[14px] leading-[20px] text-glaze-n700">{subtitle}</p>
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
          icon={<RocketLaunch size={18} weight="duotone" />}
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
                  setRolledBack(true)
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
                  onClick={() => {
                    const initialPct = safeStages[0]
                    setRolledBack(false)
                    setStageIdx(0)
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
                  onClick={() => {
                    const next = Math.min(safeStages.length - 1, stageIdx + 1)
                    const nextPct = safeStages[next]
                    setStageIdx(next)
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
