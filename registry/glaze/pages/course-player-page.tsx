import * as React from 'react'
import { ArrowUpIcon, DownloadSimpleIcon, TrashIcon } from '@phosphor-icons/react'
import CameraIcon from 'kubai-icons-react/icons/camera'
import FilePdfIcon from 'kubai-icons-react/icons/file-pdf'
import ImagesIcon from 'kubai-icons-react/icons/images'
import ListChecksIcon from 'kubai-icons-react/icons/list-checks'
import { LifeCourseOutlineBlock, type CourseChapter } from '@/components/blocks/life-course-outline-block'
import { QuizCard } from '@/components/cards/quiz-card'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { FeatureIcon } from '@/components/ui/feature-icon'
import { Tabs, TabsContent, TabsIndicator, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Textarea } from '@/components/ui/textarea'
import { Tile } from '@/components/ui/tile'
import { useToast } from '@/components/ui/toast'
import type { Hue } from '@/lib/tokens'

const CHAPTERS: CourseChapter[] = [
  {
    id: 'exposure',
    title: '曝光',
    lessons: [
      { id: 'e1', title: '光圈、快门、感光度', type: 'video', minutes: 14 },
      { id: 'e2', title: '三张照片看懂景深', type: 'reading', minutes: 8 },
      { id: 'e3', title: '章节测验', type: 'quiz', minutes: 5 },
    ],
  },
  {
    id: 'composition',
    title: '构图',
    lessons: [
      { id: 'c1', title: '找到画面的主角', type: 'video', minutes: 12 },
      { id: 'c2', title: '前景与留白', type: 'video', minutes: 16 },
      { id: 'c3', title: '二十张街头照片拆解', type: 'reading', minutes: 18 },
    ],
  },
  {
    id: 'light',
    title: '光线',
    lessons: [
      { id: 'l1', title: '一天里的四种光', type: 'video', minutes: 15 },
      { id: 'l2', title: '窗边人像', type: 'video', minutes: 21, locked: true },
      { id: 'l3', title: '结课作业', type: 'quiz', minutes: 30, locked: true },
    ],
  },
]

const NOTES = [
  { id: 'n1', lesson: '前景与留白', time: '03:12', text: '前景虚化要离镜头 30 厘米以内，窗框、树叶都可以用' },
  { id: 'n2', lesson: '找到画面的主角', time: '07:45', text: '先问自己：去掉它，照片还成立吗？' },
]

const QUESTIONS: { id: string; author: string; initials: string; hue: Hue; text: string; likes: number; reply?: string }[] = [
  {
    id: 'q1',
    author: '周也',
    initials: '周',
    hue: 'peach',
    text: '手机没有光圈，怎么拍出讲义里那种前景虚化？',
    likes: 32,
    reply: '用 2 倍以上的长焦，手机贴近前景，对焦在远处的人身上。',
  },
  {
    id: 'q2',
    author: 'Lena',
    initials: 'LE',
    hue: 'sky',
    text: '留白在左边还是右边有讲究吗？',
    likes: 11,
    reply: '看人物的朝向，视线前方多留一些。',
  },
]

const FILES: { name: string; size: string; icon: React.ReactNode; hue: Hue }[] = [
  { name: '第二章讲义.pdf', size: '4.2 MB', icon: <FilePdfIcon />, hue: 'coral' },
  { name: '练习原图 20 张.zip', size: '86 MB', icon: <ImagesIcon />, hue: 'sky' },
  { name: '拍摄清单.xlsx', size: '38 KB', icon: <ListChecksIcon />, hue: 'mint' },
]

const QUIZ = [
  {
    question: '拍逆光人像时，脸太黑应该先做什么？',
    options: ['提高快门速度', '对着脸测光', '缩小光圈'],
    answer: 1,
  },
  {
    question: '哪个设置会让背景更虚？',
    options: ['f/1.8', 'f/8', 'f/16'],
    answer: 0,
  },
  {
    question: '拍奔跑的孩子，快门至少要多快？',
    options: ['1/30 秒', '1/60 秒', '1/500 秒'],
    answer: 2,
  },
]

export function CoursePlayerPage() {
  const toast = useToast()
  const [lesson, setLesson] = React.useState('前景与留白')
  const [notes, setNotes] = React.useState(NOTES)
  const [draft, setDraft] = React.useState('')
  const [liked, setLiked] = React.useState<string[]>([])

  const addNote = () => {
    const text = draft.trim()
    if (!text) return
    setNotes((prev) => [{ id: `n${Date.now()}`, lesson, time: '00:00', text }, ...prev])
    setDraft('')
  }

  return (
    <div className="glaze-accent-periwinkle flex flex-col gap-4 text-glaze-n900">
      <h1 className="m-0 pb-2 font-glaze-display text-4xl font-semibold tracking-tight">摄影入门</h1>
      <LifeCourseOutlineBlock
        title="目录"
        subtitle="程野 · 9 节课"
        icon={<CameraIcon />}
        chapters={CHAPTERS}
        defaultCompleted={['e1', 'e2', 'e3', 'c1']}
        onLessonSelect={(id) => {
          const next = CHAPTERS.flatMap((chapter) => chapter.lessons).find((item) => item.id === id)
          if (next) setLesson(next.title)
        }}
      />

      <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-5">
        <Tile className="min-h-96 min-w-0 justify-start gap-6 lg:col-span-3">
          <Tabs defaultValue="notes" className="flex flex-col gap-6">
            <TabsList className="self-start">
              <TabsIndicator />
              <TabsTrigger value="notes">笔记</TabsTrigger>
              <TabsTrigger value="questions">问答</TabsTrigger>
              <TabsTrigger value="files">资料</TabsTrigger>
            </TabsList>

            <TabsContent value="notes" className="flex flex-col gap-5">
              <div className="flex flex-col gap-2.5">
                <Textarea
                  rows={2}
                  className="min-h-20"
                  value={draft}
                  onChange={(event) => setDraft(event.target.value)}
                  placeholder={`记在「${lesson}」`}
                  aria-label="笔记"
                />
                <Button size="sm" className="self-end" disabled={!draft.trim()} onClick={addNote}>
                  保存
                </Button>
              </div>
              <ul className="m-0 flex list-none flex-col gap-5 p-0">
                {notes.map((note) => (
                  <li key={note.id} className="flex items-start gap-4">
                    <span className="rounded-item bg-glaze-accent-100 px-2 py-0.5 font-glaze-mono text-xs text-glaze-accent-700">
                      {note.time}
                    </span>
                    <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                      <span className="text-sm leading-6">{note.text}</span>
                      <span className="text-xs text-glaze-n600">{note.lesson}</span>
                    </span>
                    <Button
                      size="icon"
                      variant="ghost"
                      className="-my-1.5 size-9"
                      aria-label="删除笔记"
                      onClick={() => setNotes((prev) => prev.filter((item) => item.id !== note.id))}
                    >
                      <TrashIcon size={16} />
                    </Button>
                  </li>
                ))}
              </ul>
            </TabsContent>

            <TabsContent value="questions">
              <ul className="m-0 flex list-none flex-col gap-6 p-0">
                {QUESTIONS.map((item) => {
                  const active = liked.includes(item.id)
                  return (
                    <li key={item.id} className="flex gap-3">
                      <Avatar size="sm" hue={item.hue}>
                        <AvatarFallback>{item.initials}</AvatarFallback>
                      </Avatar>
                      <div className="flex min-w-0 flex-1 flex-col gap-2">
                        <span className="text-sm font-medium">{item.author}</span>
                        <span className="text-sm leading-6">{item.text}</span>
                        {item.reply && (
                          <span className="rounded-inner bg-glaze-n25 px-4 py-3 text-sm leading-6">
                            <span className="me-2 font-medium">程野</span>
                            {item.reply}
                          </span>
                        )}
                      </div>
                      <Button
                        size="sm"
                        variant={active ? 'soft' : 'secondary'}
                        aria-pressed={active}
                        aria-label={`同问 ${item.likes + (active ? 1 : 0)}`}
                        onClick={() =>
                          setLiked(active ? liked.filter((id) => id !== item.id) : [...liked, item.id])
                        }
                      >
                        <ArrowUpIcon size={14} weight="bold" />
                        {item.likes + (active ? 1 : 0)}
                      </Button>
                    </li>
                  )
                })}
              </ul>
            </TabsContent>

            <TabsContent value="files">
              <ul className="m-0 flex list-none flex-col gap-4 p-0">
                {FILES.map((file) => (
                  <li key={file.name} className="flex items-center gap-3.5">
                    <FeatureIcon hue={file.hue} surface="tinted">{file.icon}</FeatureIcon>
                    <span className="flex min-w-0 flex-1 flex-col">
                      <span className="truncate text-sm font-medium">{file.name}</span>
                      <span className="text-xs text-glaze-n600">{file.size}</span>
                    </span>
                    <Button
                      size="icon"
                      variant="ghost"
                      aria-label={`下载${file.name}`}
                      onClick={() => toast({ title: '开始下载', description: file.name, status: 'info' })}
                    >
                      <DownloadSimpleIcon size={18} />
                    </Button>
                  </li>
                ))}
              </ul>
            </TabsContent>
          </Tabs>
        </Tile>

        <QuizCard
          size="s"
          className="min-h-96 lg:col-span-2"
          questions={QUIZ}
          onFinish={(score) => toast({ title: `答对 ${score} / ${QUIZ.length}`, status: 'normal' })}
        />
      </div>
    </div>
  )
}
