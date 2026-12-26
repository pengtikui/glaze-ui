import * as React from 'react'
import { ArrowRightIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import SmileIcon from 'kubai-icons-react/icons/smile'
import { Button } from '@/components/ui/button'
import { FeatureIcon } from '@/components/ui/feature-icon'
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
  QuestionnaireSkip,
  QuestionnaireSubmit,
  QuestionnaireTitle,
} from '@/components/ui/questionnaire'
import { Textarea } from '@/components/ui/textarea'
import { Tile, type TileProps } from '@/components/ui/tile'
import { SCENES } from '@/lib/scenes'
import type { Hue } from '@/lib/tokens'

export interface SiteSurveyBlockProps
  extends Omit<TileProps, 'title' | 'onSubmit' | 'size' | 'tone' | 'render'> {
  /** Who is asking, shown at the top */
  brand?: string
  /** Questions asked one screen at a time */
  questions?: SiteSurveyQuestion[]
  /** Heading of the last screen */
  thanksTitle?: string
  /** Sentence under the heading of the last screen */
  thanksText?: string
  /** Called with the answers by question name; skipped questions are empty */
  onComplete?: (answers: Record<string, string[]>) => void
}

export interface SiteSurveyQuestion {
  /** Form field name, also the key of its answers in onComplete */
  name: string
  /** The question itself */
  title: string
  /** Background color while this question is shown */
  tone: Hue
  /** `text` list of answers, `picture` image grid, `scale` 0 to 10, `open` free text */
  type: 'text' | 'picture' | 'scale' | 'open'
  /** Needs an answer and cannot be skipped */
  required?: boolean
  /** Lets several choices be picked */
  multiple?: boolean
  /** Answers of a `text` or `picture` question; `picture` is the image URL */
  choices?: { value: string; label: string; picture?: string }[]
  /** Words at both ends of a scale */
  scaleLabels?: [string, string]
  /** Hint inside the text box of an `open` question */
  placeholder?: string
}

const DEFAULT_QUESTIONS: SiteSurveyQuestion[] = [
  {
    name: 'company',
    title: '这次和谁一起住的？',
    tone: 'peach',
    type: 'text',
    required: true,
    choices: [
      { value: 'alone', label: '自己' },
      { value: 'partner', label: '伴侣' },
      { value: 'family', label: '家人和孩子' },
      { value: 'friends', label: '朋友' },
    ],
  },
  {
    name: 'moments',
    title: '哪些画面你会记得？',
    tone: 'sky',
    type: 'picture',
    multiple: true,
    choices: [
      { value: 'view', label: '窗外的湖', picture: SCENES.lake },
      { value: 'breakfast', label: '早餐', picture: SCENES.breakfast },
      { value: 'room', label: '房间', picture: SCENES.room },
      { value: 'stars', label: '晚上的星星', picture: SCENES.moganshan },
      { value: 'walk', label: '松林散步', picture: SCENES.forest },
      { value: 'coffee', label: '那杯咖啡', picture: SCENES.coffee },
    ],
  },
  {
    name: 'recommend',
    title: '会推荐给朋友吗？',
    tone: 'lemon',
    type: 'scale',
    required: true,
    scaleLabels: ['不会', '一定会'],
  },
  {
    name: 'wish',
    title: '只能改一件事，你希望是什么？',
    tone: 'lilac',
    type: 'open',
    placeholder: '比如：枕头太高了',
  },
]

const SCALE = Array.from({ length: 11 }, (_, index) => String(index))

// The shortcut key gets in the way when a whole tile is the answer
const PLAIN_CHOICE = '[&_[data-slot=questionnaire-choice-shortcut]]:hidden'

export function SiteSurveyBlock({
  brand = '湖边小住',
  questions = DEFAULT_QUESTIONS,
  thanksTitle = '收到了，谢谢',
  thanksText = '下次入住送一份早餐，已放进你的账户。',
  onComplete,
  className,
  ...props
}: SiteSurveyBlockProps) {
  const [current, setCurrent] = React.useState(questions[0]?.name ?? '')
  const [finished, setFinished] = React.useState(false)
  const tone = finished ? 'mint' : (questions.find((question) => question.name === current)?.tone ?? 'accent')

  const submit = (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    onComplete?.(
      Object.fromEntries(questions.map(({ name }) => [name, data.getAll(name).map(String).filter(Boolean)])),
    )
    setFinished(true)
  }

  const restart = () => {
    setCurrent(questions[0]?.name ?? '')
    setFinished(false)
  }

  return (
    <Tile
      render={<section />}
      tone={tone}
      size="f"
      data-slot="site-survey-block"
      className={cn(
        `glaze-accent-${tone}`,
        'min-h-170 justify-start p-6 transition-colors duration-500 motion-reduce:transition-none sm:p-10',
        className,
      )}
      {...props}
    >
      <span className="font-glaze-display text-lg font-semibold">{brand}</span>
      {finished ? (
        <div role="status" className="flex flex-1 flex-col items-center justify-center gap-6 text-center">
          <FeatureIcon hue="mint" surface="none" className="size-32">
            <SmileIcon />
          </FeatureIcon>
          <h2 className="m-0 font-glaze-display text-4xl font-semibold tracking-tight sm:text-6xl">{thanksTitle}</h2>
          <p className="m-0 text-lg text-(--tile-soft)">{thanksText}</p>
          <Button size="lg" onClick={restart}>
            再填一次
          </Button>
        </div>
      ) : (
        <Questionnaire
          surface="white"
          items={questions.map(({ name, required }) => ({ name, required }))}
          item={current}
          onItemChange={setCurrent}
          onSubmit={submit}
          className="flex-1 justify-between gap-8"
        >
          <QuestionnaireProgress>
            {({ current: position, total }) => (
              <span className="flex w-full gap-1.5 pt-4">
                {Array.from({ length: total }, (_, index) => (
                  <span
                    key={index}
                    className={cn('h-1.5 flex-1 rounded-full transition-colors', index < position ? 'bg-(--tile-ink)' : 'bg-(--tile-track)')}
                  />
                ))}
              </span>
            )}
          </QuestionnaireProgress>

          <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center py-4">
            {questions.map((question) => (
              <QuestionnaireItem key={question.name} name={question.name} required={question.required} multiple={question.multiple} className="gap-8">
                <QuestionnaireTitle className="font-glaze-display text-4xl tracking-tight text-balance text-(--tile-ink) sm:text-5xl">
                  {question.title}
                </QuestionnaireTitle>
                {question.type === 'open' ? (
                  <QuestionnaireInput
                    aria-label={question.title}
                    placeholder={question.placeholder}
                    render={<Textarea surface="white" className="min-h-40 p-5 text-lg" />}
                  />
                ) : question.type === 'scale' ? (
                  <div className="flex flex-col gap-3">
                    <QuestionnaireChoices className="grid-cols-6 gap-1.5 sm:grid-cols-11">
                      {SCALE.map((score) => (
                        <QuestionnaireChoice
                          key={score}
                          value={score}
                          className={cn(
                            PLAIN_CHOICE,
                            'h-14 items-center justify-center rounded-control p-0 text-center text-xl data-checked:bg-glaze-inverse data-checked:text-glaze-on-inverse sm:h-20',
                            '[&_[data-slot=questionnaire-choice-indicator]]:hidden',
                          )}
                        >
                          {score}
                        </QuestionnaireChoice>
                      ))}
                    </QuestionnaireChoices>
                    {question.scaleLabels && (
                      <span className="flex justify-between text-sm text-(--tile-soft)">
                        <span>{question.scaleLabels[0]}</span>
                        <span>{question.scaleLabels[1]}</span>
                      </span>
                    )}
                  </div>
                ) : question.type === 'picture' ? (
                  <QuestionnaireChoices className="grid-cols-2 gap-3 sm:grid-cols-3">
                    {question.choices?.map((choice) => (
                      <QuestionnaireChoice
                        key={choice.value}
                        value={choice.value}
                        className={cn(
                          PLAIN_CHOICE,
                          'p-1.5 pb-3 data-checked:bg-glaze-n0 data-checked:ring-3 data-checked:ring-(--tile-ink)',
                          '[&_[data-slot=questionnaire-choice-indicator]]:absolute [&_[data-slot=questionnaire-choice-indicator]]:top-3.5 [&_[data-slot=questionnaire-choice-indicator]]:left-3.5',
                        )}
                      >
                        <img src={choice.picture} alt="" draggable={false} className="mb-1.5 aspect-4/3 w-full rounded-icon object-cover" />
                        <span className="px-2">{choice.label}</span>
                      </QuestionnaireChoice>
                    ))}
                  </QuestionnaireChoices>
                ) : (
                  <QuestionnaireChoices className="gap-2.5 sm:grid-cols-2">
                    {question.choices?.map((choice) => (
                      <QuestionnaireChoice key={choice.value} value={choice.value} className="items-center px-5 py-5 text-lg data-checked:ring-3 data-checked:ring-(--tile-ink)">
                        {choice.label}
                      </QuestionnaireChoice>
                    ))}
                  </QuestionnaireChoices>
                )}
                <QuestionnaireError className="text-sm" />
              </QuestionnaireItem>
            ))}
          </div>

          <QuestionnaireActions>
            <QuestionnairePrevious variant="ghost" size="lg" className="text-(--tile-ink)" />
            <QuestionnaireSkip size="lg" className="text-(--tile-ink)" />
            <QuestionnaireNext size="lg">
              下一题
              <ArrowRightIcon className="rtl:-scale-x-100" size={18} weight="bold" />
            </QuestionnaireNext>
            <QuestionnaireSubmit size="lg" />
          </QuestionnaireActions>
        </Questionnaire>
      )}
    </Tile>
  )
}
