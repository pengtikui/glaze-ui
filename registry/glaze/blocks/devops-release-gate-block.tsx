import * as React from 'react'
import { RocketLaunch } from '@phosphor-icons/react'
import { WebhookRetryCard } from '@/components/cards/webhook-retry-card'
import { BulletChart } from '@/components/ui/bullet-chart'
import { Button } from '@/components/ui/button'
import { HoldButton } from '@/components/ui/hold-button'
import { RollingNumber } from '@/components/ui/rolling-number'
import { StatusPill } from '@/components/ui/status-pill'
import { Tile } from '@/components/ui/tile'
import { useToast } from '@/components/ui/toast'

const STAGES = [10, 25, 50, 100] as const

export function DevOpsReleaseGateBlock() {
  const toast = useToast()
  const [stageIdx, setStageIdx] = React.useState(1)
  const [rolledBack, setRolledBack] = React.useState(false)
  const trafficPct = rolledBack ? 0 : STAGES[stageIdx] ?? 25

  return (
    <section className="flex w-full flex-col gap-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Tile size="s" tone="aqua" className="min-h-34 justify-between">
          <span className="text-[13px] font-semibold">部署频率</span>
          <div>
            <div className="font-glaze-display text-[32px] font-bold tabular-nums">14 / 周</div>
            <div className="mt-1 text-[12px] opacity-75">变更前置时间 22 分钟</div>
          </div>
        </Tile>
        <Tile size="s" tone="mint" className="min-h-34 justify-between">
          <span className="text-[13px] font-semibold">SLO 错误预算剩余</span>
          <div>
            <RollingNumber value={86.4} suffix="%" className="font-glaze-display text-[32px] font-bold" />
            <div className="mt-1 text-[12px] opacity-75">30 天可用率 99.96%</div>
          </div>
        </Tile>
        <Tile size="s" tone="periwinkle" className="min-h-34 justify-between">
          <span className="text-[13px] font-semibold">当前灰度流量</span>
          <div>
            <RollingNumber value={trafficPct} suffix="%" className="font-glaze-display text-[32px] font-bold" />
            <div className="mt-1 text-[12px] opacity-75">
              {rolledBack ? '已切回 v4.11.4 稳定版' : 'gateway-edge@v4.12.0'}
            </div>
          </div>
        </Tile>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <Tile size="f" tone="white" className="justify-between gap-4 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <RocketLaunch size={18} weight="duotone" className="text-glaze-periwinkle-700" />
              <span className="font-glaze-display text-[17px] font-semibold">发布卡点与错误预算</span>
            </div>
            <StatusPill status={rolledBack ? 'warning' : trafficPct === 100 ? 'normal' : 'info'} size="sm">
              {rolledBack ? '已回滚' : trafficPct === 100 ? '全量生效' : `灰度 ${trafficPct}%`}
            </StatusPill>
          </div>

          <BulletChart
            items={[
              { label: '5xx 错误率', value: 0.04, target: 0.1, max: 0.3, unit: '%', hue: 'mint' },
              { label: 'P99 延迟', value: 42, target: 50, max: 100, unit: 'ms', hue: 'sky' },
              { label: '错误预算消耗', value: 13.6, target: 25, max: 100, unit: '%', hue: 'peach' },
            ]}
          />

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-glaze-n50 pt-3">
            <HoldButton
              size="sm"
              variant="danger"
              duration={1100}
              disabled={rolledBack}
              onConfirm={() => {
                setRolledBack(true)
                toast({ title: '已触发生产紧急回滚至 v4.11.4', status: 'warning' })
              }}
            >
              长按回滚
            </HoldButton>
            <div className="flex items-center gap-2">
              {rolledBack ? (
                <Button
                  size="sm"
                  variant="primary"
                  onClick={() => {
                    setRolledBack(false)
                    setStageIdx(0)
                  }}
                >
                  重新灰度
                </Button>
              ) : (
                <Button
                  size="sm"
                  variant="primary"
                  disabled={stageIdx >= STAGES.length - 1}
                  onClick={() => {
                    const next = Math.min(STAGES.length - 1, stageIdx + 1)
                    setStageIdx(next)
                    toast({ title: `灰度流量已推进至 ${STAGES[next]}%`, status: 'normal' })
                  }}
                >
                  {stageIdx >= STAGES.length - 1 ? '已全量' : `推进至 ${STAGES[stageIdx + 1]}%`}
                </Button>
              )}
            </div>
          </div>
        </Tile>

        <div className="lg:col-span-5">
          <WebhookRetryCard
            title="发布钩子投递"
            endpoint="POST https://ops.acme.dev/hooks/release"
            errorMessage="HTTP 502 Bad Gateway · 正在等待 15m 重试"
            attempts={[
              { delay: '即时', state: 'failed', code: '502' },
              { delay: '1m', state: 'failed', code: '502' },
              { delay: '5m', state: 'failed', code: '502' },
              { delay: '15m', state: 'retrying' },
              { delay: '1h', state: 'pending' },
            ]}
          />
        </div>
      </div>
    </section>
  )
}
