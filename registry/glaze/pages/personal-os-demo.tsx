import { ChatPreviewCard } from '@/components/cards/chat-preview-card'
import { ChecklistCard } from '@/components/cards/checklist-card'
import { ClockCard } from '@/components/cards/clock-card'
import { CountdownCard } from '@/components/cards/countdown-card'
import { FlightRouteCard } from '@/components/cards/flight-route-card'
import { GalleryShowcaseCard } from '@/components/cards/gallery-showcase-card'
import { HabitTrackerCard } from '@/components/cards/habit-tracker-card'
import { HealthPulseCard } from '@/components/cards/health-pulse-card'
import { MediaPlayerCard } from '@/components/cards/media-player-card'
import { MiniCalendarDayCard } from '@/components/cards/mini-calendar-day-card'
import { PomodoroCard } from '@/components/cards/pomodoro-card'
import { ProfileCard } from '@/components/cards/profile-card'
import { QuickNoteCard } from '@/components/cards/quick-note-card'
import { StreakCard } from '@/components/cards/streak-card'
import { WaterIntakeCard } from '@/components/cards/water-intake-card'
import { Grid } from '@/components/ui/grid'

export function PersonalOsDemoPage() {
  return (
    <div className="flex flex-col gap-8">
      <header className="flex flex-col gap-1.5">
        <h1 className="m-0 font-glaze-display text-[32px] leading-[36px] font-bold text-glaze-sky-900 sm:text-[38px] sm:leading-[46px]">
          早安，今天有 3 件事
        </h1>
      </header>

      <Grid>
        <MiniCalendarDayCard
          tone="rose"
          month="十一月"
          day={27}
          weekday="星期五"
          eventsCount={3}
        />
        <ClockCard tone="white" weekday="上海 · 周五" live />
        <WaterIntakeCard tone="sky" defaultValue={5} goal={8} />
        <HealthPulseCard tone="white" bpm={64} zone="恢复良好" />

        <PomodoroCard
          tone="coral"
          task="写季度总结"
          minutes={25}
        />
        <FlightRouteCard
          tone="sky-dark"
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
            { id: 'c1', label: '提交 Q4 预算表', checked: true, tag: '工作', hue: 'periwinkle' },
            { id: 'c2', label: '预订下周北京差旅酒店', checked: true, tag: '出行', hue: 'sky' },
            { id: 'c3', label: '整理 11 月读书笔记', checked: false, tag: '学习', hue: 'mint' },
            { id: 'c4', label: '晚间 5 公里轻松跑', checked: false, tag: '运动', hue: 'peach' },
            { id: 'c5', label: '给爸妈寄体检报告', checked: false, tag: '生活', hue: 'rose' },
          ]}
        />

        <HabitTrackerCard
          tone="mint"
          title="本周打卡"
          habits={[
            { name: '晨间阅读 30 分钟', hue: 'mint', days: [true, true, true, true, true, false, false] },
            { name: '午后冥想呼吸', hue: 'aqua', days: [true, false, true, true, true, false, false] },
            { name: '晚间无手机阅读', hue: 'periwinkle', days: [true, true, false, true, true, false, false] },
            { name: '核心力量训练', hue: 'peach', days: [true, false, true, false, true, false, false] },
          ]}
        />

        <GalleryShowcaseCard
          tone="white"
          title="相册"
          subtitle="1,248 张"
          items={[
            { id: 'kyoto', title: '京都秋日', subtitle: '86 张 · 胶片', hue: 'coral' },
            { id: 'arch', title: '建筑光影', subtitle: '142 张 · 极简', hue: 'sky' },
            { id: 'ui', title: '界面灵感', subtitle: '214 张 · 截图', hue: 'periwinkle' },
            { id: 'coffee', title: '咖啡地图', subtitle: '39 家 · 上海', hue: 'peach' },
          ]}
        />

        <ProfileCard
          tone="white"
          name="林一"
          role="设计工程师 · 上海"
          initials="林"
          avatarHue="periwinkle"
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
          defaultValue="周末去宜家看书架和台灯，顺路取干洗的大衣。"
        />

        <StreakCard
          tone="white"
          label="早起打卡"
          days={19}
          week={[true, true, true, true, true, true, false]}
        />
        <MediaPlayerCard
          tone="lilac-dark"
          title="Lo-Fi Rainy Desk"
          artist="白噪音 · 专注歌单"
          duration="03:48"
          progress={56}
        />

        <ChatPreviewCard
          tone="white"
          channel="家庭群 · 周末聚餐"
          messages={[
            { sender: '妈妈', text: '这周六晚上回家吃火锅吗？买了新鲜牛羊肉', time: '10:12' },
            { sender: '妹妹', text: '我带一盒刚烤好的焦糖布丁回去！', time: '10:15' },
            { sender: '我', text: '太棒了，我下午五点半准时到家～', mine: true, time: '10:18' },
          ]}
        />

        <CountdownCard
          tone="white"
          label="年假滑雪之旅"
          remaining={18}
          unit="天"
          deadlineText="12 月 15 日出发"
          totalSteps={7}
          elapsedSteps={5}
        />
        <StreakCard
          tone="white"
          label="英语听力"
          days={42}
          week={[true, true, true, false, true, true, true]}
        />
      </Grid>
    </div>
  )
}
