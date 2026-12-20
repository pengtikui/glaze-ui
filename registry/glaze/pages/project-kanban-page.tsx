import * as React from 'react'
import {
  CalendarBlank,
  ChatCircle,
  ChatCircleText,
  CheckSquareOffset,
  Flag,
  Kanban,
  ListNumbers,
  Path,
  UsersThree,
} from '@phosphor-icons/react'
import {
  KanbanBoardBlock,
  type KanbanBoardState,
  type KanbanColumn,
  type KanbanTask,
} from '@/components/blocks/kanban-board-block'
import { ScheduleAssignBlock } from '@/components/blocks/schedule-assign-block'
import { SortableListBlock } from '@/components/blocks/sortable-list-block'
import { WorkspaceApprovalCenterBlock } from '@/components/blocks/workspace-approval-center-block'
import { WorkspaceReviewCommentsBlock } from '@/components/blocks/workspace-review-comments-block'
import { WorkspaceRoadmapBlock } from '@/components/blocks/workspace-roadmap-block'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import {
  Drawer,
  DrawerBody,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from '@/components/ui/drawer'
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
    task('YF-231', '订单列表支持批量导出', '前端', 'periwinkle', 'medium', '陈', 'coral', '12-18', 2, 5),
    task('YF-233', 'K 线图十字光标与区间缩放', '金融', 'mint', 'high', '陆', 'aqua', '12-19', 4, 8),
    task('YF-236', '帮助中心搜索支持拼音首字母', '文档', 'aqua', 'low', '许', 'mint', '12-22', 0, 3),
    task('YF-238', '暗色模式对比度检查', '设计', 'lilac', 'medium', '林', 'periwinkle', '12-23', 1, 3),
  ],
  doing: [
    task('YF-224', '排班页拖拽交互优化', '前端', 'periwinkle', 'high', '陈', 'coral', '12-09', 9, 8),
    task('YF-226', '行情列表性能优化', '金融', 'mint', 'medium', '陆', 'aqua', '12-10', 3, 5),
    task('YF-228', '帮助文档表格横向滚动', '文档', 'aqua', 'medium', '许', 'mint', '12-11', 2, 3),
  ],
  review: [
    task('YF-217', '看板布局保存到账号', '前端', 'periwinkle', 'high', '周', 'sky', '12-07', 6, 5),
    task('YF-220', '下单校验规则', '金融', 'mint', 'high', '林', 'periwinkle', '12-08', 7, 5),
  ],
  done: [
    task('YF-209', '拖拽库升级与构建验证', '工程', 'sky', 'medium', '周', 'sky', '12-03', 3, 3),
    task('YF-211', '看板列任务数上限提示', '前端', 'periwinkle', 'low', '陈', 'coral', '12-04', 1, 2),
    task('YF-213', '帮助文档标题校对', '文档', 'aqua', 'low', '许', 'mint', '12-05', 5, 3),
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

const PRIORITY_LABEL: Record<KanbanTask['priority'], string> = { high: '高', medium: '中', low: '低' }

type ViewMode = 'board' | 'priority' | 'schedule' | 'roadmap' | 'reviews' | 'approvals'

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
    { label: '开发中', value: board.doing?.length ?? 0, sub: `上限 ${COLUMNS[1].limit} 个`, hue: 'periwinkle' as Hue },
    { label: '待评审', value: board.review?.length ?? 0, sub: '平均等待 0.8 天', hue: 'peach' as Hue },
    { label: '已完成', value: board.done?.length ?? 0, sub: `${donePoints} 故事点`, hue: 'mint' as Hue },
  ]

  return (
    <div className="min-h-screen bg-glaze-canvas text-glaze-n900">
      <div className="mx-auto flex max-w-312 flex-col gap-8 px-4 py-8 sm:px-6 sm:py-10">
        <header className="flex flex-wrap items-end justify-between gap-4">
          <h1 className="m-0 font-glaze-display text-[32px] leading-[36px] font-semibold tracking-[-0.015em] text-glaze-sky-900 sm:text-[38px] sm:leading-[46px]">
            v2.2 迭代
          </h1>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center pl-2">
              {TEAM.map((member) => (
                <Avatar key={member.initials} hue={member.hue} size="sm" className="-ml-2 ring-2 ring-glaze-canvas"><AvatarFallback>{member.initials}</AvatarFallback></Avatar>
              ))}
            </div>
            <StatusPill status="info">Sprint 24 · 剩余 6 天</StatusPill>
            <div className="max-w-full overflow-x-auto">
              <SegmentedControl
                size="sm"
                value={view}
                onValueChange={setView}
                options={[
                  { value: 'board', label: '看板', icon: <Kanban size={14} weight="bold" /> },
                  { value: 'priority', label: '优先级', icon: <ListNumbers size={14} weight="bold" /> },
                  { value: 'schedule', label: '排班', icon: <UsersThree size={14} weight="bold" /> },
                  { value: 'roadmap', label: '路线图', icon: <Path size={14} weight="bold" /> },
                  { value: 'reviews', label: '评审讨论', icon: <ChatCircleText size={14} weight="bold" /> },
                  { value: 'approvals', label: '审批中心', icon: <CheckSquareOffset size={14} weight="bold" /> },
                ]}
              />
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Tile tone="sky-dark" className="min-h-[140px] justify-between gap-3">
            <span className="text-[14px] leading-[20px] font-medium" style={{ color: FOCUS_THEME.soft }}>
              迭代完成度
            </span>
            <div className="flex items-baseline gap-2">
              <span className="font-glaze-display text-[32px] leading-[36px] font-bold tracking-[-0.02em] tabular-nums">{progress}%</span>
              <span className="text-[12px] leading-[16px]" style={{ color: FOCUS_THEME.soft }}>
                {donePoints} / {totalPoints} 故事点
              </span>
            </div>
            <Progress value={progress} size="md" className="**:data-[slot=progress-indicator]:bg-(--tile-ink)" />
          </Tile>
          {stats.map((stat) => (
            <Tile key={stat.label} tone="white" className="min-h-[140px] justify-between gap-3">
              <HueTag hue={stat.hue} size="sm" className="self-start">
                {stat.label}
              </HueTag>
              <span className="font-glaze-display text-[32px] leading-[36px] font-bold tracking-[-0.02em] tabular-nums">{stat.value}</span>
              <span className="text-[12px] leading-[16px] text-glaze-n600">{stat.sub}</span>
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
        {view === 'schedule' && <ScheduleAssignBlock title="发布周值班" />}
        {view === 'roadmap' && <WorkspaceRoadmapBlock title="v2.2 迭代路线图" />}
        {view === 'reviews' && <WorkspaceReviewCommentsBlock title="评审讨论" />}
        {view === 'approvals' && <WorkspaceApprovalCenterBlock title="审批中心" />}
      </div>

      <Drawer
        open={Boolean(opened)}
        onOpenChange={(open) => !open && setOpened(null)}
      >
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>{opened?.task.title ?? ''}</DrawerTitle>
            {opened && (
              <DrawerDescription>
                {opened.task.id} · {openedColumn?.title}
              </DrawerDescription>
            )}
          </DrawerHeader>
          <DrawerBody>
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

                <dl className="m-0 grid grid-cols-2 gap-3 text-[14px] leading-[20px]">
                  <div className="flex flex-col gap-1.5 rounded-inner bg-glaze-n25 p-4">
                    <dt className="text-[12px] leading-[16px] text-glaze-n600">负责人</dt>
                    <dd className="m-0 flex items-center gap-2 font-bold">
                      <Avatar hue={opened.task.assigneeHue} size="xs"><AvatarFallback>{opened.task.assignee}</AvatarFallback></Avatar>
                      {opened.task.assignee}
                    </dd>
                  </div>
                  <div className="flex flex-col gap-1.5 rounded-inner bg-glaze-n25 p-4">
                    <dt className="text-[12px] leading-[16px] text-glaze-n600">优先级</dt>
                    <dd className="m-0 flex items-center gap-1.5 font-bold">
                      <Flag size={14} weight="fill" className="text-glaze-coral-500" />
                      {PRIORITY_LABEL[opened.task.priority]}
                    </dd>
                  </div>
                  <div className="flex flex-col gap-1.5 rounded-inner bg-glaze-n25 p-4">
                    <dt className="text-[12px] leading-[16px] text-glaze-n600">截止日期</dt>
                    <dd className="m-0 flex items-center gap-1.5 font-bold">
                      <CalendarBlank size={14} />
                      {opened.task.due}
                    </dd>
                  </div>
                  <div className="flex flex-col gap-1.5 rounded-inner bg-glaze-n25 p-4">
                    <dt className="text-[12px] leading-[16px] text-glaze-n600">故事点 / 评论</dt>
                    <dd className="m-0 flex items-center gap-1.5 font-bold">
                      {opened.task.points} pt
                      <ChatCircle size={14} className="ml-2" />
                      {opened.task.comments}
                    </dd>
                  </div>
                </dl>

                <div className="flex flex-col gap-2">
                  <span className="text-[14px] leading-[20px] font-medium text-glaze-n700">评论</span>
                  <Textarea
                    rows={4}
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="写评论…"
                  />
                </div>
              </div>
            )}
          </DrawerBody>
          <DrawerFooter>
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
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    </div>
  )
}
