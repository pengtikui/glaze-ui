import * as React from 'react'
import { ArrowClockwiseIcon, CheckCircleIcon, GitCommitIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { CodeDeployCard } from '@/components/cards/code-deploy-card'
import { JsonInspectorCard } from '@/components/cards/json-inspector-card'
import { MetricCard } from '@/components/cards/metric-card'
import { PipelineRunCard, type PipelineStage } from '@/components/cards/pipeline-run-card'
import { ProgressCard } from '@/components/cards/progress-card'
import { Button } from '@/components/ui/button'
import { Grid } from '@/components/ui/grid'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { StatusPill } from '@/components/ui/status-pill'
import { useToast } from '@/components/ui/toast'
import { createChangeEventDetails, useControllableState, type ChangeEventDetails } from '@/lib/controllable'
import type { Status } from '@/lib/tokens'

export type OpsCicdConsoleBlockChangeEventDetails = ChangeEventDetails<'item-press' | 'none'>

export interface OpsCicdConsoleBlockProps
  extends Omit<React.ComponentProps<'section'>, 'title' | 'onSelect' | 'onSubmit' | 'onChange'> {
  /** Block title */
  title?: string
  /** Block subtitle */
  subtitle?: string
  /** Repository name */
  repo?: string
  /** Target branch */
  branch?: string
  /** Latest commit message */
  commit?: string
  /** Initial pipeline number */
  runNumber?: string
  /** Total build duration */
  totalDuration?: string
  /** Pipeline stages and their output; pass it together with onStagesChange to control the list */
  stages?: CicdStageDetail[]
  /** Pipeline stages the console starts with when it manages the list itself */
  defaultStages?: CicdStageDetail[]
  /** Called with the next stages when a rerun starts (`item-press`) and when it finishes (`none`) */
  onStagesChange?: (stages: CicdStageDetail[], eventDetails: OpsCicdConsoleBlockChangeEventDetails) => void
  /** Latest deployment card data */
  deployment?: CicdDeploymentSummary
  /** Build metrics summary */
  metrics?: CicdBuildMetrics
  /** Called when a rerun is triggered */
  onRerun?: (runNumber: string) => void
  /** Called when the selected stage changes */
  onSelectStage?: (stageId: string) => void
}

export interface CicdStageDetail extends PipelineStage {
  /** Runner or environment path for the stage */
  runner: string
  /** Status tag in the top-right corner */
  badge: string
  /** Stage execution details as JSON */
  payload: Record<string, unknown>
}

export interface CicdDeploymentSummary {
  /** Deployed repository or service name */
  repo: string
  /** Deployed branch */
  branch: string
  /** Commit hash */
  commit: string
  /** Build duration */
  duration: string
  /** Deployment status */
  status?: Status
  /** Status text */
  statusLabel?: string
}

export interface CicdBuildMetrics {
  /** 7-day build success rate (percentage) */
  successRate: string
  /** Unit test coverage (0–100) */
  coveragePercent: number
  /** Note below the coverage */
  coverageNote: string
}

type CicdEnv = 'prod' | 'staging' | 'preview'

const ENV_BRANCH_MAP: Record<CicdEnv, { branch: string; label: string }> = {
  prod: { branch: 'main', label: '生产环境' },
  staging: { branch: 'release/v4.12', label: '预发环境' },
  preview: { branch: 'feat/checkout-flow', label: '预览分支' },
}

const DEFAULT_STAGES: CicdStageDetail[] = [
  {
    id: 'lint',
    name: '代码检查',
    duration: '28s',
    status: 'normal',
    runner: 'ubuntu-24.04 · node-22',
    badge: '0 错误',
    payload: {
      stage: 'lint',
      tool: 'eslint + tsc',
      checkedFiles: 286,
      errors: 0,
      warnings: 2,
      cacheHit: true,
      durationMs: 28140,
    },
  },
  {
    id: 'test',
    name: '单元测试',
    duration: '1m 14s',
    status: 'normal',
    runner: 'ubuntu-24.04 · vitest-3',
    badge: '412 通过',
    payload: {
      stage: 'test',
      suiteCount: 48,
      passed: 412,
      failed: 0,
      skipped: 3,
      coverage: { statements: '91.4%', branches: '86.2%', functions: '93.0%' },
      durationMs: 74210,
    },
  },
  {
    id: 'build',
    name: '容器构建',
    duration: '1m 38s',
    status: 'normal',
    runner: 'buildkit-cn-east-02',
    badge: '200 OK',
    payload: {
      stage: 'build',
      image: 'registry.yunfan.cloud/web/console:4.12.0-b482',
      sizeMB: 84.6,
      layersCached: 9,
      sbomGenerated: true,
      digest: 'sha256:9f84b2c1e6a04f7c812d',
    },
  },
  {
    id: 'deploy',
    name: '灰度发布',
    duration: '42s',
    status: 'info',
    runner: 'k8s-prod-east-1',
    badge: '灰度 50%',
    payload: {
      stage: 'deploy',
      cluster: 'prod-cn-east-1',
      namespace: 'commerce-web',
      canaryWeight: 50,
      readyReplicas: '6/6',
      p99LatencyMs: 38.4,
      errorRate: '0.02%',
    },
  },
]

const DEFAULT_DEPLOYMENT: CicdDeploymentSummary = {
  repo: 'yunfan/commerce-web',
  branch: 'main',
  commit: 'a8f31c9 · 优化结算页并发锁',
  duration: '4m 02s',
  status: 'normal',
  statusLabel: '部署成功',
}

const DEFAULT_METRICS: CicdBuildMetrics = {
  successRate: '98.6',
  coveragePercent: 91,
  coverageNote: '较上周 +1.8% · 阈值 85%',
}

function incrementRunNumber(current: string): string {
  const match = current.match(/(\d+)/)
  if (!match) return `${current}-2`
  const next = Number(match[1]) + 1
  return current.replace(match[1], String(next))
}

export function OpsCicdConsoleBlock({
  title = 'CI/CD 构建台',
  subtitle,
  repo = 'yunfan/commerce-web',
  branch,
  commit = 'a8f31c9 · 优化结算页并发锁',
  runNumber: initialRunNumber = '#482',
  totalDuration = '4m 02s',
  stages: stagesProp,
  defaultStages = DEFAULT_STAGES,
  deployment: initialDeployment = DEFAULT_DEPLOYMENT,
  metrics = DEFAULT_METRICS,
  onStagesChange,
  onRerun,
  onSelectStage,
  className,
  ...props
}: OpsCicdConsoleBlockProps) {
  const toast = useToast()
  const [env, setEnv] = React.useState<CicdEnv>('prod')
  const [runNumber, setRunNumber] = React.useState(initialRunNumber)
  const [stages, setStages] = useControllableState<CicdStageDetail[], OpsCicdConsoleBlockChangeEventDetails>(
    stagesProp,
    defaultStages,
    onStagesChange,
  )
  // The stages as they were before the run in progress; a finished run restores their badges and output
  const stagesBeforeRunRef = React.useRef(stages)
  const [selectedStageId, setSelectedStageId] = React.useState<string>(stages[0]?.id ?? '')
  const [isRunning, setIsRunning] = React.useState(false)
  const [deployStatus, setDeployStatus] = React.useState<{ status: Status; label: string }>({
    status: initialDeployment.status ?? 'normal',
    label: initialDeployment.statusLabel ?? '部署成功',
  })

  const timerRef = React.useRef<number | null>(null)
  React.useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current)
    }
  }, [])

  const activeBranch = branch ?? ENV_BRANCH_MAP[env].branch
  const activeStage = React.useMemo(
    () => stages.find((stage) => stage.id === selectedStageId) ?? stages[0],
    [stages, selectedStageId],
  )

  const overallStatus: { status: Status; label: string } = React.useMemo(() => {
    if (isRunning) return { status: 'info', label: '构建中' }
    if (stages.some((s) => s.status === 'error')) return { status: 'error', label: '构建失败' }
    if (stages.some((s) => s.status === 'info')) return { status: 'info', label: '灰度观察中' }
    return { status: 'normal', label: '全部通过' }
  }, [isRunning, stages])

  const handleSelectStage = (stageId: string) => {
    setSelectedStageId(stageId)
    onSelectStage?.(stageId)
  }

  const handleRerun = (event?: React.MouseEvent) => {
    if (timerRef.current === null) stagesBeforeRunRef.current = stages
    const nextRun = incrementRunNumber(runNumber)
    setRunNumber(nextRun)
    setIsRunning(true)
    setDeployStatus({ status: 'info', label: '发布中' })
    setStages(
      stages.map((stage, idx) => ({
        ...stage,
        status: idx === 0 ? 'info' : 'disabled',
        badge: idx === 0 ? '执行中' : '排队中',
        payload: {
          ...stage.payload,
          runNumber: nextRun,
          branch: activeBranch,
          state: idx === 0 ? 'running' : 'queued',
        },
      })),
      createChangeEventDetails('item-press', event),
    )
    if (stages[0]) setSelectedStageId(stages[0].id)

    onRerun?.(nextRun)
    toast({
      title: `已触发流水线 ${nextRun}`,
      description: `${repo} (${activeBranch}) 正在重新构建`,
      status: 'info',
    })

    if (timerRef.current !== null) window.clearTimeout(timerRef.current)
    timerRef.current = window.setTimeout(() => {
      setIsRunning(false)
      setDeployStatus({ status: 'normal', label: '部署成功' })
      setStages(
        stagesBeforeRunRef.current.map((stage) => ({
          ...stage,
          status: 'normal',
          badge: stage.id === 'deploy' ? '全量生效' : stage.badge,
          payload: {
            ...stage.payload,
            runNumber: nextRun,
            branch: activeBranch,
            state: 'passed',
          },
        })),
        createChangeEventDetails('none'),
      )
      toast({ title: `流水线 ${nextRun} 已全部通过`, status: 'normal' })
      timerRef.current = null
    }, 1400)
  }

  return (
    <section
      data-slot="ops-cicd-console-block"
      className={cn('flex w-full flex-col gap-5', className)}
      {...props}
    >
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2.5">
            <h2 className="m-0 font-glaze-display text-xl leading-7 font-semibold text-glaze-n900">
              {title}
            </h2>
            <StatusPill status={overallStatus.status} size="sm">
              {overallStatus.label}
            </StatusPill>
          </div>
          {subtitle && (
            <p className="m-0 mt-1 text-sm leading-5 text-glaze-n600">{subtitle}</p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <SegmentedControl<CicdEnv>
            size="sm"
            aria-label="选择构建环境"
            value={env}
            onValueChange={(nextEnv) => {
              setEnv(nextEnv)
              toast({
                title: `已切换至 ${ENV_BRANCH_MAP[nextEnv].label}`,
                description: `分支 ${ENV_BRANCH_MAP[nextEnv].branch}`,
                status: 'info',
              })
            }}
            options={[
              { value: 'prod', label: '生产' },
              { value: 'staging', label: '预发' },
              { value: 'preview', label: '预览' },
            ]}
          />
          <Button size="sm" variant="primary" disabled={isRunning} onClick={handleRerun}>
            <ArrowClockwiseIcon size={14} weight="bold" className={isRunning ? 'animate-spin' : undefined} />
            <span>{isRunning ? '构建中' : '触发重跑'}</span>
          </Button>
        </div>
      </div>

      <Grid>
        <PipelineRunCard
          size="f"
          tone="white"
          repo={repo}
          branch={activeBranch}
          commit={commit}
          runNumber={runNumber}
          totalDuration={isRunning ? '运行中' : totalDuration}
          status={overallStatus.status}
          statusLabel={overallStatus.label}
          stages={stages}
          selectedStageId={selectedStageId}
          onSelectStage={handleSelectStage}
          onRerun={handleRerun}
        />

        {activeStage && (
          <JsonInspectorCard
            size="l"
            tone="white"
            title={`阶段输出 · ${activeStage.name}`}
            subtitle={`${activeStage.runner} · 耗时 ${activeStage.duration}`}
            badge={activeStage.badge}
            data={{
              runNumber,
              branch: activeBranch,
              ...activeStage.payload,
            }}
            rootName={activeStage.id}
            defaultExpandDepth={2}
          />
        )}

        <CodeDeployCard
          size="w"
          tone="sky"
          repo={initialDeployment.repo}
          branch={activeBranch}
          commit={initialDeployment.commit}
          duration={initialDeployment.duration}
          status={deployStatus.status}
          statusLabel={deployStatus.label}
        />

        <MetricCard
          size="s"
          tone="mint"
          label="7 日构建成功率"
          value={metrics.successRate}
          unit="%"
          icon={<CheckCircleIcon size={18} weight="bold" />}
        />

        <ProgressCard
          size="s"
          tone="peach"
          label="单测覆盖率"
          percent={metrics.coveragePercent}
          description={metrics.coverageNote}
        />
      </Grid>

      <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-glaze-n600">
        <span className="inline-flex items-center gap-1.5 font-glaze-mono">
          <GitCommitIcon size={14} weight="bold" />
          <span>{commit}</span>
        </span>
        <span className="font-glaze-mono tabular-nums">
          {runNumber} · {activeStage?.name ?? activeBranch}
        </span>
      </div>
    </section>
  )
}
