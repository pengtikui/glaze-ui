import * as React from 'react'
import { ChatCircleDotsIcon, SunHorizonIcon, UserCircleIcon } from '@phosphor-icons/react'
import { SocialCreatorHubBlock } from '@/components/blocks/social-creator-hub-block'
import { SocialFeedComposerBlock } from '@/components/blocks/social-feed-composer-block'
import { ChatPreviewCard } from '@/components/cards/chat-preview-card'
import { ChecklistCard } from '@/components/cards/checklist-card'
import { ClockCard } from '@/components/cards/clock-card'
import { CountdownCard } from '@/components/cards/countdown-card'
import { EventTicketCard } from '@/components/cards/event-ticket-card'
import { FlightRouteCard } from '@/components/cards/flight-route-card'
import { GalleryShowcaseCard } from '@/components/cards/gallery-showcase-card'
import { HabitTrackerCard } from '@/components/cards/habit-tracker-card'
import { HealthPulseCard } from '@/components/cards/health-pulse-card'
import { MediaPlayerCard } from '@/components/cards/media-player-card'
import { MemberCodeCard } from '@/components/cards/member-code-card'
import { MiniCalendarDayCard } from '@/components/cards/mini-calendar-day-card'
import { PollCard } from '@/components/cards/poll-card'
import { PomodoroCard } from '@/components/cards/pomodoro-card'
import { ProfileCard } from '@/components/cards/profile-card'
import { QuickNoteCard } from '@/components/cards/quick-note-card'
import { SavingsGoalCard } from '@/components/cards/savings-goal-card'
import { StreakCard } from '@/components/cards/streak-card'
import { WaterIntakeCard } from '@/components/cards/water-intake-card'
import { Grid } from '@/components/ui/grid'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { useToast } from '@/components/ui/toast'
import { BENTO_PALETTES } from '@/lib/tokens'

const PALETTE = BENTO_PALETTES['pastel-bento']

type PersonalOsView = 'today' | 'creator' | 'community'

const VIEW_HEADINGS: Record<PersonalOsView, string> = {
  today: '早安，今天有 3 件事',
  creator: '创作者主页',
  community: '社区',
}

const FOCUS_PLAYLIST = [
  { title: 'Lo-Fi Rainy Desk', artist: '白噪音 · 专注歌单', duration: '03:48', progress: 56 },
  { title: 'Midnight Kyoto Jazz', artist: '深夜爵士 · 胶片精选', duration: '04:12', progress: 34 },
  { title: 'Soft Rain & Piano', artist: '雨声钢琴 · 晚间阅读', duration: '03:25', progress: 72 },
]

export function PersonalOsDemoPage() {
  const toast = useToast()
  const [view, setView] = React.useState<PersonalOsView>('today')
  const [trackIdx, setTrackIdx] = React.useState(0)
  const currentTrack = FOCUS_PLAYLIST[trackIdx]

  const switchTrack = (delta: number) => {
    const nextIdx = (trackIdx + delta + FOCUS_PLAYLIST.length) % FOCUS_PLAYLIST.length
    setTrackIdx(nextIdx)
    toast({
      title: delta > 0 ? '已切到下一首' : '已切到上一首',
      description: FOCUS_PLAYLIST[nextIdx].title,
      status: 'info',
    })
  }

  return (
    <div className={`${PALETTE.accentClass} flex flex-col gap-8`}>
      <header className="flex flex-wrap items-end justify-between gap-4">
        <h1 className="m-0 font-glaze-display text-4xl font-semibold tracking-tight text-glaze-n900">
          {VIEW_HEADINGS[view]}
        </h1>

        <div className="max-w-full overflow-x-auto">
          <SegmentedControl
            size="sm"
            value={view}
            onValueChange={setView}
            options={[
              { value: 'today', label: '今日生活', icon: <SunHorizonIcon size={14} weight="duotone" /> },
              { value: 'creator', label: '创作者主页', icon: <UserCircleIcon size={14} weight="duotone" /> },
              { value: 'community', label: '社区动态', icon: <ChatCircleDotsIcon size={14} weight="duotone" /> },
            ]}
          />
        </div>
      </header>

      {view === 'today' && (
        <Grid>
          <MiniCalendarDayCard
            tone="peach"
            month="十一月"
            day={27}
            weekday="星期五"
            eventsCount={3}
          />
          <ClockCard tone="white" weekday="上海 · 周五" time="08:24" dateText="2026 年 11 月 27 日" />
          <WaterIntakeCard tone="sky" defaultValue={5} goal={8} />
          <HealthPulseCard
            tone="mint"
            bpm={64}
            points={[58, 58, 60, 74, 48, 62, 60, 60, 78, 50, 61, 59, 59]}
            zone="恢复良好"
          />

          <PomodoroCard
            tone="lilac"
            task="写季度总结"
            minutes={25}
          />
          <FlightRouteCard
            tone={PALETTE.hero}
            flightNo="MU 5109"
            fromCode="SHA"
            fromCity="上海虹桥"
            toCode="PEK"
            toCity="北京首都"
            departTime="14:30"
            arriveTime="16:45"
            gate="T2 · B18"
          />

          <ChecklistCard
            tone="white"
            title="今日待办"
            items={[
              { id: 'c1', label: '提交 Q4 预算表', checked: true, tag: '工作', hue: 'accent' },
              { id: 'c2', label: '预订下周北京差旅酒店', checked: true, tag: '出行', hue: 'sky' },
              { id: 'c3', label: '整理 11 月读书笔记', checked: false, tag: '学习', hue: 'lilac' },
              { id: 'c4', label: '晚间 5 公里轻松跑', checked: false, tag: '运动', hue: 'sky' },
              { id: 'c5', label: '给爸妈寄体检报告', checked: false, tag: '生活', hue: 'accent' },
            ]}
          />

          <HabitTrackerCard
            tone="white"
            title="本周打卡"
            habits={[
              { name: '晨间阅读 30 分钟', hue: 'accent', days: [true, true, true, true, true, false, false] },
              { name: '午后冥想呼吸', hue: 'accent', days: [true, false, true, true, true, false, false] },
              { name: '晚间无手机阅读', hue: 'accent', days: [true, true, false, true, true, false, false] },
              { name: '核心力量训练', hue: 'accent', days: [true, false, true, false, true, false, false] },
            ]}
          />

          <GalleryShowcaseCard
            tone="white"
            title="相册"
            subtitle="1,248 张"
            items={[
              { id: 'kyoto', title: '京都秋日', subtitle: '86 张 · 胶片', hue: 'accent' },
              { id: 'arch', title: '建筑光影', subtitle: '142 张 · 极简', hue: 'sky' },
              { id: 'ui', title: '界面灵感', subtitle: '214 张 · 截图', hue: 'lilac' },
              { id: 'coffee', title: '咖啡地图', subtitle: '39 家 · 上海', hue: 'accent' },
            ]}
          />

          <ProfileCard
            tone="white"
            name="林一"
            role="设计工程师 · 上海"
            initials="林"
            avatarHue="accent"
            status="normal"
            statusLabel="专注中"
            stats={[
              { label: '本周专注', value: '18.5h' },
              { label: '阅读完本', value: '2 本' },
              { label: '跑步里程', value: '24 km' },
            ]}
          />

          <QuickNoteCard
            tone="lemon"
            title="便签"
            tag="工作台"
            defaultValue="周末去宜家看书架和台灯，顺路取干洗的大衣。"
          />

          <StreakCard
            tone="peach"
            label="早起打卡"
            days={19}
            week={[true, true, true, true, true, true, false]}
          />
          <MediaPlayerCard
            tone={PALETTE.hero}
            title={currentTrack.title}
            artist={currentTrack.artist}
            duration={currentTrack.duration}
            progress={currentTrack.progress}
            onPlayingChange={(playing) =>
              toast({
                title: playing ? '继续播放' : '已暂停',
                description: currentTrack.title,
                status: 'info',
              })
            }
            onLikeChange={(liked) =>
              toast({
                title: liked ? '已加入喜爱歌单' : '已取消收藏',
                description: currentTrack.title,
                status: liked ? 'normal' : 'info',
              })
            }
            onPrev={() => switchTrack(-1)}
            onNext={() => switchTrack(1)}
          />
          <SavingsGoalCard
            tone="mint"
            title="滑雪旅行基金"
            saved={14800}
            target={20000}
            monthlyPlan="每月存入 ¥2,500"
            eta="预计 2 个月"
            hue="mint"
          />

          <ChatPreviewCard
            tone="white"
            channel="家庭群 · 周末聚餐"
            onlineLabel="3 人在线"
            messages={[
              { sender: '妈妈', text: '这周六晚上回家吃火锅吗？买了新鲜牛羊肉', time: '10:12' },
              { sender: '妹妹', text: '我带一盒刚烤好的焦糖布丁回去！', time: '10:15' },
              { sender: '我', text: '太棒了，我下午五点半准时到家～', mine: true, time: '10:18' },
            ]}
          />

          <EventTicketCard
            tone="lemon"
            title="秋日音乐会"
            venue="上海东方艺术中心"
            details={[
              { label: '日期', value: '11 月 28 日' },
              { label: '入场', value: '19:00' },
              { label: '座位', value: '6 排 12 座' },
            ]}
            ticketNo="SH-2811-0612"
          />

          <MemberCodeCard tone="aqua" brand="半山咖啡" level="金卡会员" balance="1,280" memberNo="8820260417356" />

          <CountdownCard
            tone="sky"
            label="年假滑雪之旅"
            remaining={18}
            unit="天"
            deadlineText="12 月 15 日出发"
            totalSteps={7}
            elapsedSteps={5}
          />
          <StreakCard
            tone="lilac"
            label="英语听力"
            days={42}
            week={[true, true, true, false, true, true, true]}
          />
          <PollCard
            size="w"
            tone="white"
            question="周六下午去哪儿放松？"
            defaultValue="exhibition"
            options={[
              { id: 'exhibition', label: '西岸看展 + 喝咖啡', votes: 4 },
              { id: 'cycling', label: '徐汇滨江骑行 15km', votes: 3 },
              { id: 'home', label: '在家煮茶看电影', votes: 2 },
            ]}
            onValueChange={() => toast({ title: '已记录周末安排投票', status: 'normal' })}
          />
        </Grid>
      )}

      {view === 'creator' && <SocialCreatorHubBlock />}

      {view === 'community' && <SocialFeedComposerBlock title="社区动态" />}
    </div>
  )
}
