import * as React from 'react'
import { ArrowRightIcon, CheckIcon, FireIcon, HeartIcon, LockSimpleIcon, StarIcon, XIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { useReducedMotion } from 'motion/react'
import BedIcon from 'kubai-icons-react/icons/bed'
import CactusIcon from 'kubai-icons-react/icons/cactus'
import CoffeeIcon from 'kubai-icons-react/icons/coffee'
import CroissantIcon from 'kubai-icons-react/icons/croissant'
import GiftIcon from 'kubai-icons-react/icons/gift'
import MapPinIcon from 'kubai-icons-react/icons/map-pin'
import MountainIcon from 'kubai-icons-react/icons/mountain'
import SailboatIcon from 'kubai-icons-react/icons/sailboat'
import TrainIcon from 'kubai-icons-react/icons/train'
import TreeIcon from 'kubai-icons-react/icons/tree'
import TrophyIcon from 'kubai-icons-react/icons/trophy'
import { Button } from '@/components/ui/button'
import { Confetti } from '@/components/ui/confetti'
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog'
import { FeatureIcon } from '@/components/ui/feature-icon'
import { Progress } from '@/components/ui/progress'
import { HUE_PALETTES, type PastelHue } from '@/lib/tokens'

interface Phrase {
  text: string
  meaning: string
}

interface Unit {
  title: string
  hue: PastelHue
  icon: React.ReactNode
  scenery: { icon: React.ReactNode; className: string }[]
  phrases: Phrase[]
}

type Question =
  | { kind: 'choice'; prompt: string; options: string[]; answer: string }
  | { kind: 'order'; prompt: string; words: string[]; answer: string }

const UNITS: Unit[] = [
  {
    title: '点咖啡',
    hue: 'mint',
    icon: <CoffeeIcon />,
    scenery: [
      { icon: <TreeIcon />, className: 'top-24 left-[4%] size-32 lg:left-[14%] lg:size-52' },
      { icon: <CroissantIcon />, className: 'right-[4%] bottom-28 size-28 lg:right-[16%] lg:size-44' },
    ],
    phrases: [
      { text: 'Un café con leche', meaning: '一杯牛奶咖啡' },
      { text: 'Quiero un té', meaning: '我想要一杯茶' },
      { text: 'La cuenta, por favor', meaning: '请结账' },
      { text: '¿Cuánto cuesta esto?', meaning: '这个多少钱？' },
      { text: 'Sin azúcar, gracias', meaning: '不加糖，谢谢' },
    ],
  },
  {
    title: '问路',
    hue: 'peach',
    icon: <MapPinIcon />,
    scenery: [
      { icon: <CactusIcon />, className: 'top-16 right-[4%] size-32 lg:right-[14%] lg:size-52' },
      { icon: <TrainIcon />, className: 'bottom-24 left-[4%] size-28 lg:left-[14%] lg:size-48' },
    ],
    phrases: [
      { text: '¿Dónde está el metro?', meaning: '地铁在哪里？' },
      { text: 'Todo recto', meaning: '一直往前走' },
      { text: 'A la derecha', meaning: '在右边' },
      { text: 'Está muy cerca', meaning: '离得很近' },
      { text: 'Un billete, por favor', meaning: '请给我一张票' },
    ],
  },
  {
    title: '住旅馆',
    hue: 'sky',
    icon: <BedIcon />,
    scenery: [
      { icon: <MountainIcon />, className: 'top-24 left-[4%] size-32 lg:left-[12%] lg:size-56' },
      { icon: <SailboatIcon />, className: 'right-[4%] bottom-24 size-28 lg:right-[15%] lg:size-48' },
    ],
    phrases: [
      { text: 'Tengo una reserva', meaning: '我有预订' },
      { text: 'Una noche más', meaning: '再住一晚' },
      { text: 'La llave, por favor', meaning: '请给我钥匙' },
      { text: '¿A qué hora es el desayuno?', meaning: '早餐几点开始？' },
      { text: 'No hay agua caliente', meaning: '没有热水' },
    ],
  },
]

const LESSONS_PER_UNIT = 5
const TOTAL = UNITS.length * LESSONS_PER_UNIT
const MAX_HEARTS = 5
const ROW = 132
/** Horizontal position of each lesson in the 320px wide path */
const TRACK = [160, 236, 252, 150, 72]

/** Moves the items around in a fixed way, so a lesson looks the same every time */
const shuffle = <T,>(items: T[], seed: number) =>
  items
    .map((item, index) => ({ item, rank: Math.sin((index + 1) * 91.7 + seed * 13.3) }))
    .sort((a, b) => a.rank - b.rank)
    .map(({ item }) => item)

/** Two choices and one sentence to put together, built from the unit's phrases */
function buildLesson(lesson: number): Question[] {
  const { phrases } = UNITS[Math.floor(lesson / LESSONS_PER_UNIT)]!
  const pick = (offset: number) => phrases[(lesson + offset) % phrases.length]!
  const others = (phrase: Phrase, key: keyof Phrase) =>
    shuffle([phrase, ...shuffle(phrases.filter((item) => item !== phrase), lesson).slice(0, 2)], lesson + 5).map((item) => item[key])
  const first = pick(0)
  const second = pick(1)
  const third = pick(2)
  return [
    { kind: 'choice', prompt: first.text, options: others(first, 'meaning'), answer: first.meaning },
    { kind: 'order', prompt: second.meaning, words: shuffle(second.text.split(' '), lesson + 2), answer: second.text },
    { kind: 'choice', prompt: third.meaning, options: others(third, 'text'), answer: third.text },
  ]
}

interface LessonPlayerProps {
  lesson: number
  hue: PastelHue
  hearts: number
  onMiss: () => void
  onRefill: () => void
  onFinish: () => void
}

function LessonPlayer({ lesson, hue, hearts, onMiss, onRefill, onFinish }: LessonPlayerProps) {
  const [queue, setQueue] = React.useState(() => buildLesson(lesson))
  const [position, setPosition] = React.useState(0)
  const [picked, setPicked] = React.useState<number[]>([])
  const [result, setResult] = React.useState<'right' | 'wrong' | null>(null)
  const question = queue[position]

  if (!question) {
    return (
      <div className="relative flex min-h-110 flex-col items-center justify-center gap-6 overflow-hidden rounded-tile bg-glaze-lemon-100 p-8 text-center text-glaze-lemon-900">
        <Confetti autoFire />
        <FeatureIcon hue="lemon" surface="none" className="size-40">
          <TrophyIcon />
        </FeatureIcon>
        <DialogTitle className="text-4xl tracking-tight text-current">完成</DialogTitle>
        <span className="text-xl font-semibold">+15 经验</span>
        <Button size="lg" className="h-14 px-12" onClick={onFinish}>
          继续
        </Button>
      </div>
    )
  }

  if (hearts === 0) {
    return (
      <div className="flex min-h-110 flex-col items-center justify-center gap-6 rounded-tile bg-glaze-rose-100 p-8 text-center text-glaze-rose-900">
        <HeartIcon weight="fill" className="size-28 text-glaze-rose-500" aria-hidden />
        <DialogTitle className="text-3xl tracking-tight text-current">红心用完了</DialogTitle>
        <Button size="lg" className="h-14 px-12" onClick={onRefill}>
          补满
        </Button>
      </div>
    )
  }

  const choices = question.kind === 'choice' ? question.options : question.words
  const response = picked.map((index) => choices[index]).join(' ')

  const check = () => {
    if (response === question.answer) {
      setResult('right')
      return
    }
    setResult('wrong')
    // A missed question comes back at the end of the lesson
    setQueue([...queue, question])
    onMiss()
  }

  const next = () => {
    setPicked([])
    setResult(null)
    setPosition(position + 1)
  }

  return (
    <div className="flex min-h-110 flex-col">
      <div className="flex items-center gap-4 p-6 pe-16">
        <Progress value={(position / queue.length) * 100} size="lg" hue={hue} aria-label="本课进度" className="flex-1" />
        <span className="flex items-center gap-1 text-lg font-semibold text-glaze-rose-700" aria-label={`剩 ${hearts} 颗红心`}>
          <HeartIcon size={22} weight="fill" aria-hidden />
          {hearts}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-6 px-6 pb-6">
        <DialogTitle className="text-3xl tracking-tight">{question.prompt}</DialogTitle>

        {question.kind === 'order' && (
          <div className="flex min-h-16 flex-wrap items-center gap-2 rounded-inner bg-glaze-n25 p-3" aria-label="你的句子">
            {picked.map((index) => (
              <Button
                key={index}
                variant="soft"
                hue={hue}
                disabled={result !== null}
                className="h-11 text-base"
                onClick={() => setPicked(picked.filter((item) => item !== index))}
              >
                {choices[index]}
              </Button>
            ))}
          </div>
        )}

        <div className={cn(question.kind === 'choice' ? 'flex flex-col gap-3' : 'flex flex-wrap gap-2')}>
          {choices.map((choice, index) => {
            const active = picked.includes(index)
            if (question.kind === 'order')
              return (
                <Button
                  key={index}
                  variant="secondary"
                  disabled={active || result !== null}
                  className="h-11 text-base"
                  onClick={() => setPicked([...picked, index])}
                >
                  {choice}
                </Button>
              )
            return (
              <button
                key={index}
                type="button"
                aria-pressed={active}
                disabled={result !== null}
                onClick={() => setPicked([index])}
                className="flex min-h-14 cursor-pointer items-center rounded-inner px-5 text-start text-lg font-medium outline-none hover:brightness-[0.97] focus-visible:ring-2 focus-visible:ring-glaze-accent-500 disabled:cursor-default"
                style={{
                  backgroundColor: active ? HUE_PALETTES[hue][300] : HUE_PALETTES[hue][50],
                  color: HUE_PALETTES[hue][900],
                }}
              >
                {choice}
              </button>
            )
          })}
        </div>
      </div>

      <div
        role="status"
        className={cn(
          'flex min-h-24 flex-wrap items-center justify-between gap-4 rounded-b-tile px-6 py-5',
          result === 'right' && 'bg-glaze-mint-100 text-glaze-mint-900',
          result === 'wrong' && 'bg-glaze-coral-100 text-glaze-coral-900',
        )}
      >
        {result && (
          <span className="flex items-center gap-3">
            {result === 'right' ? <CheckIcon size={28} weight="bold" aria-hidden /> : <XIcon size={28} weight="bold" aria-hidden />}
            <span className="flex flex-col">
              <span className="text-lg font-semibold">{result === 'right' ? '答对了' : '正确答案'}</span>
              {result === 'wrong' && <span className="text-base">{question.answer}</span>}
            </span>
          </span>
        )}
        <Button size="lg" className="ms-auto h-12 min-w-32" disabled={picked.length === 0} onClick={result ? next : check}>
          {result ? '继续' : '检查'}
        </Button>
      </div>
    </div>
  )
}

/** Language course drawn as a trail: each unit is its own stretch of land, each lesson a stop on the way */
export function LearningPathPage() {
  const reducedMotion = useReducedMotion()
  const [done, setDone] = React.useState(6)
  const [streak, setStreak] = React.useState(12)
  const [practiced, setPracticed] = React.useState(false)
  const [points, setPoints] = React.useState(340)
  const [hearts, setHearts] = React.useState(MAX_HEARTS)
  const [lesson, setLesson] = React.useState(0)
  const [open, setOpen] = React.useState(false)
  // A new key per attempt, so a lesson always starts from its first question
  const [attempt, setAttempt] = React.useState(0)
  const currentRef = React.useRef<HTMLButtonElement>(null)

  const start = (index: number) => {
    setLesson(index)
    setAttempt((value) => value + 1)
    setOpen(true)
  }

  const finish = () => {
    setOpen(false)
    setPoints((value) => value + 15)
    if (lesson === done) setDone(done + 1)
    if (!practiced) {
      setPracticed(true)
      setStreak((value) => value + 1)
    }
  }

  const lessonHue = UNITS[Math.floor(lesson / LESSONS_PER_UNIT)]!.hue

  return (
    <div className="glaze-accent-mint min-h-screen bg-glaze-lilac-100 text-glaze-n900">
      <header className="sticky top-0 z-30 bg-glaze-n0">
        <div className="mx-auto flex h-16 max-w-3xl items-center justify-between gap-3 px-4 sm:px-6">
          <span className="text-xl font-semibold max-sm:sr-only">西班牙语</span>
          <Button
            variant="soft"
            size="sm"
            className="max-sm:hidden"
            onClick={() => currentRef.current?.scrollIntoView({ block: 'center', behavior: reducedMotion ? 'auto' : 'smooth' })}
          >
            {done} / {TOTAL} 课
          </Button>
          <div className="flex items-center gap-5 text-lg font-semibold max-sm:flex-1 max-sm:justify-between">
            <span className="flex items-center gap-1.5 text-glaze-peach-700" aria-label={`连续 ${streak} 天`}>
              <FireIcon size={24} weight="fill" className="text-glaze-peach-500" aria-hidden />
              {streak}
            </span>
            <span className="flex items-center gap-1.5 text-glaze-lemon-700" aria-label={`${points} 经验`}>
              <StarIcon size={24} weight="fill" className="text-glaze-lemon-500" aria-hidden />
              {points}
            </span>
            <span className="flex items-center gap-0.5 text-glaze-rose-500" role="img" aria-label={`剩 ${hearts} 颗红心`}>
              {Array.from({ length: MAX_HEARTS }, (_, index) => (
                <HeartIcon key={index} size={22} weight={index < hearts ? 'fill' : 'regular'} aria-hidden />
              ))}
            </span>
          </div>
        </div>
      </header>

      <main>
        <h1 className="sr-only">西班牙语学习路径</h1>
        {UNITS.map((unit, unitIndex) => {
          const palette = HUE_PALETTES[unit.hue]
          const nextHue = UNITS[unitIndex + 1]?.hue ?? 'lilac'
          const firstLesson = unitIndex * LESSONS_PER_UNIT
          const trail = TRACK.map((x, index) => ({ x, y: index * ROW + ROW / 2 }))
          const path = trail.reduce((d, point, index) => {
            if (index === 0) return `M160 -40C160 0 ${point.x} 20 ${point.x} ${point.y}`
            const previous = trail[index - 1]!
            const middle = (previous.y + point.y) / 2
            return `${d}C${previous.x} ${middle} ${point.x} ${middle} ${point.x} ${point.y}`
          }, '')
          const last = trail.at(-1)!
          const trailPath = `${path}C${last.x} ${last.y + 90} 160 ${last.y + 90} 160 ${last.y + 170}`

          return (
            <section
              key={unit.title}
              aria-labelledby={`unit-${unitIndex}`}
              className="relative overflow-hidden pt-10"
              style={{ backgroundColor: palette[100], color: palette[900] }}
            >
              {unit.scenery.map((item, index) => (
                <FeatureIcon
                  key={index}
                  aria-hidden
                  hue={unit.hue}
                  onTone={unit.hue}
                  surface="none"
                  className={cn('absolute max-sm:opacity-60', item.className)}
                >
                  {item.icon}
                </FeatureIcon>
              ))}

              <div
                className="relative z-10 mx-4 flex max-w-xl items-center gap-4 rounded-tile px-6 py-4 sm:mx-auto"
                style={{ backgroundColor: palette[700], color: 'var(--glaze-on-inverse)' }}
              >
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className="text-sm font-medium">第 {unitIndex + 1} 单元</span>
                  <h2 id={`unit-${unitIndex}`} className="m-0 text-2xl font-semibold tracking-tight">{unit.title}</h2>
                </span>
                <span className="text-xl font-semibold">
                  {Math.min(LESSONS_PER_UNIT, Math.max(0, done - firstLesson))}/{LESSONS_PER_UNIT}
                </span>
              </div>

              <ol className="relative mx-auto mt-10 mb-28 w-80 list-none p-0" style={{ height: ROW * LESSONS_PER_UNIT }}>
                <svg aria-hidden viewBox={`0 0 320 ${ROW * LESSONS_PER_UNIT}`} className="absolute inset-0 size-full overflow-visible">
                  <path d={trailPath} fill="none" stroke={palette[300]} strokeWidth="26" strokeLinecap="round" />
                  <path d={trailPath} fill="none" stroke={palette[50]} strokeWidth="4" strokeLinecap="round" strokeDasharray="2 14" />
                </svg>
                {trail.map((point, index) => {
                  const lessonIndex = firstLesson + index
                  const finished = lessonIndex < done
                  const current = lessonIndex === done
                  const final = index === LESSONS_PER_UNIT - 1
                  const Icon = finished ? CheckIcon : current ? StarIcon : LockSimpleIcon
                  return (
                    <li key={index} className="absolute -translate-1/2" style={{ left: point.x, top: point.y }}>
                      {current && (
                        <span
                          aria-hidden
                          className="absolute bottom-full left-1/2 z-10 mb-2 -translate-x-1/2 animate-bounce rounded-full bg-glaze-inverse px-4 py-1.5 text-base font-semibold whitespace-nowrap text-glaze-on-inverse motion-reduce:animate-none"
                        >
                          开始
                        </span>
                      )}
                      <button
                        ref={current ? currentRef : undefined}
                        type="button"
                        disabled={!finished && !current}
                        aria-label={`第 ${index + 1} 课${finished ? '，已完成' : current ? '，开始' : '，未解锁'}`}
                        onClick={() => start(lessonIndex)}
                        className={cn(
                          'flex cursor-pointer items-center justify-center rounded-full border-b-8 outline-none transition-[translate] focus-visible:ring-4 focus-visible:ring-glaze-n900 active:translate-y-1 disabled:cursor-not-allowed motion-reduce:transition-none',
                          final || current ? 'size-24' : 'size-20',
                        )}
                        style={
                          finished || current
                            ? { backgroundColor: palette[500], borderColor: palette[700], color: 'var(--glaze-on-accent)' }
                            : { backgroundColor: palette[50], borderColor: palette[300], color: palette[700] }
                        }
                      >
                        {final ? (
                          <FeatureIcon hue="lemon" surface="none" className="size-14" aria-hidden>
                            {finished ? <TrophyIcon /> : <GiftIcon />}
                          </FeatureIcon>
                        ) : (
                          <Icon size={current ? 40 : 30} weight={current ? 'fill' : 'bold'} aria-hidden />
                        )}
                      </button>
                    </li>
                  )
                })}
              </ol>

              <svg aria-hidden viewBox="0 0 1200 80" preserveAspectRatio="none" className="absolute inset-x-0 -bottom-px h-14 w-full">
                <path d="M0 50C200 0 380 0 600 40S1000 90 1200 30V80H0Z" fill={HUE_PALETTES[nextHue][100]} />
              </svg>
            </section>
          )
        })}

        <div className="flex flex-col items-center gap-4 px-6 pt-6 pb-20 text-center text-glaze-lilac-900">
          <FeatureIcon hue="lilac" onTone="lilac" surface="none" className="size-28" aria-hidden>
            <TrophyIcon />
          </FeatureIcon>
          <span className="font-glaze-display text-3xl font-semibold tracking-tight">
            {done === TOTAL ? '全部学完' : `还有 ${TOTAL - done} 课`}
          </span>
          {done < TOTAL && (
            <Button size="lg" onClick={() => start(done)}>
              学下一课
              <ArrowRightIcon className="rtl:-scale-x-100" size={18} weight="bold" />
            </Button>
          )}
        </div>
      </main>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-xl p-0">
          <LessonPlayer
            key={attempt}
            lesson={lesson}
            hue={lessonHue}
            hearts={hearts}
            onMiss={() => setHearts((value) => Math.max(0, value - 1))}
            onRefill={() => setHearts(MAX_HEARTS)}
            onFinish={finish}
          />
        </DialogContent>
      </Dialog>
    </div>
  )
}
