import * as React from 'react'
import { MagnifyingGlass, ThumbsDown, ThumbsUp } from '@phosphor-icons/react'
import { cn } from 'cn'
import CreditCardIcon from 'kubai-icons-react/icons/credit-card'
import LifebuoyIcon from 'kubai-icons-react/icons/lifebuoy'
import PackageIcon from 'kubai-icons-react/icons/package'
import ShieldUserIcon from 'kubai-icons-react/icons/shield-user'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Button } from '@/components/ui/button'
import { EmptyState, EmptyStateActions, EmptyStateIcon, EmptyStateTitle } from '@/components/ui/empty-state'
import { FeatureIcon, type FeatureIconProps } from '@/components/ui/feature-icon'
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input'
import { Tile } from '@/components/ui/tile'
import type { Hue } from '@/lib/tokens'

export interface SocialHelpCenterBlockProps
  extends Omit<React.ComponentProps<'section'>, 'title' | 'onSelect' | 'onSubmit' | 'onChange'> {
  title?: string
  topics?: HelpTopic[]
  questions?: HelpQuestion[]
  /** Called when a question is rated */
  onFeedback?: (questionId: string, helpful: boolean) => void
  /** Called when the contact button is clicked */
  onContact?: () => void
}

export interface HelpTopic {
  id: string
  label: string
  icon: FeatureIconProps['icon']
  hue: Hue
}

export interface HelpQuestion {
  id: string
  /** Topic ID */
  topic: string
  question: string
  answer: string
}

const DEFAULT_TOPICS: HelpTopic[] = [
  { id: 'order', label: '订单与配送', icon: PackageIcon, hue: 'sky' },
  { id: 'payment', label: '付款与退款', icon: CreditCardIcon, hue: 'mint' },
  { id: 'account', label: '账户与隐私', icon: ShieldUserIcon, hue: 'lilac' },
]

const DEFAULT_QUESTIONS: HelpQuestion[] = [
  { id: 'q1', topic: 'order', question: '下单后还能改地址吗？', answer: '发货前可以在订单详情里改一次。已经发货的，请联系承运商改派，部分城市会收 5 元。' },
  { id: 'q2', topic: 'order', question: '多久能收到？', answer: '江浙沪次日达，其他地区 2 到 4 天。偏远地区以订单页显示的日期为准。' },
  { id: 'q3', topic: 'payment', question: '退款什么时候到账？', answer: '仓库收到退货后 1 个工作日内审核，原路退回。银行卡 1 到 3 个工作日到账，余额实时到账。' },
  { id: 'q4', topic: 'payment', question: '怎么开发票？', answer: '在订单详情点“开发票”，填好抬头后 10 分钟内发到邮箱。完成 180 天内的订单都能开。' },
  { id: 'q5', topic: 'account', question: '换手机号后怎么登录？', answer: '用邮箱验证码登录，再到账户设置里换绑新号码。两种方式都用不了时，提交身份证明由人工处理。' },
  { id: 'q6', topic: 'account', question: '怎么注销账户？', answer: '账户设置里提交申请，15 天冷静期内登录会自动取消。注销后订单和积分无法恢复。' },
]

export function SocialHelpCenterBlock({
  title = '需要什么帮助？',
  topics = DEFAULT_TOPICS,
  questions = DEFAULT_QUESTIONS,
  onFeedback,
  onContact,
  className,
  ...props
}: SocialHelpCenterBlockProps) {
  const [query, setQuery] = React.useState('')
  const [topic, setTopic] = React.useState<string | null>(null)
  const [feedback, setFeedback] = React.useState<Record<string, boolean>>({})

  const keyword = query.trim().toLowerCase()
  const visible = questions.filter(
    (item) =>
      (!topic || item.topic === topic) &&
      (!keyword || `${item.question} ${item.answer}`.toLowerCase().includes(keyword)),
  )

  return (
    <section
      data-slot="social-help-center-block"
      className={cn('mx-auto flex w-full max-w-4xl flex-col gap-4', className)}
      {...props}
    >
      <Tile tone="periwinkle" className="items-center gap-6 px-6 py-10">
        <h3 className="m-0 text-center font-glaze-display text-3xl font-semibold">{title}</h3>
        <InputGroup surface="white" className="w-full max-w-lg">
          <InputGroupAddon>
            <MagnifyingGlass size={18} />
          </InputGroupAddon>
          <InputGroupInput
            aria-label="搜索问题"
            placeholder="退款、发票、换绑…"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </InputGroup>
      </Tile>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {topics.map((item) => {
          const active = topic === item.id
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={active}
              onClick={() => setTopic(active ? null : item.id)}
              className="cursor-pointer rounded-tile text-left outline-none focus-visible:ring-2 focus-visible:ring-glaze-accent-500"
            >
              <Tile tone={active ? item.hue : 'white'} interactive className="min-h-0 flex-row items-center justify-start gap-4 p-4">
                <FeatureIcon icon={item.icon} hue={item.hue} />
                <span className="flex min-w-0 flex-col">
                  <span className="truncate text-base font-semibold">{item.label}</span>
                  <span className="text-sm text-(--tile-soft)">
                    {questions.filter((question) => question.topic === item.id).length} 个问题
                  </span>
                </span>
              </Tile>
            </button>
          )
        })}
      </div>

      <Tile className="gap-2 p-6">
        {visible.length > 0 ? (
          <Accordion>
            {visible.map((item) => (
              <AccordionItem key={item.id} value={item.id}>
                <AccordionTrigger>{item.question}</AccordionTrigger>
                <AccordionContent>
                  <div className="flex flex-col gap-3">
                    <p className="m-0 leading-relaxed">{item.answer}</p>
                    <div className="flex items-center gap-1">
                      {[true, false].map((helpful) => {
                        const active = feedback[item.id] === helpful
                        const ThumbIcon = helpful ? ThumbsUp : ThumbsDown
                        return (
                          <Button
                            key={String(helpful)}
                            size="sm"
                            variant={active ? 'soft' : 'ghost'}
                            aria-pressed={active}
                            onClick={() => {
                              setFeedback({ ...feedback, [item.id]: helpful })
                              onFeedback?.(item.id, helpful)
                            }}
                          >
                            <ThumbIcon size={14} weight={active ? 'fill' : 'regular'} />
                            {helpful ? '有用' : '没用'}
                          </Button>
                        )
                      })}
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        ) : (
          <EmptyState size="sm">
            <EmptyStateIcon icon={LifebuoyIcon} hue="periwinkle" />
            <EmptyStateTitle>没有相关问题</EmptyStateTitle>
            <EmptyStateActions>
              <Button onClick={onContact}>联系客服</Button>
            </EmptyStateActions>
          </EmptyState>
        )}
      </Tile>
    </section>
  )
}
