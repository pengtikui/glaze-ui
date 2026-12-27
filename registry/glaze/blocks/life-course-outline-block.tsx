import * as React from 'react'
import { CheckCircleIcon, FileTextIcon, LockSimpleIcon, PlayIcon, PlayCircleIcon, QuestionIcon, type Icon } from '@phosphor-icons/react'
import { cn } from 'cn'
import CameraIcon from 'kubai-icons-react/icons/camera'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Button } from '@/components/ui/button'
import { FeatureIcon } from '@/components/ui/feature-icon'
import { ProgressRing } from '@/components/ui/progress'
import { Tile } from '@/components/ui/tile'
import { createChangeEventDetails, useControllableState, type ChangeEventDetails } from '@/lib/controllable'

export type LifeCourseOutlineBlockChangeEventDetails = ChangeEventDetails<'item-press' | 'none'>

export interface LifeCourseOutlineBlockProps
  extends Omit<React.ComponentProps<'section'>, 'title' | 'onSelect' | 'onSubmit' | 'onChange'> {
  /** Course name */
  title?: string
  /** Teacher, length, or other facts */
  subtitle?: string
  /** Kubai icon shown in the player area */
  icon?: React.ReactNode
  /** Chapters with their lessons, in course order */
  chapters?: CourseChapter[]
  /** Ids of the finished lessons; pass it together with onCompletedChange to control progress */
  completed?: string[]
  /** Lessons finished at first */
  defaultCompleted?: string[]
  /** Called with the next finished lesson ids when a lesson is marked as finished */
  onCompletedChange?: (completed: string[], eventDetails: LifeCourseOutlineBlockChangeEventDetails) => void
  /** Called when a lesson is opened */
  onLessonSelect?: (lessonId: string) => void
  /** Called when a lesson is marked as finished */
  onLessonComplete?: (lessonId: string) => void
}

export interface CourseChapter {
  id: string
  title: string
  lessons: CourseLesson[]
}

export type CourseLessonType = 'video' | 'reading' | 'quiz'

export interface CourseLesson {
  id: string
  title: string
  type: CourseLessonType
  /** Length in minutes */
  minutes: number
  /** Cannot be opened yet */
  locked?: boolean
}

const LESSON_META: Record<CourseLessonType, { label: string; icon: Icon }> = {
  video: { label: '视频', icon: PlayCircleIcon },
  reading: { label: '阅读', icon: FileTextIcon },
  quiz: { label: '测验', icon: QuestionIcon },
}

const DEFAULT_CHAPTERS: CourseChapter[] = [
  {
    id: 'c1',
    title: '认识相机',
    lessons: [
      { id: 'c1-1', title: '光圈、快门和感光度', type: 'video', minutes: 14 },
      { id: 'c1-2', title: '曝光三角对照表', type: 'reading', minutes: 6 },
      { id: 'c1-3', title: '曝光小测', type: 'quiz', minutes: 5 },
    ],
  },
  {
    id: 'c2',
    title: '构图',
    lessons: [
      { id: 'c2-1', title: '找到画面的主角', type: 'video', minutes: 12 },
      { id: 'c2-2', title: '前景与留白', type: 'video', minutes: 16 },
      { id: 'c2-3', title: '二十张街头照片拆解', type: 'reading', minutes: 18 },
    ],
  },
  {
    id: 'c3',
    title: '光线',
    lessons: [
      { id: 'c3-1', title: '一天里的四种光', type: 'video', minutes: 15 },
      { id: 'c3-2', title: '窗边人像', type: 'video', minutes: 21, locked: true },
      { id: 'c3-3', title: '结课作业', type: 'quiz', minutes: 30, locked: true },
    ],
  },
]

export function LifeCourseOutlineBlock({
  title = '摄影入门',
  subtitle = '程野 · 9 节课',
  icon = <CameraIcon />,
  chapters = DEFAULT_CHAPTERS,
  completed: completedProp,
  defaultCompleted = ['c1-1', 'c1-2', 'c1-3', 'c2-1'],
  onCompletedChange,
  onLessonSelect,
  onLessonComplete,
  className,
  ...props
}: LifeCourseOutlineBlockProps) {
  const lessons = chapters.flatMap((chapter) => chapter.lessons)
  const [completed, setCompleted] = useControllableState<string[], LifeCourseOutlineBlockChangeEventDetails>(
    completedProp,
    defaultCompleted,
    onCompletedChange,
  )
  const next = lessons.find((lesson) => !completed.includes(lesson.id) && !lesson.locked)
  const [activeId, setActiveId] = React.useState(next?.id ?? lessons[0]?.id)
  const active = lessons.find((lesson) => lesson.id === activeId)
  const chapter = chapters.find((item) => item.lessons.some((lesson) => lesson.id === activeId))
  const [openChapters, setOpenChapters] = React.useState(chapter ? [chapter.id] : [])
  const progress = Math.round((completed.length / lessons.length) * 100)
  const ActiveIcon = LESSON_META[active?.type ?? 'video'].icon

  const open = (lesson: CourseLesson) => {
    setActiveId(lesson.id)
    const target = chapters.find((item) => item.lessons.includes(lesson))
    if (target && !openChapters.includes(target.id)) setOpenChapters([...openChapters, target.id])
    onLessonSelect?.(lesson.id)
  }

  const finish = (event: React.MouseEvent) => {
    if (!active) return
    const done = [...new Set([...completed, active.id])]
    if (!setCompleted(done, createChangeEventDetails('item-press', event))) return
    onLessonComplete?.(active.id)
    const following = lessons.find((lesson) => !done.includes(lesson.id) && !lesson.locked)
    if (following) open(following)
  }

  return (
    <section
      data-slot="life-course-outline-block"
      className={cn('grid grid-cols-1 items-start gap-4 lg:grid-cols-5', className)}
      {...props}
    >
      <Tile className="min-w-0 gap-5 p-3 lg:col-span-3">
        <div className="grid aspect-video place-items-center rounded-inner bg-glaze-periwinkle-100">
          <FeatureIcon hue="periwinkle" surface="none" className="size-30">{icon}</FeatureIcon>
        </div>
        {active && (
          <div className="flex flex-wrap items-center justify-between gap-4 px-3 pb-3">
            <span className="flex min-w-0 flex-col gap-0.5">
              <span className="text-sm text-glaze-n600">{chapter?.title}</span>
              <span className="text-lg font-semibold">{active.title}</span>
              <span className="flex items-center gap-1.5 text-sm text-glaze-n600">
                <ActiveIcon size={16} aria-hidden />
                {LESSON_META[active.type].label} · {active.minutes} 分钟
              </span>
            </span>
            <span className="flex gap-2.5">
              <Button variant="secondary" disabled={completed.includes(active.id)} onClick={finish}>
                {completed.includes(active.id) ? '已学完' : '标记学完'}
              </Button>
              <Button onClick={() => onLessonSelect?.(active.id)}>
                <PlayIcon size={14} weight="fill" />
                开始
              </Button>
            </span>
          </div>
        )}
      </Tile>

      <Tile className="min-w-0 gap-4 p-6 lg:col-span-2">
        <div className="flex items-center justify-between gap-4">
          <span className="flex min-w-0 flex-col">
            <h2 className="m-0 truncate text-lg font-semibold">{title}</h2>
            <span className="text-sm text-glaze-n600">{subtitle}</span>
          </span>
          <ProgressRing value={progress} size={56} strokeWidth={6} aria-label="进度">
            <span className="text-xs font-medium tabular-nums">{progress}%</span>
          </ProgressRing>
        </div>
        <Accordion multiple value={openChapters} onValueChange={(value) => setOpenChapters(value as string[])}>
          {chapters.map((item, index) => {
            const done = item.lessons.filter((lesson) => completed.includes(lesson.id)).length
            return (
              <AccordionItem key={item.id} value={item.id} className="data-open:bg-glaze-n25">
                <AccordionTrigger>
                  <span className="flex min-w-0 flex-1 items-center gap-3">
                    <span className="text-glaze-n600 tabular-nums">{index + 1}</span>
                    <span className="min-w-0 flex-1 truncate">{item.title}</span>
                    <span className="me-2 text-sm font-normal text-glaze-n600 tabular-nums">
                      {done}/{item.lessons.length}
                    </span>
                  </span>
                </AccordionTrigger>
                <AccordionContent>
                  <ul className="m-0 -mx-2 flex list-none flex-col gap-0.5 p-0">
                    {item.lessons.map((lesson) => {
                      const finished = completed.includes(lesson.id)
                      const LessonIcon = lesson.locked ? LockSimpleIcon : LESSON_META[lesson.type].icon
                      return (
                        <li key={lesson.id}>
                          <button
                            type="button"
                            disabled={lesson.locked}
                            aria-current={lesson.id === activeId || undefined}
                            onClick={() => open(lesson)}
                            className={cn(
                              'flex h-10 w-full items-center gap-3 rounded-control px-3 text-start text-sm text-glaze-n900 outline-none focus-visible:ring-2 focus-visible:ring-glaze-accent-500 enabled:cursor-pointer enabled:hover:bg-glaze-n50 disabled:opacity-45',
                              lesson.id === activeId && 'bg-glaze-accent-100 font-semibold enabled:hover:bg-glaze-accent-100',
                            )}
                          >
                            {finished ? (
                              <CheckCircleIcon size={18} weight="fill" className="shrink-0 text-glaze-mint-500" aria-label="已学完" />
                            ) : (
                              <LessonIcon size={18} className="shrink-0 text-glaze-n600" aria-hidden />
                            )}
                            <span className="min-w-0 flex-1 truncate">{lesson.title}</span>
                            <span className="font-normal text-glaze-n600 tabular-nums">{lesson.minutes} 分钟</span>
                          </button>
                        </li>
                      )
                    })}
                  </ul>
                </AccordionContent>
              </AccordionItem>
            )
          })}
        </Accordion>
      </Tile>
    </section>
  )
}
