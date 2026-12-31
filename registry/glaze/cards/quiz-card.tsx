import * as React from 'react'
import { CheckCircleIcon, XCircleIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { Button } from '@/components/ui/button'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { alpha, glass, HUE_PALETTES, TILE_THEMES } from '@/lib/tokens'

export interface QuizCardProps extends CardTileProps<'t' | 'l'> {
  /** Questions in order */
  questions: QuizQuestion[]
  /** Called with the number of right answers after the last question */
  onFinish?: (score: number) => void
}

export interface QuizQuestion {
  question: string
  options: string[]
  /** Index of the right option */
  answer: number
}

export function QuizCard({ questions, onFinish, size = 't', tone = 'white', className, ...props }: QuizCardProps) {
  const theme = TILE_THEMES[tone]
  const [index, setIndex] = React.useState(0)
  const [picked, setPicked] = React.useState<number | null>(null)
  const [score, setScore] = React.useState(0)
  const [finished, setFinished] = React.useState(false)
  const { question, options, answer } = questions[index]!
  const last = index === questions.length - 1
  const idle = theme.dark ? alpha(theme.ink, 10) : theme.id === 'white' ? 'var(--glaze-n25)' : glass(0.6)

  const pick = (i: number) => {
    setPicked(i)
    if (i === answer) setScore((s) => s + 1)
  }

  const next = () => {
    setPicked(null)
    if (last) {
      setFinished(true)
      onFinish?.(score)
    } else {
      setIndex((i) => i + 1)
    }
  }

  const restart = () => {
    setIndex(0)
    setScore(0)
    setFinished(false)
  }

  return (
    <Tile size={size} tone={tone} data-slot="quiz-card" className={cn('gap-4', className)} {...props}>
      <div className="flex gap-1" role="img" aria-label={`第 ${index + 1} / ${questions.length} 题`}>
        {questions.map((_, i) => (
          <span
            key={i}
            className={cn('h-1.5 flex-1 rounded-full', i < index || finished ? 'bg-(--tile-accent)' : 'bg-(--tile-track)')}
          />
        ))}
      </div>

      {finished ? (
        <div className="flex flex-1 flex-col items-center justify-center gap-1 text-center">
          <span className="text-5xl font-bold tracking-tight">
            {score}/{questions.length}
          </span>
          <span className="text-sm text-(--tile-soft)">答对</span>
        </div>
      ) : (
        <>
          <span className="text-base font-semibold">{question}</span>
          <div className="flex flex-1 flex-col gap-2">
            {options.map((option, i) => {
              const right = picked !== null && i === answer
              const wrong = picked === i && i !== answer
              const palette = right ? HUE_PALETTES.mint : wrong ? HUE_PALETTES.coral : undefined
              return (
                <button
                  key={option}
                  type="button"
                  disabled={picked !== null}
                  onClick={() => pick(i)}
                  className="flex min-h-11 cursor-pointer items-center gap-3 rounded-inner px-4 py-2 text-start text-sm font-medium outline-none hover:brightness-[0.97] focus-visible:ring-2 focus-visible:ring-glaze-accent-500 disabled:cursor-default disabled:hover:brightness-100"
                  style={{ backgroundColor: palette?.[100] ?? idle, color: palette?.[900] }}
                >
                  <span className="flex-1">{option}</span>
                  {right && <CheckCircleIcon size={18} weight="fill" aria-label="正确答案" />}
                  {wrong && <XCircleIcon size={18} weight="fill" aria-label="答错了" />}
                </button>
              )
            })}
          </div>
        </>
      )}

      <Button
        size="md"
        variant={theme.dark ? 'dark-surface' : 'primary'}
        disabled={!finished && picked === null}
        onClick={finished ? restart : next}
      >
        {finished ? '再来一次' : last ? '看成绩' : '下一题'}
      </Button>
    </Tile>
  )
}
