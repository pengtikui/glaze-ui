import * as React from 'react'
import { CalendarBlank, ChatCircle, Flag, Kanban, ListNumbers, UsersThree } from '@phosphor-icons/react'
import {
  KanbanBoardBlock,
  type KanbanBoardState,
  type KanbanColumn,
  type KanbanTask,
} from '@/components/blocks/kanban-board-block'
import { ScheduleAssignBlock } from '@/components/blocks/schedule-assign-block'
import { SortableListBlock } from '@/components/blocks/sortable-list-block'
import { Avatar } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { Drawer } from '@/components/ui/drawer'
import { HueTag } from '@/components/ui/hue-tag'
import { Progress } from '@/components/ui/progress'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { StatusPill } from '@/components/ui/status-pill'
import { Textarea } from '@/components/ui/textarea'
import { Tile } from '@/components/ui/tile'
import { useToast } from '@/components/ui/toast'
import { TILE_THEMES, type Hue } from '@/lib/tokens'

const COLUMNS: KanbanColumn[] = [
  { id: 'backlog', title: '待规划', hue: 'sky' },
  { id: 'doing', title: '开发中', hue: 'periwinkle', limit: 4 },
  { id: 'review', title: '评审中', hue: 'peach', limit: 3 },
  { id: 'done', title: '已完成', hue: 'mint' },
]

const task = (
  id: string,
  title: string,
  tag: string,
  tagHue: Hue,
  priority: KanbanTask['priority'],
  assignee: string,
  assigneeHue: Hue,
  due: string,
  comments: number,
  points: number,
): KanbanTask => ({ id, title, tag, tagHue, priority, assignee, assigneeHue, due, comments, points })

const INITIAL_TASKS: KanbanBoardState = {
  backlog: [
    task('GLZ-231', '看板卡片支持子任务进度', '前端', 'periwinkle', 'medium', '陈', 'coral', '12-18', 2, 5),
    task('GLZ-233', 'K 线图十字光标与区间缩放', '金融', 'mint', 'high', '陆', 'aqua', '12-19', 4, 8),
    task('GLZ-236', '文档站搜索支持拼音首字母', '文档', 'aqua', 'low', '许', 'mint', '12-22', 0, 3),
    task('GLZ-238', '暗色模式对比度无障碍审计', '设计', 'lilac', 'medium', '林', 'periwinkle', '12-23', 1, 3),
  ],
  doing: [
    task('GLZ-224', '拖拽排班分配区交互打磨', '前端', 'periwinkle', 'high', '陈', 'coral', '12-09', 9, 8),
    task('GLZ-226', '行情跑马灯性能优化', '金融', 'mint', 'medium', '陆', 'aqua', '12-10', 3, 5),
    task('GLZ-228', 'Typeset 表格横向滚动容器', '文档', 'aqua', 'medium', '许', 'mint', '12-11', 2, 3),
  ],
  review: [
    task('GLZ-217', '可编排看板布局持久化', '前端', 'periwinkle', 'high', '周', 'sky', '12-07', 6, 5),
    task('GLZ-220', '交易面板下单校验规则', '金融', 'mint', 'high', '林', 'periwinkle', '12-08', 7, 5),
  ],
  done: [
    task('GLZ-209', 'dnd-kit 依赖接入与构建验证', '工程', 'sky', 'medium', '周', 'sky', '12-03', 3, 3),
    task('GLZ-211', '看板列头 WIP 限制提示', '前端', 'periwinkle', 'low', '陈', 'coral', '12-04', 1, 2),
    task('GLZ-213', '示例标题精简与描述校对', '文档', 'aqua', 'low', '许', 'mint', '12-05', 5, 3),
  ],
}

const TEAM: { initials: string; hue: Hue }[] = [
  { initials: '陈', hue: 'coral' },
  { initials: '林', hue: 'periwinkle' },
  { initials: '周', hue: 'sky' },
  { initials: '许', hue: 'mint' },
  { initials: '陆', hue: 'aqua' },
]

const FOCUS_THEME = TILE_THEMES['sky-dark']

const PRIORITY_LABEL: Record<KanbanTask['priority'], string> = { high: '高优先级', medium: '中优先级', low: '低优先级' }

type ViewMode = 'board' | 'priority' | 'schedule'

export function ProjectKanbanPage() {
  const toast = useToast()
  const [view, setView] = React.useState<ViewMode>('board')
  const [board, setBoard] = React.useState<KanbanBoardState>(INITIAL_TASKS)
  const [opened, setOpened] = React.useState<{ task: KanbanTask; columnId: string } | null>(null)
  const [comment, setComment] = React.useState('')

  const sumPoints = (list: KanbanTask[] = []) => list.reduce((sum, t) => sum + t.points, 0)
  const totalPoints = Object.values(board).reduce((sum, list) => sum + sumPoints(list), 0)
  const donePoints = sumPoints(board.done)
  const progress = totalPoints === 0 ? 0 : Math.round((donePoints / totalPoints) * 100)
  const openedColumn = COLUMNS.find((c) => c.id === opened?.columnId)

  const stats = [
    { label: '开发中', value: board.doing?.length ?? 0, sub: `WIP 上限 ${COLUMNS[1].limit}`, hue: 'periwinkle' as Hue },
    { label: '待评审', value: board.review?.length ?? 0, sub: '平均等待 0.8 天', hue: 'peach' as Hue },
    { label: '已完成', value: board.done?.length ?? 0, sub: `${donePoints} 故事点`, hue: 'mint' as Hue },
  ]

  return (
    <div className="min-h-screen bg-glaze-canvas text-glaze-n900">
      <div className="mx-auto flex max-w-[1380px] flex-col gap-6 px-4 py-8 sm:px-6">
        <header className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-col gap-1">
            <span className="text-[12px] font-semibold tracking-[0.06em] text-glaze-n600">
              PAGE 16 · BOARD.DND · 项目看板与迭代规划
            </span>
            <h1 className="m-0 font-glaze-display text-[32px] leading-10 font-extrabold tracking-[-0.02em] text-glaze-sky-900">
              Glaze v2.2 迭代工作台
            </h1>
            <p className="m-0 text-[14px] text-glaze-n700">
              拖拽卡片流转任务状态，切换视图调整路线图优先级与值班排班
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center pl-2">
              {TEAM.map((member) => (
                <Avatar
                  key={member.initials}
                  fallback={member.initials}
                  hue={member.hue}
                  size="sm"
                  ringWidth={2}
                  ringColor="var(--glaze-canvas)"
                  className="-ml-2"
                />
              ))}
            </div>
            <StatusPill status="info" label="Sprint 24 · 剩余 6 天" />
            <SegmentedControl
              size="sm"
              value={view}
              onValueChange={setView}
              options={[
                { value: 'board', label: '看板', icon: <Kanban size={14} weight="bold" /> },
                { value: 'priority', label: '优先级', icon: <ListNumbers size={14} weight="bold" /> },
                { value: 'schedule', label: '排班', icon: <UsersThree size={14} weight="bold" /> },
              ]}
            />
          </div>
        </header>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Tile tone="sky-dark" padding="compact" className="min-h-[132px] justify-between gap-3">
            <span className="text-[13px] font-medium" style={{ color: FOCUS_THEME.soft }}>
              迭代完成度
            </span>
            <div className="flex items-baseline gap-2">
              <span className="font-glaze-display text-[34px] leading-9 font-extrabold tabular-nums">{progress}%</span>
              <span className="text-[12px]" style={{ color: FOCUS_THEME.soft }}>
                {donePoints} / {totalPoints} 故事点
              </span>
            </div>
            <Progress value={progress} height="md" trackColor={FOCUS_THEME.track} barColor={FOCUS_THEME.ink} />
          </Tile>
          {stats.map((stat) => (
            <Tile key={stat.label} tone="white" padding="compact" className="min-h-[132px] justify-between gap-3">
              <HueTag hue={stat.hue} size="sm" className="self-start">
                {stat.label}
              </HueTag>
              <span className="font-glaze-display text-[34px] leading-9 font-extrabold tabular-nums">{stat.value}</span>
              <span className="text-[12px] text-glaze-n600">{stat.sub}</span>
            </Tile>
          ))}
        </div>

        {view === 'board' && (
          <KanbanBoardBlock
            title="Sprint 24 看板"
            columns={COLUMNS}
            defaultTasks={board}
            onTasksChange={setBoard}
            onTaskOpen={(openedTask, columnId) => setOpened({ task: openedTask, columnId })}
          />
        )}
        {view === 'priority' && <SortableListBlock />}
        {view === 'schedule' && <ScheduleAssignBlock title="发布周值班排班" />}
      </div>

      <Drawer
        open={Boolean(opened)}
        onOpenChange={(open) => !open && setOpened(null)}
        title={opened?.task.title ?? ''}
        description={opened ? `${opened.task.id} · ${openedColumn?.title ?? ''}` : undefined}
        footer={
          <div className="flex items-center justify-end gap-2">
            <Button variant="secondary" size="sm" onClick={() => setOpened(null)}>
              关闭
            </Button>
            <Button
              variant="primary"
              size="sm"
              disabled={!comment.trim()}
              onClick={() => {
                toast({ title: '评论已发布', description: comment.trim(), status: 'normal' })
                setComment('')
              }}
            >
              发布评论
            </Button>
          </div>
        }
      >
        {opened && (
          <div className="flex flex-col gap-5">
            <div className="flex flex-wrap items-center gap-2">
              <HueTag hue={opened.task.tagHue} size="sm">
                {opened.task.tag}
              </HueTag>
              {openedColumn && (
                <HueTag hue={openedColumn.hue} size="sm">
                  {openedColumn.title}
                </HueTag>
              )}
            </div>

            <dl className="m-0 grid grid-cols-2 gap-3 text-[13px]">
              <div className="flex flex-col gap-1.5 rounded-inner bg-glaze-n25 p-3.5">
                <dt className="text-[12px] text-glaze-n600">负责人</dt>
                <dd className="m-0 flex items-center gap-2 font-bold">
                  <Avatar fallback={opened.task.assignee} hue={opened.task.assigneeHue} size="xs" />
                  {opened.task.assignee}
                </dd>
              </div>
              <div className="flex flex-col gap-1.5 rounded-inner bg-glaze-n25 p-3.5">
                <dt className="text-[12px] text-glaze-n600">优先级</dt>
                <dd className="m-0 flex items-center gap-1.5 font-bold">
                  <Flag size={14} weight="fill" className="text-glaze-coral-500" />
                  {PRIORITY_LABEL[opened.task.priority]}
                </dd>
              </div>
              <div className="flex flex-col gap-1.5 rounded-inner bg-glaze-n25 p-3.5">
                <dt className="text-[12px] text-glaze-n600">截止日期</dt>
                <dd className="m-0 flex items-center gap-1.5 font-bold">
                  <CalendarBlank size={14} />
                  {opened.task.due}
                </dd>
              </div>
              <div className="flex flex-col gap-1.5 rounded-inner bg-glaze-n25 p-3.5">
                <dt className="text-[12px] text-glaze-n600">故事点 / 评论</dt>
                <dd className="m-0 flex items-center gap-1.5 font-bold">
                  {opened.task.points} pt
                  <ChatCircle size={14} className="ml-2" />
                  {opened.task.comments}
                </dd>
              </div>
            </dl>

            <div className="flex flex-col gap-2">
              <span className="text-[12px] font-bold text-glaze-n600">补充评论</span>
              <Textarea
                rows={4}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="记录进展、阻塞点或评审意见…"
              />
            </div>
          </div>
        )}
      </Drawer>
    </div>
  )
}
