import * as React from 'react'
import { ArrowsClockwiseIcon, FunnelSimpleIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { ActivityFeedCard } from '@/components/cards/activity-feed-card'
import { GanttScheduleCard } from '@/components/cards/gantt-schedule-card'
import { MilestoneBannerCard } from '@/components/cards/milestone-banner-card'
import { PhaseTimelineCard, type PhaseItem } from '@/components/cards/phase-timeline-card'
import { Button } from '@/components/ui/button'
import { Grid } from '@/components/ui/grid'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { StatusPill } from '@/components/ui/status-pill'
import { Tile } from '@/components/ui/tile'
import { useToast } from '@/components/ui/toast'
import type { Hue, TileTone } from '@/lib/tokens'

export interface WorkspaceRoadmapBlockProps
  extends Omit<React.ComponentProps<'section'>, 'title' | 'onSelect' | 'onSubmit' | 'onChange'> {
  /** Block title */
  title?: string
  /** Optional subtitle (data or status) */
  subtitle?: string
  /** Roadmap datasets per quarter */
  quarters?: RoadmapQuarterData[]
  /** Initially selected quarter ID */
  defaultQuarter?: string
  /** Initially selected owner filter (`'all'` means everyone) */
  defaultOwner?: string
  /** Called when the quarter or owner filter changes */
  onFilterChange?: (filter: { quarter: string; owner: string }) => void
  /** Called with the quarter on screen when the sync button is pressed */
  onSync?: (quarter: RoadmapQuarterData) => void
  /** Called with the milestone when its card is clicked */
  onMilestoneOpen?: (milestone: RoadmapMilestoneItem) => void
}

export interface RoadmapGanttLane {
  /** Task name */
  name: string
  /** Owner name */
  owner: string
  /** Start offset percentage (0–100) */
  startPct: number
  /** Width percentage (0–100) */
  widthPct: number
  /** Task hue */
  hue: Hue
}

export interface RoadmapMilestoneItem {
  /** Unique milestone ID */
  id: string
  /** Version tag */
  version: string
  /** Milestone title */
  title: string
  /** Current completion percentage (0–100) */
  progress: number
  /** Target delivery date */
  dueDate: string
  /** Assigned members */
  owners: { name: string; initials: string; hue: Hue }[]
  /** Card background */
  tone?: TileTone
}

export interface RoadmapActivityItem {
  /** Actor name */
  user: string
  /** Avatar initials */
  initials: string
  /** Avatar hue */
  hue: Hue
  /** Action description */
  action: string
  /** Related goal */
  target: string
  /** Occurred at */
  time: string
}

export interface RoadmapQuarterData {
  /** Quarter ID */
  id: string
  /** Quarter label */
  label: string
  /** Phase timeline subtitle */
  phaseSubtitle: string
  /** Phase nodes */
  phases: PhaseItem[]
  /** Gantt chart week ticks */
  weeks: string[]
  /** Gantt chart task lanes */
  lanes: RoadmapGanttLane[]
  /** Key milestones */
  milestones: RoadmapMilestoneItem[]
  /** Recent milestone activity */
  feed: RoadmapActivityItem[]
}

const DEFAULT_QUARTERS: RoadmapQuarterData[] = [
  {
    id: '2026-q2',
    label: '2026 Q2',
    phaseSubtitle: '第 8 周 · 核心能力冻结',
    phases: [
      { name: '需求评审', date: '4 月 6 日', state: 'done' },
      { name: '架构冻结', date: '4 月 24 日', state: 'done' },
      { name: '灰度放量', date: '5 月 18 日', state: 'cur' },
      { name: '全量发布', date: '6 月 12 日', state: 'todo' },
    ],
    weeks: ['W1', 'W2', 'W3', 'W4', 'W5', 'W6'],
    lanes: [
      { name: '多租户隔离改造', owner: '陈思远', startPct: 4, widthPct: 48, hue: 'sky' },
      { name: '权限矩阵与审计日志', owner: '林知夏', startPct: 18, widthPct: 44, hue: 'periwinkle' },
      { name: '计费引擎实时对账', owner: '周明哲', startPct: 36, widthPct: 46, hue: 'mint' },
      { name: '移动端离线同步', owner: '许清禾', startPct: 54, widthPct: 40, hue: 'peach' },
    ],
    milestones: [
      {
        id: 'ms-v42',
        version: 'v4.2',
        title: '企业级多租户与权限体系',
        progress: 78,
        dueDate: '5 月 28 日',
        owners: [
          { name: '陈思远', initials: '陈', hue: 'sky' },
          { name: '林知夏', initials: '林', hue: 'periwinkle' },
        ],
        tone: 'accent',
      },
      {
        id: 'ms-v43',
        version: 'v4.3',
        title: '实时计费对账与账单中心',
        progress: 54,
        dueDate: '6 月 12 日',
        owners: [
          { name: '周明哲', initials: '周', hue: 'mint' },
          { name: '许清禾', initials: '许', hue: 'peach' },
        ],
        tone: 'white',
      },
    ],
    feed: [
      { user: '陈思远', initials: '陈', hue: 'sky', action: '合并了关键变更', target: '租户路由隔离 #482', time: '18 分钟前' },
      { user: '林知夏', initials: '林', hue: 'periwinkle', action: '完成了阶段验收', target: '审计日志导出接口', time: '1 小时前' },
      { user: '周明哲', initials: '周', hue: 'mint', action: '更新了交付进度', target: 'v4.3 计费对账 54%', time: '3 小时前' },
      { user: '许清禾', initials: '许', hue: 'peach', action: '提交了压测报告', target: '离线队列峰值 12k/s', time: '昨天 19:20' },
    ],
  },
  {
    id: '2026-q3',
    label: '2026 Q3',
    phaseSubtitle: '规划中 · 自动化与全球化',
    phases: [
      { name: '技术预研', date: '7 月 3 日', state: 'done' },
      { name: '方案评审', date: '7 月 22 日', state: 'cur' },
      { name: '海外集群部署', date: '8 月 20 日', state: 'todo' },
      { name: '正式上线', date: '9 月 18 日', state: 'todo' },
    ],
    weeks: ['W7', 'W8', 'W9', 'W10', 'W11', 'W12'],
    lanes: [
      { name: '新加坡节点多活容灾', owner: '陈思远', startPct: 6, widthPct: 52, hue: 'aqua' },
      { name: '工作流编排器 2.0', owner: '林知夏', startPct: 22, widthPct: 50, hue: 'lilac' },
      { name: '多币种自动结算', owner: '周明哲', startPct: 40, widthPct: 42, hue: 'lemon' },
      { name: '通知模板国际化', owner: '许清禾', startPct: 58, widthPct: 36, hue: 'rose' },
    ],
    milestones: [
      {
        id: 'ms-v44',
        version: 'v4.4',
        title: '亚太区多活与低延迟加速',
        progress: 32,
        dueDate: '8 月 26 日',
        owners: [
          { name: '陈思远', initials: '陈', hue: 'aqua' },
          { name: '周明哲', initials: '周', hue: 'mint' },
        ],
        tone: 'accent',
      },
      {
        id: 'ms-v45',
        version: 'v4.5',
        title: '可视化审批流与触发器引擎',
        progress: 18,
        dueDate: '9 月 18 日',
        owners: [
          { name: '林知夏', initials: '林', hue: 'lilac' },
          { name: '许清禾', initials: '许', hue: 'rose' },
        ],
        tone: 'white',
      },
    ],
    feed: [
      { user: '陈思远', initials: '陈', hue: 'aqua', action: '发布了架构草案', target: '新加坡主备同步 RFC', time: '2 小时前' },
      { user: '林知夏', initials: '林', hue: 'lilac', action: '创建了里程碑', target: '工作流编排器 2.0', time: '昨天 16:40' },
      { user: '周明哲', initials: '周', hue: 'mint', action: '补充了汇率源评估', target: '多币种结算方案', time: '2 天前' },
    ],
  },
  {
    id: '2026-q4',
    label: '2026 Q4',
    phaseSubtitle: '路线储备 · 开放生态',
    phases: [
      { name: '需求收集', date: '10 月 12 日', state: 'cur' },
      { name: 'SDK 公开测试', date: '11 月 6 日', state: 'todo' },
      { name: '应用市场上架', date: '12 月 4 日', state: 'todo' },
      { name: '年度稳定版', date: '12 月 22 日', state: 'todo' },
    ],
    weeks: ['W13', 'W14', 'W15', 'W16', 'W17', 'W18'],
    lanes: [
      { name: '开放平台 OAuth 网关', owner: '陈思远', startPct: 8, widthPct: 46, hue: 'sky' },
      { name: '插件市场与沙箱运行时', owner: '林知夏', startPct: 26, widthPct: 48, hue: 'periwinkle' },
      { name: '年度账单与成本归因', owner: '周明哲', startPct: 48, widthPct: 40, hue: 'mint' },
    ],
    milestones: [
      {
        id: 'ms-v50',
        version: 'v5.0',
        title: '开放生态与插件市场上线',
        progress: 12,
        dueDate: '12 月 4 日',
        owners: [
          { name: '陈思远', initials: '陈', hue: 'sky' },
          { name: '林知夏', initials: '林', hue: 'periwinkle' },
        ],
        tone: 'accent',
      },
      {
        id: 'ms-v51',
        version: 'v5.1',
        title: '企业成本归因与年度报表',
        progress: 8,
        dueDate: '12 月 22 日',
        owners: [{ name: '周明哲', initials: '周', hue: 'mint' }],
        tone: 'white',
      },
    ],
    feed: [
      { user: '林知夏', initials: '林', hue: 'periwinkle', action: '开启了生态调研', target: '首批 12 家合作伙伴需求', time: '1 天前' },
      { user: '陈思远', initials: '陈', hue: 'sky', action: '提交了接口规范', target: 'OAuth 2.1 令牌签发草案', time: '3 天前' },
    ],
  },
]

export function WorkspaceRoadmapBlock({
  title = '产品路线图与里程碑',
  subtitle,
  quarters = DEFAULT_QUARTERS,
  defaultQuarter,
  defaultOwner = 'all',
  onFilterChange,
  onSync,
  onMilestoneOpen,
  className,
  ...props
}: WorkspaceRoadmapBlockProps) {
  const toast = useToast()
  const fallbackQuarter = defaultQuarter ?? quarters[0]?.id ?? '2026-q2'
  const [quarterId, setQuarterId] = React.useState(fallbackQuarter)
  const [owner, setOwner] = React.useState(defaultOwner)

  const currentQuarter = React.useMemo(
    () => quarters.find((q) => q.id === quarterId) ?? quarters[0]!,
    [quarters, quarterId],
  )

  const ownerOptions = React.useMemo(() => {
    const names = new Set<string>()
    for (const q of quarters) {
      for (const lane of q.lanes) names.add(lane.owner)
    }
    return [
      { value: 'all', label: '全部负责人' },
      ...Array.from(names).map((n) => ({ value: n, label: n })),
    ]
  }, [quarters])

  const filteredLanes = React.useMemo(() => {
    if (owner === 'all') return currentQuarter.lanes
    return currentQuarter.lanes.filter((l) => l.owner === owner)
  }, [currentQuarter.lanes, owner])

  const filteredMilestones = React.useMemo(() => {
    if (owner === 'all') return currentQuarter.milestones
    const matched = currentQuarter.milestones.filter((m) =>
      m.owners.some((o) => o.name === owner),
    )
    return matched.length > 0 ? matched : currentQuarter.milestones
  }, [currentQuarter.milestones, owner])

  const filteredFeed = React.useMemo(() => {
    if (owner === 'all') return currentQuarter.feed
    const matched = currentQuarter.feed.filter((f) => f.user === owner)
    return matched.length > 0 ? matched : currentQuarter.feed
  }, [currentQuarter.feed, owner])

  const handleQuarterChange = (nextQuarter: string) => {
    setQuarterId(nextQuarter)
    onFilterChange?.({ quarter: nextQuarter, owner })
  }

  const handleOwnerChange = (nextOwner: string | null) => {
    const resolved = nextOwner ?? 'all'
    setOwner(resolved)
    onFilterChange?.({ quarter: quarterId, owner: resolved })
  }

  const avgProgress = React.useMemo(() => {
    if (filteredMilestones.length === 0) return 0
    return Math.round(
      filteredMilestones.reduce((sum, m) => sum + m.progress, 0) / filteredMilestones.length,
    )
  }, [filteredMilestones])

  return (
    <section
      data-slot="workspace-roadmap-block"
      className={cn('flex w-full flex-col gap-5', className)}
      {...props}
    >
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2.5">
            <h2 className="m-0 font-glaze-display text-xl leading-7 font-semibold text-glaze-n900">
              {title}
            </h2>
            <StatusPill status="info" size="sm">
              {currentQuarter.label} · 均进度 {avgProgress}%
            </StatusPill>
          </div>
          {subtitle && (
            <p className="m-0 mt-1 text-sm leading-5 text-glaze-n600">{subtitle}</p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <SegmentedControl
            size="sm"
            value={quarterId}
            onValueChange={handleQuarterChange}
            options={quarters.map((q) => ({ value: q.id, label: q.label }))}
          />

          <div className="w-36">
            <Select items={ownerOptions} value={owner} onValueChange={handleOwnerChange}>
              <SelectTrigger size="sm" surface="white" aria-label="按负责人筛选">
                <span className="inline-flex min-w-0 items-center gap-1.5">
                  <FunnelSimpleIcon size={14} weight="bold" className="shrink-0 text-glaze-n500" />
                  <SelectValue placeholder="负责人" />
                </span>
              </SelectTrigger>
              <SelectContent>
                {ownerOptions.map((opt) => (
                  <SelectItem key={opt.value} value={opt.value}>
                    {opt.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <Button
            size="sm"
            variant="secondary"
            onClick={() => {
              toast({
                title: '路线图排期已同步',
                description: `${currentQuarter.label} · ${filteredLanes.length} 条任务泳道`,
                status: 'normal',
              })
              onSync?.(currentQuarter)
            }}
          >
            <ArrowsClockwiseIcon size={14} weight="bold" />
            <span>同步排期</span>
          </Button>
        </div>
      </div>

      <Grid>
        <PhaseTimelineCard
          size="f"
          tone="white"
          title={`${currentQuarter.label} 关键阶段`}
          subtitle={currentQuarter.phaseSubtitle}
          phases={currentQuarter.phases}
        />

        {filteredLanes.length > 0 ? (
          <GanttScheduleCard
            size="f"
            tone="white"
            title={owner === 'all' ? '迭代排期甘特图' : `${owner} 负责的排期`}
            weeks={currentQuarter.weeks}
            lanes={filteredLanes}
          />
        ) : (
          <Tile size="f" tone="white" className="items-center justify-center gap-3 py-10 text-center">
            <div className="text-sm text-glaze-n600">
              {owner} 在 {currentQuarter.label} 暂无排期任务
            </div>
            <Button size="sm" variant="secondary" onClick={() => handleOwnerChange('all')}>
              查看全部负责人
            </Button>
          </Tile>
        )}

        <ActivityFeedCard
          size="l"
          tone="white"
          title="里程碑动态"
          feed={filteredFeed}
        />

        {filteredMilestones.map((ms, idx) => (
          <MilestoneBannerCard
            key={ms.id}
            size="w"
            tone={ms.tone ?? (idx === 0 ? 'mint' : 'white')}
            version={ms.version}
            title={ms.title}
            progress={ms.progress}
            dueDate={ms.dueDate}
            owners={ms.owners.map((o) => ({ initials: o.initials, hue: o.hue }))}
            interactive
            onClick={() => {
              toast({
                title: `${ms.version} ${ms.title}`,
                description: `当前进度 ${ms.progress}% · 目标交付 ${ms.dueDate}`,
                status: 'info',
              })
              onMilestoneOpen?.(ms)
            }}
          />
        ))}
      </Grid>
    </section>
  )
}
