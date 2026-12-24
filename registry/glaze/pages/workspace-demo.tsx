import * as React from 'react'
import { CheckSquareOffsetIcon, FolderOpenIcon, PlusIcon, SquaresFourIcon } from '@phosphor-icons/react'
import { FileBrowserBlock } from '@/components/blocks/file-browser-block'
import { WorkspaceApprovalCenterBlock } from '@/components/blocks/workspace-approval-center-block'
import { WorkspaceOnboardingHubBlock } from '@/components/blocks/workspace-onboarding-hub-block'
import { WorkspaceReviewCommentsBlock } from '@/components/blocks/workspace-review-comments-block'
import { AlertBannerCard } from '@/components/cards/alert-banner-card'
import { ApprovalRequestCard } from '@/components/cards/approval-request-card'
import { CalendarCard } from '@/components/cards/calendar-card'
import { ChecklistCard } from '@/components/cards/checklist-card'
import { CodeDeployCard } from '@/components/cards/code-deploy-card'
import { DataTableCard, type DataTableRow } from '@/components/cards/data-table-card'
import { EventTimelineCard } from '@/components/cards/event-timeline-card'
import { GanttScheduleCard } from '@/components/cards/gantt-schedule-card'
import { HeatmapCard } from '@/components/cards/heatmap-card'
import { HeroMetricCard } from '@/components/cards/hero-metric-card'
import { KanbanMiniCard } from '@/components/cards/kanban-mini-card'
import { MembersCard } from '@/components/cards/members-card'
import { PhaseTimelineCard } from '@/components/cards/phase-timeline-card'
import { PipelineRunCard } from '@/components/cards/pipeline-run-card'
import { PollCard } from '@/components/cards/poll-card'
import { RingCard } from '@/components/cards/ring-card'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Field, FieldLabel } from '@/components/ui/field'
import { Grid } from '@/components/ui/grid'
import { Input } from '@/components/ui/input'
import { Radio } from '@/components/ui/radio'
import { RadioGroup } from '@/components/ui/radio-group'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Slider, SliderControl, SliderLabel, SliderValue } from '@/components/ui/slider'
import { useToast } from '@/components/ui/toast'
import type { Hue, Status } from '@/lib/tokens'

const INITIAL_TASKS: DataTableRow[] = [
  {
    id: 't1',
    name: '订单详情页设计定稿',
    group: '设计',
    groupHue: 'accent',
    owner: '周舟',
    ownerAvatar: '周',
    ownerHue: 'accent',
    progress: 100,
    stateKey: 'done',
    stateLabel: '已完成',
    status: 'normal',
    updatedAt: '11月20日',
  },
  {
    id: 't2',
    name: '退款流程重构',
    group: '工程',
    groupHue: 'sky',
    owner: '林一',
    ownerAvatar: '林',
    ownerHue: 'accent',
    progress: 92,
    stateKey: 'doing',
    stateLabel: '进行中',
    status: 'info',
    updatedAt: '今天 10:20',
  },
  {
    id: 't3',
    name: '订单列表滚动性能回归',
    group: '工程',
    groupHue: 'sky',
    owner: '陈晨',
    ownerAvatar: '陈',
    ownerHue: 'accent',
    progress: 45,
    stateKey: 'risk',
    stateLabel: '有风险',
    status: 'error',
    updatedAt: '今天 09:05',
  },
  {
    id: 't4',
    name: '商家帮助文档更新',
    group: '文档',
    groupHue: 'aqua',
    owner: '吴越',
    ownerAvatar: '吴',
    ownerHue: 'accent',
    progress: 80,
    stateKey: 'doing',
    stateLabel: '进行中',
    status: 'info',
    updatedAt: '昨天',
  },
  {
    id: 't5',
    name: '订单中心 2.0 发布',
    group: '发布',
    groupHue: 'peach',
    owner: '周舟',
    ownerAvatar: '周',
    ownerHue: 'accent',
    progress: 20,
    stateKey: 'todo',
    stateLabel: '筹备中',
    status: 'disabled',
    updatedAt: '计划中',
  },
]

const TASK_GROUP_OPTIONS: { value: '工程' | '设计' | '文档' | '发布'; label: string }[] = [
  { value: '工程', label: '工程' },
  { value: '设计', label: '设计' },
  { value: '文档', label: '文档' },
  { value: '发布', label: '发布' },
]

const SPRINT_OPTIONS = [
  { value: 'sprint-24', label: 'Sprint 24 (当前)' },
  { value: 'sprint-23', label: 'Sprint 23 (已归档)' },
  { value: 'sprint-25', label: 'Sprint 25 (规划中)' },
]

// One row per day from Monday, one value per hour: commit activity from 0 (none) to 4 (most)
const COMMITS_BY_HOUR = [
  [1, 0, 0, 0, 0, 1, 0, 1, 1, 3, 4, 3, 1, 1, 1, 2, 1, 1, 1, 3, 4, 3, 3, 1],
  [0, 1, 0, 0, 0, 0, 1, 1, 1, 3, 3, 4, 1, 1, 1, 1, 2, 1, 1, 3, 3, 4, 3, 1],
  [0, 0, 1, 0, 0, 0, 0, 2, 1, 3, 3, 3, 2, 1, 1, 1, 1, 2, 1, 3, 3, 3, 4, 1],
  [0, 0, 0, 1, 0, 0, 0, 1, 2, 3, 3, 3, 1, 2, 1, 1, 1, 1, 2, 3, 3, 3, 3, 2],
  [0, 0, 0, 0, 1, 0, 0, 1, 1, 4, 3, 3, 1, 1, 2, 1, 1, 1, 1, 4, 3, 3, 3, 1],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 4, 4, 2, 2, 2, 3, 2, 2, 2, 4, 4, 4, 4, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 4, 4, 2, 2, 2, 2, 3, 2, 2, 4, 4, 4, 4, 0],
].flat()

type WorkspaceView = 'overview' | 'approvals' | 'files'

export function WorkspaceDemoPage() {
  const toast = useToast()
  const [view, setView] = React.useState<WorkspaceView>('overview')
  const [tasks, setTasks] = React.useState<DataTableRow[]>(INITIAL_TASKS)
  const [sprint, setSprint] = React.useState('sprint-24')
  const [createOpen, setCreateOpen] = React.useState(false)
  const [taskName, setTaskName] = React.useState('')
  const [taskGroup, setTaskGroup] = React.useState<'设计' | '工程' | '文档' | '发布'>('工程')
  const [taskState, setTaskState] = React.useState<'doing' | 'done' | 'risk'>('doing')
  const [taskProgress, setTaskProgress] = React.useState(60)

  const handleCreateTask = (e: React.SubmitEvent) => {
    e.preventDefault()
    if (!taskName.trim()) return
    const groupHueMap: Record<typeof taskGroup, Hue> = {
      设计: 'accent',
      工程: 'sky',
      文档: 'aqua',
      发布: 'peach',
    }
    const statusMap: Record<typeof taskState, { label: string; status: Status }> = {
      doing: { label: '进行中', status: 'info' },
      done: { label: '已完成', status: 'normal' },
      risk: { label: '有风险', status: 'error' },
    }
    const row: DataTableRow = {
      id: `t-${Date.now()}`,
      name: taskName.trim(),
      group: taskGroup,
      groupHue: groupHueMap[taskGroup],
      owner: '林一',
      ownerAvatar: '林',
      ownerHue: 'accent',
      progress: taskState === 'done' ? 100 : taskProgress,
      stateKey: taskState,
      stateLabel: statusMap[taskState].label,
      status: statusMap[taskState].status,
      updatedAt: '刚刚',
    }
    setTasks((prev) => [row, ...prev])
    setTaskName('')
    setCreateOpen(false)
    toast({ title: '任务已创建', description: row.name, status: 'normal' })
  }

  return (
    <div className="glaze-accent-lilac flex flex-col gap-8">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-1.5">
          <h1 className="m-0 font-glaze-display text-4xl font-semibold tracking-tight text-glaze-n900">
            订单中心 2.0 迭代
          </h1>
          <p className="m-0 text-base text-glaze-n700">
            {tasks.length} 项任务 · 6 个工作日后发版
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="max-w-full overflow-x-auto">
            <SegmentedControl
              size="sm"
              value={view}
              onValueChange={setView}
              options={[
                { value: 'overview', label: '项目总览', icon: <SquaresFourIcon size={14} weight="duotone" /> },
                { value: 'approvals', label: '审批与入门', icon: <CheckSquareOffsetIcon size={14} weight="duotone" /> },
                { value: 'files', label: '文件与评审', icon: <FolderOpenIcon size={14} weight="duotone" /> },
              ]}
            />
          </div>

          <div className="w-45">
            <Select
              items={SPRINT_OPTIONS}
              value={sprint}
              onValueChange={(v) => v && setSprint(v)}
            >
              <SelectTrigger surface="white">
                <SelectValue placeholder="请选择" />
              </SelectTrigger>
              <SelectContent>
                {SPRINT_OPTIONS.map((o) => (
                  <SelectItem key={o.value} value={o.value}>
                    {o.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <Dialog open={createOpen} onOpenChange={setCreateOpen}>
            <DialogTrigger
              render={
                <Button variant="primary">
                  <PlusIcon size={16} weight="bold" />
                  新建任务
                </Button>
              }
            />
            <DialogContent>
              <DialogHeader>
                <DialogTitle>新建任务</DialogTitle>
              </DialogHeader>
              <DialogBody>
                <form id="create-task-form" onSubmit={handleCreateTask} className="flex flex-col gap-4">
                  <Field>
                    <FieldLabel>任务名称</FieldLabel>
                    <Input
                      value={taskName}
                      onChange={(e) => setTaskName(e.target.value)}
                      placeholder="例如：补充退款单元测试"
                      required
                    />
                  </Field>
                  <Field>
                    <FieldLabel>分组</FieldLabel>
                    <Select
                      items={TASK_GROUP_OPTIONS}
                      value={taskGroup}
                      onValueChange={(v) => v && setTaskGroup(v)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="请选择" />
                      </SelectTrigger>
                      <SelectContent>
                        {TASK_GROUP_OPTIONS.map((o) => (
                          <SelectItem key={o.value} value={o.value}>
                            {o.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </Field>
                  <RadioGroup
                    value={taskState}
                    onValueChange={(v) => setTaskState(v as typeof taskState)}
                    className="grid grid-cols-3 gap-2"
                  >
                    {[
                      { value: 'doing', label: '进行中' },
                      { value: 'done', label: '已完成' },
                      { value: 'risk', label: '有风险' },
                    ].map((option) => (
                      <label
                        key={option.value}
                        className="inline-flex w-full cursor-pointer items-center gap-2.5 rounded-inner bg-glaze-n25 px-4 py-3 text-sm font-medium text-glaze-n900 select-none transition-colors duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-glaze-n150 has-data-checked:bg-glaze-accent-100/65 has-data-checked:ring-2 has-data-checked:ring-glaze-accent-500 has-data-checked:ring-inset"
                      >
                        <Radio value={option.value} />
                        {option.label}
                      </label>
                    ))}
                  </RadioGroup>
                  <Slider
                    value={taskProgress}
                    onValueChange={(v) => setTaskProgress(typeof v === 'number' ? v : v[0])}
                    hue="accent"
                  >
                    <div className="flex items-center justify-between">
                      <SliderLabel>完成度</SliderLabel>
                      <SliderValue>{(values) => `${values[0]}%`}</SliderValue>
                    </div>
                    <SliderControl />
                  </Slider>
                </form>
              </DialogBody>
              <DialogFooter>
                <DialogClose render={<Button variant="secondary">取消</Button>} />
                <Button variant="primary" type="submit" form="create-task-form">
                  创建
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </header>

      {view === 'overview' && (
        <Grid>
          <HeroMetricCard
            tone="lilac-dark"
            label="迭代完成率"
            value="78.4%"
            delta="今日 +6.2%"
            points={[18, 22, 16, 28, 46, 38, 24, 48, 82, 74, 96, 102]}
            subMetrics={[
              { label: '已完成', value: '64 SP' },
              { label: '剩余', value: '18 SP' },
              { label: '交付日', value: '12/03' },
            ]}
          />
          <RingCard
            tone="lilac"
            label="测试用例"
            numerator={48}
            denominator={48}
            description="全部通过"
          />
          <MembersCard
            tone="periwinkle"
            label="成员"
            countLabel="8 人"
            members={[
              { label: '周', hue: 'periwinkle' },
              { label: '林', hue: 'lilac' },
              { label: '陈', hue: 'sky' },
              { label: '吴', hue: 'peach' },
            ]}
            description="今日 6 人提交"
          />

          <AlertBannerCard
            tone="coral"
            title="1 项任务有风险"
            description="订单列表快速滚动时出现空白，今天 15:00 排查。"
            actionLabel="跟进"
            onAction={() => toast({ title: '已通知陈晨、林一', status: 'warning' })}
          />
          <KanbanMiniCard
            tone="white"
            title="看板"
            columns={[
              {
                name: '开发中',
                hue: 'sky',
                cards: [
                  { title: '商家帮助文档更新', tag: '文档', owner: '吴越' },
                  { title: '订单详情页暗色适配', tag: '设计', owner: '周舟' },
                ],
              },
              {
                name: '待合并',
                hue: 'mint',
                cards: [
                  { title: '退款弹窗交互调整', tag: '前端', owner: '林一' },
                  { title: '发货通知合并展示', tag: '前端', owner: '林一' },
                ],
              },
            ]}
          />

          <CodeDeployCard
            tone="sky"
            repo="order-center-web"
            branch="feat/refund-flow"
            commit="a8f31c2"
            duration="42s"
            status="normal"
            statusLabel="预览已部署"
          />

          <HeatmapCard tone="white" title="近 12 周提交" matrix={COMMITS_BY_HOUR} />

          <PipelineRunCard
            tone="white"
            repo="order-center-web"
            branch="feat/refund-flow"
            commit="a8f31c2"
            runNumber="#482"
            totalDuration="3m 24s"
            status="normal"
            statusLabel="全部通过"
            defaultSelectedStageId="test"
            stages={[
              { id: 'lint', name: '类型与检查', duration: '28s', status: 'normal' },
              { id: 'test', name: '单元测试', duration: '1m 14s', status: 'normal' },
              { id: 'build', name: '产物构建', duration: '1m 02s', status: 'normal' },
              { id: 'preview', name: '预览部署', duration: '40s', status: 'normal' },
            ]}
            onRerun={() => toast({ title: '已触发流水线重跑', description: 'feat/refund-flow · #483', status: 'info' })}
          />

          <ApprovalRequestCard
            tone="white"
            title="订单中心 2.0 华东灰度发布"
            category="发布审批"
            requester={{ name: '林一', role: '前端负责', initials: '林', hue: 'accent' }}
            summary="先放量 10% 商家流量，核心指标平稳 2 小时后推进全量。"
            amountOrMeta="灰度 10%"
            submittedAt="15 分钟前"
            onDecision={(decision) =>
              toast({
                title: decision === 'approved' ? '已批准灰度发布' : '已驳回发布申请',
                status: decision === 'approved' ? 'normal' : 'warning',
              })
            }
          />
          <PollCard
            size="w"
            tone="peach"
            question="2.0 发版复盘会定在什么时间？"
            defaultValue="thu-pm"
            options={[
              { id: 'thu-pm', label: '周四 16:00', votes: 5 },
              { id: 'fri-am', label: '周五 10:30', votes: 2 },
              { id: 'fri-pm', label: '周五 15:00', votes: 1 },
            ]}
            onValueChange={() => toast({ title: '已记录投票', status: 'normal' })}
          />

          <CalendarCard
            tone="white"
            defaultYear={2026}
            defaultMonth={11}
            todayDay={27}
            eventDays={[5, 12, 18, 20, 27, 29]}
          />

          <EventTimelineCard
            tone="white"
            title="今日动态"
            subtitle="今天"
            events={[
              { time: '14:20', text: '合并 PR #142 退款流程重构', status: 'normal' },
              { time: '11:45', text: '完成订单详情页设计评审', status: 'info' },
              { time: '09:30', text: 'CI 发现 1 处订单列表回归', status: 'warning' },
              { time: '昨天', text: '发布接口变更说明', status: 'normal' },
            ]}
          />

          <ChecklistCard
            tone="white"
            title="发版检查"
            items={[
              { id: 'c1', label: '类型检查与单元测试', checked: true, tag: 'CI' },
              { id: 'c2', label: '键盘操作回归', checked: true, tag: '无障碍' },
              { id: 'c3', label: '暗色模式对比度复核', checked: true, tag: '视觉' },
              { id: 'c4', label: '订单列表滚动压测', checked: false, tag: '性能' },
              { id: 'c5', label: '更新变更日志', checked: false, tag: '文档' },
            ]}
          />

          <PhaseTimelineCard
            tone="white"
            title="2.0 里程碑"
            subtitle="12 月 3 日发布"
            phases={[
              { name: '设计定稿', date: '11/05', state: 'done' },
              { name: '接口联调', date: '11/16', state: 'done' },
              { name: '回归测试', date: '11/27', state: 'cur' },
              { name: '正式发布', date: '12/03', state: 'todo' },
            ]}
          />

          <GanttScheduleCard
            tone="white"
            title="排期"
            weeks={['W1', 'W2', 'W3', 'W4', 'W5']}
            lanes={[
              { name: '订单详情页设计', owner: '周舟', startPct: 0, widthPct: 35, hue: 'accent' },
              { name: '退款流程重构', owner: '林一', startPct: 20, widthPct: 45, hue: 'sky' },
              { name: '帮助文档与回归测试', owner: '林一 · 吴越', startPct: 50, widthPct: 38, hue: 'aqua' },
              { name: '验收与发版', owner: '全员', startPct: 80, widthPct: 20, hue: 'peach' },
            ]}
          />

          <DataTableCard tone="white" title="迭代任务" rows={tasks} />
        </Grid>
      )}

      {view === 'approvals' && (
        <div className="flex flex-col gap-8">
          <WorkspaceApprovalCenterBlock title="审批中心" />
          <WorkspaceOnboardingHubBlock title="成员入门" />
        </div>
      )}

      {view === 'files' && (
        <div className="flex flex-col gap-8">
          <FileBrowserBlock title="项目文件" />
          <WorkspaceReviewCommentsBlock title="方案评审" />
        </div>
      )}
    </div>
  )
}
