import * as React from 'react'
import { ArrowCounterClockwiseIcon, BellRingingIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { MembersCard } from '@/components/cards/members-card'
import { NpsScoreCard } from '@/components/cards/nps-score-card'
import {
  OnboardingChecklistCard,
  type OnboardingStep,
} from '@/components/cards/onboarding-checklist-card'
import { PollCard, type PollOption } from '@/components/cards/poll-card'
import { QuickEntryCard } from '@/components/cards/quick-entry-card'
import BookOpenIcon from 'kubai-icons-react/icons/book-open'
import CompassIcon from 'kubai-icons-react/icons/compass'
import RocketIcon from 'kubai-icons-react/icons/rocket'
import ShieldCheckIcon from 'kubai-icons-react/icons/shield-check'
import { Button } from '@/components/ui/button'
import { useConfetti } from '@/components/ui/confetti'
import { Grid } from '@/components/ui/grid'
import { StatusPill } from '@/components/ui/status-pill'
import { useToast } from '@/components/ui/toast'
import { createChangeEventDetails, useControllableState, type ChangeEventDetails } from '@/lib/controllable'
import type { Hue, Status, TileTone } from '@/lib/tokens'

export type WorkspaceOnboardingHubBlockChangeEventDetails = ChangeEventDetails<'item-press' | 'none'>

export interface WorkspaceOnboardingHubBlockProps
  extends Omit<React.ComponentProps<'section'>, 'title' | 'onSelect' | 'onSubmit' | 'onChange'> {
  /** Block title */
  title?: string
  /** Optional subtitle (data or status) */
  subtitle?: string
  /** Onboarding steps in the checklist; pass it together with onStepsChange to control the list */
  steps?: OnboardingStep[]
  /** Onboarding steps the checklist starts with when it manages the list itself */
  defaultSteps?: OnboardingStep[]
  /** Called with the next steps when one is checked or unchecked, or the checklist is reset */
  onStepsChange?: (steps: OnboardingStep[], eventDetails: WorkspaceOnboardingHubBlockChangeEventDetails) => void
  /** Team survey poll question */
  pollQuestion?: string
  /** Team survey poll options */
  pollOptions?: PollOption[]
  /** Team satisfaction NPS summary */
  nps?: OnboardingNpsSummary
  /** Shortcut entries */
  shortcuts?: OnboardingShortcutItem[]
  /** New member overview data */
  members?: OnboardingMemberSummary
  /** Called with the step id and its new state when a step is checked or unchecked */
  onStepToggle?: (id: string, completed: boolean) => void
  /** Called with the step id when its action button is clicked */
  onStepAction?: (id: string) => void
  /** Called with the option id when a poll option is picked or changed */
  onVote?: (optionId: string) => void
  /** Called with the unfinished steps when the reminder button is clicked */
  onSendReminder?: (pendingSteps: OnboardingStep[]) => void
  /** Called with the shortcut when its card is clicked */
  onShortcutSelect?: (shortcut: OnboardingShortcutItem) => void
}

export interface OnboardingNpsSummary {
  /** Card title */
  title: string
  /** Net Promoter Score (-100 to 100) */
  score: number
  /** Change vs. previous period text */
  delta?: string
  /** Status of the change pill */
  deltaStatus?: Status
  /** Number of valid responses */
  responses: number
  /** Promoter share (0–100) */
  promoters: number
  /** Passive share (0–100) */
  passives: number
  /** Detractor share (0–100) */
  detractors: number
}

export interface OnboardingShortcutItem {
  /** Unique entry ID */
  id: string
  /** Entry title */
  title: string
  /** Entry subtitle */
  subtitle: string
  /** Bottom data label */
  badge?: string
  /** Card background */
  tone: TileTone
  /** Icon (Glaze icon component or ReactNode) */
  icon: React.ReactNode
}

export interface OnboardingMemberSummary {
  /** Card label */
  label: string
  /** Headcount text */
  countLabel: string
  /** Additional note */
  description?: string
  /** Member avatars */
  list: { label: string; hue: Hue; src?: string }[]
}

const DEFAULT_STEPS: OnboardingStep[] = [
  {
    id: 'step-sso',
    title: '绑定企业单点登录与双因素验证',
    description: '开通飞书、GitHub 与 VPN 统一认证',
    completed: true,
    actionLabel: '查看',
  },
  {
    id: 'step-dev',
    title: '完成本地开发环境与测试集群接入',
    description: '拉取核心仓库并验证首条预发布构建',
    completed: true,
    actionLabel: '指引',
  },
  {
    id: 'step-mentor',
    title: '与入职导师完成首次 1 对 1 同步',
    description: '明确首月交付目标与团队协作规范',
    completed: false,
    actionLabel: '约时间',
  },
  {
    id: 'step-security',
    title: '签署信息安全与生产变更红线确认',
    description: '预计耗时 8 分钟 · 含线上发布权限说明',
    completed: false,
    actionLabel: '前往',
  },
  {
    id: 'step-survey',
    title: '提交首周入职体验匿名反馈',
    description: '帮助人效与平台团队持续改进文档与工具',
    completed: false,
    actionLabel: '填写',
  },
]

const DEFAULT_POLL_QUESTION = '下期新人技术分享会，你最想听哪个主题？'

const DEFAULT_POLL_OPTIONS: PollOption[] = [
  { id: 'opt-arch', label: '核心交易链路架构拆解', votes: 38, hue: 'periwinkle' },
  { id: 'opt-observability', label: '线上排障与可观测性实战', votes: 29, hue: 'sky' },
  { id: 'opt-design', label: '组件规范与研发协作提效', votes: 21, hue: 'mint' },
]

const DEFAULT_NPS: OnboardingNpsSummary = {
  title: '季度入职满意度',
  score: 68,
  delta: '+6',
  deltaStatus: 'normal',
  responses: 142,
  promoters: 76,
  passives: 16,
  detractors: 8,
}

const DEFAULT_SHORTCUTS: OnboardingShortcutItem[] = [
  {
    id: 'sc-handbook',
    title: '员工手册',
    subtitle: '制度、休假与报销',
    badge: '48 篇文档',
    tone: 'white',
    icon: <BookOpenIcon />,
  },
  {
    id: 'sc-devbox',
    title: '环境初始化',
    subtitle: '一键脚本与镜像源',
    badge: '平均 6 分钟',
    tone: 'white',
    icon: <RocketIcon />,
  },
  {
    id: 'sc-mentor',
    title: '导师配对',
    subtitle: '产研跨组结对计划',
    badge: '18 位导师',
    tone: 'white',
    icon: <CompassIcon />,
  },
  {
    id: 'sc-access',
    title: '权限申请',
    subtitle: '仓库、看板与云资源',
    badge: '平均 12 分钟审批',
    tone: 'sky-dark',
    icon: <ShieldCheckIcon />,
  },
]

const DEFAULT_MEMBERS: OnboardingMemberSummary = {
  label: '本月新成员',
  countLabel: '12 人',
  description: '4 个部门 · 全部已配导师',
  list: [
    { label: '沈', hue: 'periwinkle' },
    { label: '顾', hue: 'sky' },
    { label: '程', hue: 'mint' },
    { label: '苏', hue: 'peach' },
    { label: '江', hue: 'rose' },
    { label: '唐', hue: 'aqua' },
  ],
}

export function WorkspaceOnboardingHubBlock({
  title = '入职与团队满意度',
  subtitle,
  steps: stepsProp,
  defaultSteps = DEFAULT_STEPS,
  onStepsChange,
  pollQuestion = DEFAULT_POLL_QUESTION,
  pollOptions: initialPollOptions = DEFAULT_POLL_OPTIONS,
  nps = DEFAULT_NPS,
  shortcuts = DEFAULT_SHORTCUTS,
  members = DEFAULT_MEMBERS,
  onStepToggle,
  onStepAction,
  onVote,
  onSendReminder,
  onShortcutSelect,
  className,
  ...props
}: WorkspaceOnboardingHubBlockProps) {
  const toast = useToast()
  const fireConfetti = useConfetti()
  const [steps, setSteps] = useControllableState<OnboardingStep[], WorkspaceOnboardingHubBlockChangeEventDetails>(
    stepsProp,
    defaultSteps,
    onStepsChange,
  )
  // The checklist as first rendered, which the reset button goes back to
  const [initialSteps] = React.useState(steps)
  const [selectedVote, setSelectedVote] = React.useState<string | undefined>(undefined)

  const doneCount = steps.filter((s) => Boolean(s.completed)).length
  const totalCount = steps.length
  const allDone = totalCount > 0 && doneCount === totalCount

  const handleStepToggle = (id: string, completed: boolean) => {
    const target = steps.find((s) => s.id === id)
    const next = steps.map((s) => (s.id === id ? { ...s, completed } : s))
    if (!setSteps(next, createChangeEventDetails('none'))) return
    onStepToggle?.(id, completed)
    if (completed && steps.every((s) => s.id === id || s.completed)) fireConfetti({ preset: 'cannons' })
    if (target) {
      toast({
        title: completed ? `已完成「${target.title}」` : `已恢复待办「${target.title}」`,
        status: completed ? 'normal' : 'info',
      })
    }
  }

  const handleStepAction = (id: string) => {
    const target = steps.find((s) => s.id === id)
    if (!target) return
    onStepAction?.(id)
    toast({
      title: `已打开「${target.title}」`,
      description: target.description,
      status: 'info',
    })
  }

  const handleVoteChange = (optionId: string) => {
    setSelectedVote(optionId)
    onVote?.(optionId)
    const opt = initialPollOptions.find((o) => o.id === optionId)
    if (opt) {
      toast({
        title: '投票已记录',
        description: `已选择「${opt.label}」`,
        status: 'normal',
      })
    }
  }

  const handleResetChecklist = (event: React.SyntheticEvent) => {
    if (!setSteps(initialSteps, createChangeEventDetails('item-press', event))) return
    toast({ title: '清单进度已重置', status: 'info' })
  }

  const pollOptionsWithVote = React.useMemo(
    () =>
      initialPollOptions.map((opt) => ({
        ...opt,
        votes: opt.votes + (selectedVote === opt.id ? 1 : 0),
      })),
    [initialPollOptions, selectedVote],
  )

  return (
    <section
      data-slot="workspace-onboarding-hub-block"
      className={cn('flex w-full flex-col gap-5', className)}
      {...props}
    >
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2.5">
            <h2 className="m-0 font-glaze-display text-xl leading-7 font-semibold text-glaze-n900">
              {title}
            </h2>
            <StatusPill status={allDone ? 'normal' : 'info'} size="sm">
              {allDone ? '全部完成' : `已完成 ${doneCount}/${totalCount}`}
            </StatusPill>
          </div>
          {subtitle && (
            <p className="m-0 mt-1 text-sm leading-5 text-glaze-n600">{subtitle}</p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button size="sm" variant="secondary" onClick={handleResetChecklist}>
            <ArrowCounterClockwiseIcon size={14} weight="bold" />
            <span>重置清单</span>
          </Button>
          <Button
            size="sm"
            variant="primary"
            onClick={() => {
              onSendReminder?.(steps.filter((s) => !s.completed))
              toast({
                title: '已向未完成成员发送提醒',
                description: `剩余 ${Math.max(0, totalCount - doneCount)} 项待办`,
                status: 'normal',
              })
            }}
          >
            <BellRingingIcon size={14} weight="bold" />
            <span>发送提醒</span>
          </Button>
        </div>
      </div>

      <Grid>
        <OnboardingChecklistCard
          size="l"
          tone="white"
          title="首周入职清单"
          subtitle={`${doneCount}/${totalCount} 项完成`}
          steps={steps}
          onToggle={handleStepToggle}
          onStepAction={handleStepAction}
        />

        <NpsScoreCard
          size="w"
          tone="accent"
          title={nps.title}
          score={nps.score}
          delta={nps.delta}
          deltaStatus={nps.deltaStatus}
          responses={nps.responses}
          promoters={nps.promoters}
          passives={nps.passives}
          detractors={nps.detractors}
        />

        <PollCard
          size="s"
          tone="white"
          question={pollQuestion}
          options={pollOptionsWithVote}
          value={selectedVote}
          onValueChange={handleVoteChange}
        />

        <MembersCard
          size="s"
          tone="white"
          label={members.label}
          countLabel={members.countLabel}
          description={members.description}
          members={members.list}
        />

        {shortcuts.map((item) => (
          <QuickEntryCard
            key={item.id}
            size="s"
            tone={item.tone}
            title={item.title}
            subtitle={item.subtitle}
            badge={item.badge}
            icon={item.icon}
            onClick={() => {
              onShortcutSelect?.(item)
              toast({
                title: `正在进入${item.title}`,
                description: item.subtitle,
                status: 'info',
              })
            }}
          />
        ))}
      </Grid>
    </section>
  )
}
