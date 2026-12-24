import * as React from 'react'
import {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoiceDescription,
  QuestionnaireChoices,
  QuestionnaireDescription,
  QuestionnaireError,
  QuestionnaireInput,
  QuestionnaireItem,
  QuestionnaireNext,
  QuestionnairePrevious,
  QuestionnaireProgress,
  QuestionnaireSkip,
  QuestionnaireSubmit,
  QuestionnaireTitle,
} from '@/components/ui/questionnaire'
import { Textarea } from '@/components/ui/textarea'
import { useToast } from '@/components/ui/toast'
import type { ComponentDemoGroup } from '@/docs/examples/types'

/* ============================================================================
 * 1. Hero — 新成员引导
 * ========================================================================== */
const ONBOARDING = [
  {
    name: 'role',
    title: '你主要做什么工作？',
    required: true,
    choices: [
      { value: 'product', label: '产品与设计' },
      { value: 'engineering', label: '研发与测试' },
      { value: 'marketing', label: '市场与运营' },
    ],
  },
  {
    name: 'goals',
    title: '想先用来做什么？',
    description: '可以选多个',
    multiple: true,
    choices: [
      { value: 'planning', label: '排期和进度' },
      { value: 'review', label: '需求评审' },
      { value: 'bugs', label: '缺陷跟踪' },
      { value: 'feedback', label: '客户反馈' },
    ],
  },
  {
    name: 'team',
    title: '团队有多少人？',
    required: true,
    choices: [
      { value: '1', label: '只有我' },
      { value: '2-10', label: '2–10 人' },
      { value: '11-50', label: '11–50 人' },
      { value: '50+', label: '50 人以上' },
    ],
  },
]

function QuestionnaireHeroDemo() {
  const toast = useToast()
  return (
    <Questionnaire
      items={ONBOARDING}
      className="mx-auto max-w-md"
      onSubmit={(event) => {
        event.preventDefault()
        toast({ title: '回答已提交', status: 'normal' })
        event.currentTarget.reset()
      }}
    >
      <QuestionnaireProgress />
      {ONBOARDING.map((question) => (
        <QuestionnaireItem
          key={question.name}
          name={question.name}
          required={question.required}
          multiple={question.multiple}
        >
          <QuestionnaireTitle>{question.title}</QuestionnaireTitle>
          {question.description && (
            <QuestionnaireDescription>{question.description}</QuestionnaireDescription>
          )}
          <QuestionnaireChoices>
            {question.choices.map((choice) => (
              <QuestionnaireChoice key={choice.value} value={choice.value}>
                {choice.label}
              </QuestionnaireChoice>
            ))}
          </QuestionnaireChoices>
          <QuestionnaireError />
        </QuestionnaireItem>
      ))}
      <QuestionnaireActions>
        <QuestionnairePrevious />
        <QuestionnaireSkip />
        <QuestionnaireNext />
        <QuestionnaireSubmit />
      </QuestionnaireActions>
    </Questionnaire>
  )
}

/* ============================================================================
 * 2. 快捷键
 * ========================================================================== */
const DEPLOY = [
  {
    name: 'environment',
    required: true,
    choices: [{ value: 'preview' }, { value: 'production' }],
  },
  {
    name: 'strategy',
    required: true,
    choices: [{ value: 'canary' }, { value: 'rolling' }, { value: 'full' }],
  },
]

function QuestionnaireShortcutsDemo() {
  const toast = useToast()
  return (
    <Questionnaire
      items={DEPLOY}
      shortcuts="letters"
      className="mx-auto max-w-md"
      onSubmit={(event) => {
        event.preventDefault()
        toast({ title: '发布已开始', status: 'normal' })
        event.currentTarget.reset()
      }}
    >
      <QuestionnaireItem name="environment" required>
        <QuestionnaireTitle>发布到哪个环境？</QuestionnaireTitle>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="preview">
            预览环境
            <QuestionnaireChoiceDescription>只有团队成员能访问</QuestionnaireChoiceDescription>
          </QuestionnaireChoice>
          <QuestionnaireChoice value="production">
            生产环境
            <QuestionnaireChoiceDescription>所有用户都会看到</QuestionnaireChoiceDescription>
          </QuestionnaireChoice>
        </QuestionnaireChoices>
        <QuestionnaireError />
      </QuestionnaireItem>
      <QuestionnaireItem name="strategy" required>
        <QuestionnaireTitle>怎么放量？</QuestionnaireTitle>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="canary">先放 5%，观察 30 分钟</QuestionnaireChoice>
          <QuestionnaireChoice value="rolling">分四批，每批间隔 10 分钟</QuestionnaireChoice>
          <QuestionnaireChoice value="full">一次全部更新</QuestionnaireChoice>
        </QuestionnaireChoices>
        <QuestionnaireError />
      </QuestionnaireItem>
      <QuestionnaireActions>
        <QuestionnairePrevious />
        <QuestionnaireNext />
        <QuestionnaireSubmit>发布</QuestionnaireSubmit>
      </QuestionnaireActions>
    </Questionnaire>
  )
}

/* ============================================================================
 * 3. 自由填写
 * ========================================================================== */
const SURVEY = [
  {
    name: 'source',
    required: true,
    choices: [{ value: 'friend' }, { value: 'search' }, { value: 'social' }],
  },
  { name: 'suggestion' },
]

function QuestionnaireFreeformDemo() {
  const toast = useToast()
  return (
    <Questionnaire
      items={SURVEY}
      className="mx-auto max-w-md"
      onSubmit={(event) => {
        event.preventDefault()
        toast({ title: '感谢反馈', status: 'normal' })
        event.currentTarget.reset()
      }}
    >
      <QuestionnaireProgress />
      <QuestionnaireItem name="source" required>
        <QuestionnaireTitle>从哪里知道我们的？</QuestionnaireTitle>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="friend">朋友或同事推荐</QuestionnaireChoice>
          <QuestionnaireChoice value="search">搜索引擎</QuestionnaireChoice>
          <QuestionnaireChoice value="social">社交平台</QuestionnaireChoice>
          <QuestionnaireInput aria-label="其他渠道" placeholder="其他渠道" />
        </QuestionnaireChoices>
        <QuestionnaireError />
      </QuestionnaireItem>
      <QuestionnaireItem name="suggestion">
        <QuestionnaireTitle>还有什么想告诉我们的？</QuestionnaireTitle>
        <QuestionnaireInput
          aria-label="建议"
          placeholder="功能建议、遇到的问题"
          render={<Textarea />}
        />
        <QuestionnaireError />
      </QuestionnaireItem>
      <QuestionnaireActions>
        <QuestionnairePrevious />
        <QuestionnaireSkip />
        <QuestionnaireNext />
        <QuestionnaireSubmit />
      </QuestionnaireActions>
    </Questionnaire>
  )
}

/* ============================================================================
 * 4. 按答案出题
 * ========================================================================== */
function QuestionnaireConditionalDemo() {
  const toast = useToast()
  const [invoice, setInvoice] = React.useState('')
  const needsInvoice = invoice === 'company'

  return (
    <Questionnaire
      items={[
        {
          name: 'invoice',
          required: true,
          choices: [{ value: 'none' }, { value: 'company' }],
        },
        { name: 'company', required: true, disabled: !needsInvoice },
        {
          name: 'delivery',
          required: true,
          choices: [{ value: 'door' }, { value: 'locker' }],
        },
      ]}
      className="mx-auto max-w-md"
      onSubmit={(event) => {
        event.preventDefault()
        toast({ title: '订单已提交', status: 'normal' })
        event.currentTarget.reset()
        setInvoice('')
      }}
    >
      <QuestionnaireProgress />
      <QuestionnaireItem name="invoice" required>
        <QuestionnaireTitle>需要开发票吗？</QuestionnaireTitle>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="none" onChange={() => setInvoice('none')}>
            不需要
          </QuestionnaireChoice>
          <QuestionnaireChoice value="company" onChange={() => setInvoice('company')}>
            开给公司
          </QuestionnaireChoice>
        </QuestionnaireChoices>
        <QuestionnaireError />
      </QuestionnaireItem>
      <QuestionnaireItem name="company" required disabled={!needsInvoice}>
        <QuestionnaireTitle>发票抬头</QuestionnaireTitle>
        <QuestionnaireInput aria-label="发票抬头" placeholder="公司全称" />
        <QuestionnaireError>请填写公司全称</QuestionnaireError>
      </QuestionnaireItem>
      <QuestionnaireItem name="delivery" required>
        <QuestionnaireTitle>怎么收货？</QuestionnaireTitle>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="door">送货上门</QuestionnaireChoice>
          <QuestionnaireChoice value="locker">放快递柜</QuestionnaireChoice>
        </QuestionnaireChoices>
        <QuestionnaireError />
      </QuestionnaireItem>
      <QuestionnaireActions>
        <QuestionnairePrevious />
        <QuestionnaireNext />
        <QuestionnaireSubmit />
      </QuestionnaireActions>
    </Questionnaire>
  )
}

/* ============================================================================
 * 5. 自定义校验
 * ========================================================================== */
const CONTACT = [
  { name: 'email', required: true },
  {
    name: 'time',
    required: true,
    choices: [{ value: 'morning' }, { value: 'afternoon' }],
  },
]

function QuestionnaireValidationDemo() {
  const toast = useToast()
  const [item, setItem] = React.useState('email')
  const [emailError, setEmailError] = React.useState('')

  return (
    <Questionnaire
      items={CONTACT}
      item={item}
      onItemChange={setItem}
      className="mx-auto max-w-md"
      onSubmit={(event) => {
        event.preventDefault()
        const email = String(new FormData(event.currentTarget).get('email'))
        if (!/^\S+@\S+\.\S+$/.test(email)) {
          setEmailError('邮箱格式不对，例如 name@company.com')
          setItem('email')
          return
        }
        toast({ title: '预约成功', description: email, status: 'normal' })
        event.currentTarget.reset()
      }}
    >
      <QuestionnaireItem name="email" required invalid={emailError !== ''}>
        <QuestionnaireTitle>演示资料发到哪个邮箱？</QuestionnaireTitle>
        <QuestionnaireInput
          type="email"
          aria-label="邮箱"
          placeholder="name@company.com"
          onChange={() => setEmailError('')}
        />
        <QuestionnaireError>{emailError || '请填写邮箱'}</QuestionnaireError>
      </QuestionnaireItem>
      <QuestionnaireItem name="time" required>
        <QuestionnaireTitle>什么时候方便演示？</QuestionnaireTitle>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="morning">上午 10:00–12:00</QuestionnaireChoice>
          <QuestionnaireChoice value="afternoon">下午 14:00–17:00</QuestionnaireChoice>
        </QuestionnaireChoices>
        <QuestionnaireError />
      </QuestionnaireItem>
      <QuestionnaireActions>
        <QuestionnairePrevious />
        <QuestionnaireNext />
        <QuestionnaireSubmit>预约</QuestionnaireSubmit>
      </QuestionnaireActions>
    </Questionnaire>
  )
}

/* ============================================================================
 * 6. 继续上次填写 + 提交中
 * ========================================================================== */
const REVIEW = [
  {
    name: 'rating',
    required: true,
    choices: [{ value: 'good' }, { value: 'fair' }, { value: 'poor' }],
  },
  {
    name: 'topics',
    choices: [{ value: 'speed' }, { value: 'attitude' }, { value: 'result' }],
  },
]

function QuestionnaireResumeDemo() {
  const toast = useToast()
  const [saving, setSaving] = React.useState(false)

  return (
    <Questionnaire
      items={REVIEW}
      defaultItem="topics"
      className="mx-auto max-w-md"
      onSubmit={async (event) => {
        event.preventDefault()
        setSaving(true)
        await new Promise((resolve) => setTimeout(resolve, 1500))
        setSaving(false)
        toast({ title: '评价已提交', status: 'normal' })
      }}
    >
      <QuestionnaireProgress />
      <QuestionnaireItem name="rating" required>
        <QuestionnaireTitle>这次客服怎么样？</QuestionnaireTitle>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="good" defaultChecked>
            满意
          </QuestionnaireChoice>
          <QuestionnaireChoice value="fair">一般</QuestionnaireChoice>
          <QuestionnaireChoice value="poor">不满意</QuestionnaireChoice>
        </QuestionnaireChoices>
        <QuestionnaireError />
      </QuestionnaireItem>
      <QuestionnaireItem name="topics" multiple>
        <QuestionnaireTitle>哪些地方做得好？</QuestionnaireTitle>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="speed" defaultChecked>
            回复快
          </QuestionnaireChoice>
          <QuestionnaireChoice value="attitude">态度好</QuestionnaireChoice>
          <QuestionnaireChoice value="result">问题解决了</QuestionnaireChoice>
        </QuestionnaireChoices>
        <QuestionnaireError />
      </QuestionnaireItem>
      <QuestionnaireActions>
        <QuestionnairePrevious />
        <QuestionnaireSkip />
        <QuestionnaireNext />
        <QuestionnaireSubmit loading={saving} />
      </QuestionnaireActions>
    </Questionnaire>
  )
}

/* ============================================================================
 * 7. 页面背景 + 两列 + 自定义进度
 * ========================================================================== */
const TRAVEL = [
  {
    name: 'season',
    title: '想什么时候出发？',
    choices: [
      { value: 'spring', label: '春天' },
      { value: 'summer', label: '夏天' },
      { value: 'autumn', label: '秋天' },
      { value: 'winter', label: '冬天' },
    ],
  },
  {
    name: 'days',
    title: '打算玩几天？',
    choices: [
      { value: '2', label: '周末两天' },
      { value: '5', label: '3–5 天' },
      { value: '10', label: '一周左右' },
      { value: '10+', label: '10 天以上' },
    ],
  },
  {
    name: 'with',
    title: '和谁一起去？',
    choices: [
      { value: 'alone', label: '一个人' },
      { value: 'partner', label: '和伴侣' },
      { value: 'family', label: '带老人孩子' },
      { value: 'friends', label: '和朋友' },
    ],
  },
]

function QuestionnaireSurfaceDemo() {
  const toast = useToast()
  return (
    <Questionnaire
      items={TRAVEL}
      surface="white"
      shortcuts="numbers"
      className="mx-auto max-w-md"
      onSubmit={(event) => {
        event.preventDefault()
        toast({ title: '行程正在生成', status: 'info' })
        event.currentTarget.reset()
      }}
    >
      <QuestionnaireProgress>
        {({ current, total }) => (
          <span className="flex gap-1.5">
            {Array.from({ length: total }, (_, index) => (
              <span
                key={index}
                className={`h-2 rounded-full transition-[width,background-color] duration-200 ${index + 1 === current ? 'w-6 bg-glaze-accent-500' : 'w-2 bg-glaze-n300'}`}
              />
            ))}
          </span>
        )}
      </QuestionnaireProgress>
      {TRAVEL.map((question) => (
        <QuestionnaireItem key={question.name} name={question.name}>
          <QuestionnaireTitle>{question.title}</QuestionnaireTitle>
          <QuestionnaireChoices className="sm:grid-cols-2">
            {question.choices.map((choice) => (
              <QuestionnaireChoice key={choice.value} value={choice.value}>
                {choice.label}
              </QuestionnaireChoice>
            ))}
          </QuestionnaireChoices>
          <QuestionnaireError />
        </QuestionnaireItem>
      ))}
      <QuestionnaireActions>
        <QuestionnairePrevious variant="ghost" />
        <QuestionnaireSkip />
        <QuestionnaireNext />
        <QuestionnaireSubmit>生成行程</QuestionnaireSubmit>
      </QuestionnaireActions>
    </Questionnaire>
  )
}

const demo: ComponentDemoGroup = {
  hero: {
    minHeight: 420,
    align: 'start',
    render: () => <QuestionnaireHeroDemo />,
    code: `import {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoices,
  QuestionnaireDescription,
  QuestionnaireError,
  QuestionnaireItem,
  QuestionnaireNext,
  QuestionnairePrevious,
  QuestionnaireProgress,
  QuestionnaireSkip,
  QuestionnaireSubmit,
  QuestionnaireTitle,
} from '@/components/ui/questionnaire'

const questions = [
  {
    name: 'role',
    title: '你主要做什么工作？',
    required: true,
    choices: [
      { value: 'product', label: '产品与设计' },
      { value: 'engineering', label: '研发与测试' },
      { value: 'marketing', label: '市场与运营' },
    ],
  },
  {
    name: 'goals',
    title: '想先用来做什么？',
    description: '可以选多个',
    multiple: true,
    choices: [
      { value: 'planning', label: '排期和进度' },
      { value: 'review', label: '需求评审' },
      { value: 'bugs', label: '缺陷跟踪' },
    ],
  },
]

export function Example() {
  return (
    <Questionnaire
      items={questions}
      onSubmit={(event) => {
        event.preventDefault()
        const data = new FormData(event.currentTarget)
        console.log(data.get('role'), data.getAll('goals'))
      }}
    >
      <QuestionnaireProgress />
      {questions.map((question) => (
        <QuestionnaireItem
          key={question.name}
          name={question.name}
          required={question.required}
          multiple={question.multiple}
        >
          <QuestionnaireTitle>{question.title}</QuestionnaireTitle>
          {question.description && (
            <QuestionnaireDescription>{question.description}</QuestionnaireDescription>
          )}
          <QuestionnaireChoices>
            {question.choices.map((choice) => (
              <QuestionnaireChoice key={choice.value} value={choice.value}>
                {choice.label}
              </QuestionnaireChoice>
            ))}
          </QuestionnaireChoices>
          <QuestionnaireError />
        </QuestionnaireItem>
      ))}
      <QuestionnaireActions>
        <QuestionnairePrevious />
        <QuestionnaireSkip />
        <QuestionnaireNext />
        <QuestionnaireSubmit />
      </QuestionnaireActions>
    </Questionnaire>
  )
}`,
  },
  examples: [
    {
      id: 'shortcuts',
      title: '快捷键',
      description: 'shortcuts 设为 letters 或 numbers，焦点在问卷内时按键选择。',
      minHeight: 320,
      align: 'start',
      render: () => <QuestionnaireShortcutsDemo />,
      code: `import {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoiceDescription,
  QuestionnaireChoices,
  QuestionnaireError,
  QuestionnaireItem,
  QuestionnaireNext,
  QuestionnairePrevious,
  QuestionnaireSubmit,
  QuestionnaireTitle,
} from '@/components/ui/questionnaire'

const items = [
  { name: 'environment', required: true, choices: [{ value: 'preview' }, { value: 'production' }] },
  { name: 'strategy', required: true, choices: [{ value: 'canary' }, { value: 'full' }] },
]

export function Example() {
  return (
    <Questionnaire items={items} shortcuts="letters">
      <QuestionnaireItem name="environment" required>
        <QuestionnaireTitle>发布到哪个环境？</QuestionnaireTitle>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="preview">
            预览环境
            <QuestionnaireChoiceDescription>只有团队成员能访问</QuestionnaireChoiceDescription>
          </QuestionnaireChoice>
          <QuestionnaireChoice value="production">
            生产环境
            <QuestionnaireChoiceDescription>所有用户都会看到</QuestionnaireChoiceDescription>
          </QuestionnaireChoice>
        </QuestionnaireChoices>
        <QuestionnaireError />
      </QuestionnaireItem>
      <QuestionnaireItem name="strategy" required>
        <QuestionnaireTitle>怎么放量？</QuestionnaireTitle>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="canary">先放 5%，观察 30 分钟</QuestionnaireChoice>
          <QuestionnaireChoice value="full">一次全部更新</QuestionnaireChoice>
        </QuestionnaireChoices>
        <QuestionnaireError />
      </QuestionnaireItem>
      <QuestionnaireActions>
        <QuestionnairePrevious />
        <QuestionnaireNext />
        <QuestionnaireSubmit>发布</QuestionnaireSubmit>
      </QuestionnaireActions>
    </Questionnaire>
  )
}`,
    },
    {
      id: 'freeform',
      title: '自由填写',
      description: '长文本传 render={<Textarea />}，回车换行，⌘Enter 或 Ctrl+Enter 继续。',
      minHeight: 380,
      align: 'start',
      render: () => <QuestionnaireFreeformDemo />,
      code: `import {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoices,
  QuestionnaireError,
  QuestionnaireInput,
  QuestionnaireItem,
  QuestionnaireNext,
  QuestionnairePrevious,
  QuestionnaireProgress,
  QuestionnaireSkip,
  QuestionnaireSubmit,
  QuestionnaireTitle,
} from '@/components/ui/questionnaire'
import { Textarea } from '@/components/ui/textarea'

const items = [
  { name: 'source', required: true, choices: [{ value: 'friend' }, { value: 'search' }] },
  { name: 'suggestion' },
]

export function Example() {
  return (
    <Questionnaire items={items}>
      <QuestionnaireProgress />
      <QuestionnaireItem name="source" required>
        <QuestionnaireTitle>从哪里知道我们的？</QuestionnaireTitle>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="friend">朋友或同事推荐</QuestionnaireChoice>
          <QuestionnaireChoice value="search">搜索引擎</QuestionnaireChoice>
          <QuestionnaireInput aria-label="其他渠道" placeholder="其他渠道" />
        </QuestionnaireChoices>
        <QuestionnaireError />
      </QuestionnaireItem>
      <QuestionnaireItem name="suggestion">
        <QuestionnaireTitle>还有什么想告诉我们的？</QuestionnaireTitle>
        <QuestionnaireInput
          aria-label="建议"
          placeholder="功能建议、遇到的问题"
          render={<Textarea />}
        />
        <QuestionnaireError />
      </QuestionnaireItem>
      <QuestionnaireActions>
        <QuestionnairePrevious />
        <QuestionnaireSkip />
        <QuestionnaireNext />
        <QuestionnaireSubmit />
      </QuestionnaireActions>
    </Questionnaire>
  )
}`,
    },
    {
      id: 'conditional',
      title: '按答案出题',
      description: 'disabled 的题目不出现，也不计入总数。',
      minHeight: 280,
      align: 'start',
      render: () => <QuestionnaireConditionalDemo />,
      code: `import * as React from 'react'
import {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoices,
  QuestionnaireError,
  QuestionnaireInput,
  QuestionnaireItem,
  QuestionnaireNext,
  QuestionnairePrevious,
  QuestionnaireProgress,
  QuestionnaireSubmit,
  QuestionnaireTitle,
} from '@/components/ui/questionnaire'

export function Example() {
  const [invoice, setInvoice] = React.useState('')
  const needsInvoice = invoice === 'company'

  return (
    <Questionnaire
      items={[
        { name: 'invoice', required: true, choices: [{ value: 'none' }, { value: 'company' }] },
        { name: 'company', required: true, disabled: !needsInvoice },
        { name: 'delivery', required: true, choices: [{ value: 'door' }, { value: 'locker' }] },
      ]}
    >
      <QuestionnaireProgress />
      <QuestionnaireItem name="invoice" required>
        <QuestionnaireTitle>需要开发票吗？</QuestionnaireTitle>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="none" onChange={() => setInvoice('none')}>
            不需要
          </QuestionnaireChoice>
          <QuestionnaireChoice value="company" onChange={() => setInvoice('company')}>
            开给公司
          </QuestionnaireChoice>
        </QuestionnaireChoices>
        <QuestionnaireError />
      </QuestionnaireItem>
      <QuestionnaireItem name="company" required disabled={!needsInvoice}>
        <QuestionnaireTitle>发票抬头</QuestionnaireTitle>
        <QuestionnaireInput aria-label="发票抬头" placeholder="公司全称" />
        <QuestionnaireError>请填写公司全称</QuestionnaireError>
      </QuestionnaireItem>
      <QuestionnaireItem name="delivery" required>
        <QuestionnaireTitle>怎么收货？</QuestionnaireTitle>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="door">送货上门</QuestionnaireChoice>
          <QuestionnaireChoice value="locker">放快递柜</QuestionnaireChoice>
        </QuestionnaireChoices>
        <QuestionnaireError />
      </QuestionnaireItem>
      <QuestionnaireActions>
        <QuestionnairePrevious />
        <QuestionnaireNext />
        <QuestionnaireSubmit />
      </QuestionnaireActions>
    </Questionnaire>
  )
}`,
    },
    {
      id: 'validation',
      title: '自定义校验',
      description: '提交时用 item 跳回出错的题目，用 invalid 显示错误。',
      minHeight: 240,
      align: 'start',
      render: () => <QuestionnaireValidationDemo />,
      code: `import * as React from 'react'
import {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoices,
  QuestionnaireError,
  QuestionnaireInput,
  QuestionnaireItem,
  QuestionnaireNext,
  QuestionnairePrevious,
  QuestionnaireSubmit,
  QuestionnaireTitle,
} from '@/components/ui/questionnaire'

const items = [
  { name: 'email', required: true },
  { name: 'time', required: true, choices: [{ value: 'morning' }, { value: 'afternoon' }] },
]

export function Example() {
  const [item, setItem] = React.useState('email')
  const [emailError, setEmailError] = React.useState('')

  return (
    <Questionnaire
      items={items}
      item={item}
      onItemChange={setItem}
      onSubmit={(event) => {
        event.preventDefault()
        const email = String(new FormData(event.currentTarget).get('email'))
        if (!/^\\S+@\\S+\\.\\S+$/.test(email)) {
          setEmailError('邮箱格式不对，例如 name@company.com')
          setItem('email')
        }
      }}
    >
      <QuestionnaireItem name="email" required invalid={emailError !== ''}>
        <QuestionnaireTitle>演示资料发到哪个邮箱？</QuestionnaireTitle>
        <QuestionnaireInput
          type="email"
          aria-label="邮箱"
          placeholder="name@company.com"
          onChange={() => setEmailError('')}
        />
        <QuestionnaireError>{emailError || '请填写邮箱'}</QuestionnaireError>
      </QuestionnaireItem>
      <QuestionnaireItem name="time" required>
        <QuestionnaireTitle>什么时候方便演示？</QuestionnaireTitle>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="morning">上午 10:00–12:00</QuestionnaireChoice>
          <QuestionnaireChoice value="afternoon">下午 14:00–17:00</QuestionnaireChoice>
        </QuestionnaireChoices>
        <QuestionnaireError />
      </QuestionnaireItem>
      <QuestionnaireActions>
        <QuestionnairePrevious />
        <QuestionnaireNext />
        <QuestionnaireSubmit>预约</QuestionnaireSubmit>
      </QuestionnaireActions>
    </Questionnaire>
  )
}`,
    },
    {
      id: 'resume',
      title: '继续上次填写与提交中',
      description: 'defaultItem 和 defaultChecked 恢复位置和答案；loading 期间按回车也不会重复提交。',
      minHeight: 340,
      align: 'start',
      render: () => <QuestionnaireResumeDemo />,
      code: `import * as React from 'react'
import {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoices,
  QuestionnaireError,
  QuestionnaireItem,
  QuestionnaireNext,
  QuestionnairePrevious,
  QuestionnaireProgress,
  QuestionnaireSkip,
  QuestionnaireSubmit,
  QuestionnaireTitle,
} from '@/components/ui/questionnaire'

const items = [
  { name: 'rating', required: true, choices: [{ value: 'good' }, { value: 'poor' }] },
  { name: 'topics', choices: [{ value: 'speed' }, { value: 'attitude' }] },
]

export function Example() {
  const [saving, setSaving] = React.useState(false)

  return (
    <Questionnaire
      items={items}
      defaultItem="topics"
      onSubmit={async (event) => {
        event.preventDefault()
        const body = new FormData(event.currentTarget)
        setSaving(true)
        await fetch('/api/reviews', { method: 'POST', body })
        setSaving(false)
      }}
    >
      <QuestionnaireProgress />
      <QuestionnaireItem name="rating" required>
        <QuestionnaireTitle>这次客服怎么样？</QuestionnaireTitle>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="good" defaultChecked>
            满意
          </QuestionnaireChoice>
          <QuestionnaireChoice value="poor">不满意</QuestionnaireChoice>
        </QuestionnaireChoices>
        <QuestionnaireError />
      </QuestionnaireItem>
      <QuestionnaireItem name="topics" multiple>
        <QuestionnaireTitle>哪些地方做得好？</QuestionnaireTitle>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="speed" defaultChecked>
            回复快
          </QuestionnaireChoice>
          <QuestionnaireChoice value="attitude">态度好</QuestionnaireChoice>
        </QuestionnaireChoices>
        <QuestionnaireError />
      </QuestionnaireItem>
      <QuestionnaireActions>
        <QuestionnairePrevious />
        <QuestionnaireSkip />
        <QuestionnaireNext />
        <QuestionnaireSubmit loading={saving} />
      </QuestionnaireActions>
    </Questionnaire>
  )
}`,
    },
    {
      id: 'surface',
      title: '页面背景与自定义进度',
      description: '直接放在页面背景上时用 surface="white"；QuestionnaireProgress 的 children 可以传函数。',
      minHeight: 280,
      align: 'start',
      surface: 'canvas',
      render: () => <QuestionnaireSurfaceDemo />,
      code: `import {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoices,
  QuestionnaireError,
  QuestionnaireItem,
  QuestionnaireNext,
  QuestionnairePrevious,
  QuestionnaireProgress,
  QuestionnaireSkip,
  QuestionnaireSubmit,
  QuestionnaireTitle,
} from '@/components/ui/questionnaire'

const questions = [
  {
    name: 'season',
    title: '想什么时候出发？',
    choices: [
      { value: 'spring', label: '春天' },
      { value: 'summer', label: '夏天' },
      { value: 'autumn', label: '秋天' },
      { value: 'winter', label: '冬天' },
    ],
  },
  {
    name: 'with',
    title: '和谁一起去？',
    choices: [
      { value: 'alone', label: '一个人' },
      { value: 'family', label: '带老人孩子' },
    ],
  },
]

export function Example() {
  return (
    <Questionnaire items={questions} surface="white" shortcuts="numbers">
      <QuestionnaireProgress>
        {({ current, total }) => (
          <span className="flex gap-1.5">
            {Array.from({ length: total }, (_, index) => (
              <span
                key={index}
                className={
                  index + 1 === current
                    ? 'h-2 w-6 rounded-full bg-glaze-accent-500'
                    : 'h-2 w-2 rounded-full bg-glaze-n300'
                }
              />
            ))}
          </span>
        )}
      </QuestionnaireProgress>
      {questions.map((question) => (
        <QuestionnaireItem key={question.name} name={question.name}>
          <QuestionnaireTitle>{question.title}</QuestionnaireTitle>
          <QuestionnaireChoices className="sm:grid-cols-2">
            {question.choices.map((choice) => (
              <QuestionnaireChoice key={choice.value} value={choice.value}>
                {choice.label}
              </QuestionnaireChoice>
            ))}
          </QuestionnaireChoices>
          <QuestionnaireError />
        </QuestionnaireItem>
      ))}
      <QuestionnaireActions>
        <QuestionnairePrevious variant="ghost" />
        <QuestionnaireSkip />
        <QuestionnaireNext />
        <QuestionnaireSubmit>生成行程</QuestionnaireSubmit>
      </QuestionnaireActions>
    </Questionnaire>
  )
}`,
    },
  ],
}

export default demo
