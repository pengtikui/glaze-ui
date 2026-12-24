import * as React from 'react'
import {
  AiConfirmation,
  AiConfirmationActions,
  AiConfirmationApprove,
  AiConfirmationApproveAlways,
  AiConfirmationCommand,
  AiConfirmationDescription,
  AiConfirmationDetail,
  AiConfirmationDetails,
  AiConfirmationHeader,
  AiConfirmationReject,
  AiConfirmationResult,
  AiConfirmationTitle,
  type AiConfirmationRisk,
  type AiConfirmationState,
} from '@/components/ui/ai-confirmation'
import { Button } from '@/components/ui/button'
import type { ComponentDemoGroup } from '@/docs/examples/types'

function ConfirmationDetailsDemo() {
  const [risk, setRisk] = React.useState<AiConfirmationRisk>('low')
  const [state, setState] = React.useState<AiConfirmationState>('requested')
  const [alwaysAllowed, setAlwaysAllowed] = React.useState(false)

  return (
    <div className="flex w-full max-w-xl flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          {(['low', 'medium', 'high'] as const).map((r) => (
            <Button
              key={r}
              size="sm"
              variant={risk === r ? 'primary' : 'secondary'}
              onClick={() => {
                setRisk(r)
                setState('requested')
                setAlwaysAllowed(false)
              }}
            >
              {r === 'low' ? '低风险' : r === 'medium' ? '中风险' : '高风险'}
            </Button>
          ))}
        </div>
        {state !== 'requested' && (
          <Button
            size="sm"
            variant="ghost"
            onClick={() => {
              setState('requested')
              setAlwaysAllowed(false)
            }}
          >
            重置
          </Button>
        )}
      </div>
      <AiConfirmation state={state} risk={risk} expiresIn="4 分 30 秒后超时">
        <AiConfirmationHeader>
          <AiConfirmationTitle>
            {risk === 'high' ? '回滚生产网关配置' : '同步预发环境变量'}
          </AiConfirmationTitle>
          <AiConfirmationDescription>
            {risk === 'high'
              ? '高风险操作不提供「始终允许」，每次均需人工确认。'
              : '将新增只读诊断开关，不影响线上流量。'}
          </AiConfirmationDescription>
        </AiConfirmationHeader>
        <AiConfirmationDetails>
          <AiConfirmationDetail label="工具" mono>
            {risk === 'high' ? 'gateway.rollback' : 'env.patch'}
          </AiConfirmationDetail>
          <AiConfirmationDetail label="环境">
            {risk === 'high' ? '生产 · 华东' : '预发 · 华东'}
          </AiConfirmationDetail>
          <AiConfirmationDetail label="影响实例" mono>
            {risk === 'high' ? '24 pods' : '2 pods'}
          </AiConfirmationDetail>
          <AiConfirmationDetail label="回滚策略">自动快照</AiConfirmationDetail>
        </AiConfirmationDetails>
        <AiConfirmationActions>
          <AiConfirmationReject onClick={() => setState('rejected')} />
          <AiConfirmationApproveAlways
            onClick={() => {
              setAlwaysAllowed(true)
              setState('approved')
            }}
          />
          <AiConfirmationApprove onClick={() => setState('approved')} />
        </AiConfirmationActions>
        <AiConfirmationResult>
          {state === 'approved'
            ? alwaysAllowed
              ? '已批准，本会话同类工具将自动放行'
              : '已批准本次执行'
            : '已拒绝此操作'}
        </AiConfirmationResult>
      </AiConfirmation>
    </div>
  )
}

function ConfirmationInteractiveDemo() {
  const [state, setState] = React.useState<AiConfirmationState>('requested')
  return (
    <div className="flex w-full max-w-xl flex-col gap-2">
      <AiConfirmation state={state} risk="high">
        <AiConfirmationHeader>
          <AiConfirmationTitle>执行数据库索引迁移</AiConfirmationTitle>
          <AiConfirmationDescription>
            将在主库 orders 表创建并发索引，预计耗时 18 秒且不阻塞读写。
          </AiConfirmationDescription>
        </AiConfirmationHeader>
        <AiConfirmationCommand>
          CREATE INDEX CONCURRENTLY idx_orders_tenant_created ON orders (tenant_id, created_at DESC);
        </AiConfirmationCommand>
        <AiConfirmationActions>
          <AiConfirmationReject onClick={() => setState('rejected')} />
          <AiConfirmationApprove onClick={() => setState('approved')} />
        </AiConfirmationActions>
      </AiConfirmation>
      {state !== 'requested' && (
        <div className="flex justify-end">
          <Button size="sm" variant="ghost" onClick={() => setState('requested')}>
            重置
          </Button>
        </div>
      )}
    </div>
  )
}

const demo: ComponentDemoGroup = {
  hero: {
    render: () => <ConfirmationInteractiveDemo />,
    code: `import {
  AiConfirmation,
  AiConfirmationActions,
  AiConfirmationApprove,
  AiConfirmationCommand,
  AiConfirmationDescription,
  AiConfirmationHeader,
  AiConfirmationReject,
  AiConfirmationTitle,
} from '@/components/ui/ai-confirmation'

export function Example() {
  return (
    <AiConfirmation state="requested" risk="high">
      <AiConfirmationHeader>
        <AiConfirmationTitle>执行数据库索引迁移</AiConfirmationTitle>
        <AiConfirmationDescription>将在主库 orders 表创建并发索引。</AiConfirmationDescription>
      </AiConfirmationHeader>
      <AiConfirmationCommand>
        CREATE INDEX CONCURRENTLY idx_orders_tenant ON orders (tenant_id);
      </AiConfirmationCommand>
      <AiConfirmationActions>
        <AiConfirmationReject onClick={() => {}} />
        <AiConfirmationApprove onClick={() => {}} />
      </AiConfirmationActions>
    </AiConfirmation>
  )
}`,
  },
  examples: [
    {
      id: 'risk-levels',
      title: '风险等级',
      description: 'risk 可选 low、medium、high。',
      render: () => (
        <div className="flex w-full max-w-xl flex-col gap-3">
          {(
            [
              ['low', 'approved', '读取只读监控指标', '已自动放行只读 Prometheus 查询。'],
              ['medium', 'requested', '更新预发环境变量', '将新增 FEATURE_AI_TRACE=true。'],
              ['high', 'rejected', '清空生产缓存分片', '已被值班工程师拒绝。'],
            ] as [AiConfirmationRisk, AiConfirmationState, string, string][]
          ).map(([risk, state, title, description]) => (
            <AiConfirmation key={risk} risk={risk} state={state}>
              <AiConfirmationHeader>
                <AiConfirmationTitle>{title}</AiConfirmationTitle>
                <AiConfirmationDescription>{description}</AiConfirmationDescription>
              </AiConfirmationHeader>
            </AiConfirmation>
          ))}
        </div>
      ),
      code: `import {
  AiConfirmation,
  AiConfirmationDescription,
  AiConfirmationHeader,
  AiConfirmationTitle,
} from '@/components/ui/ai-confirmation'

export function Example() {
  return (
    <AiConfirmation risk="medium" state="requested">
      <AiConfirmationHeader>
        <AiConfirmationTitle>更新预发环境变量</AiConfirmationTitle>
        <AiConfirmationDescription>将新增 FEATURE_AI_TRACE=true。</AiConfirmationDescription>
      </AiConfirmationHeader>
    </AiConfirmation>
  )
}`,
    },
    {
      id: 'details-and-always',
      title: '参数明细、始终允许与结果回执',
      description: 'AiConfirmationApproveAlways 在 risk="high" 时自动隐藏；批准或拒绝后由 AiConfirmationResult 就地展示结果。',
      render: () => <ConfirmationDetailsDemo />,
      code: `import {
  AiConfirmation,
  AiConfirmationActions,
  AiConfirmationApprove,
  AiConfirmationApproveAlways,
  AiConfirmationDetail,
  AiConfirmationDetails,
  AiConfirmationHeader,
  AiConfirmationReject,
  AiConfirmationResult,
  AiConfirmationTitle,
} from '@/components/ui/ai-confirmation'

export function Example() {
  return (
    <AiConfirmation risk="low" state="requested" expiresIn="4 分 30 秒后超时">
      <AiConfirmationHeader>
        <AiConfirmationTitle>同步预发环境变量</AiConfirmationTitle>
      </AiConfirmationHeader>
      <AiConfirmationDetails>
        <AiConfirmationDetail label="工具" mono>env.patch</AiConfirmationDetail>
        <AiConfirmationDetail label="环境">预发 · 华东</AiConfirmationDetail>
      </AiConfirmationDetails>
      <AiConfirmationActions>
        <AiConfirmationReject />
        <AiConfirmationApproveAlways />
        <AiConfirmationApprove />
      </AiConfirmationActions>
      <AiConfirmationResult />
    </AiConfirmation>
  )
}`,
    },
  ],
}

export default demo
