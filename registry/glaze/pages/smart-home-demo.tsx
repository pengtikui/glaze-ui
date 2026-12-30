import * as React from 'react'
import { FanIcon, LampIcon, LockKeyIcon, TelevisionIcon } from '@phosphor-icons/react'
import MoonIcon from 'kubai-icons-react/icons/moon'
import ShieldIcon from 'kubai-icons-react/icons/shield'
import SunIcon from 'kubai-icons-react/icons/sun'
import { AreaTrendCard } from '@/components/cards/area-trend-card'
import { BatteryCard } from '@/components/cards/battery-card'
import { CommandPaletteBarCard } from '@/components/cards/command-palette-bar-card'
import { DeviceControlStripCard } from '@/components/cards/device-control-strip-card'
import { FloorPlanSensorCard } from '@/components/cards/floor-plan-sensor-card'
import { HoldActionCard } from '@/components/cards/hold-action-card'
import { MediaPlayerCard } from '@/components/cards/media-player-card'
import { MetricCard } from '@/components/cards/metric-card'
import { PowerFlowCard } from '@/components/cards/power-flow-card'
import { QuickActionGridCard } from '@/components/cards/quick-action-grid-card'
import { QuickSettingsCard } from '@/components/cards/quick-settings-card'
import { ScheduleAgendaCard } from '@/components/cards/schedule-agenda-card'
import { SliderControlCard } from '@/components/cards/slider-control-card'
import { SwitchCard } from '@/components/cards/switch-card'
import { TemperatureCard } from '@/components/cards/temperature-card'
import { WeatherCard } from '@/components/cards/weather-card'
import { WeatherForecastCard } from '@/components/cards/weather-forecast-card'
import { Grid } from '@/components/ui/grid'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { StatusPill } from '@/components/ui/status-pill'
import { useToast } from '@/components/ui/toast'
import { BENTO_PALETTES } from '@/lib/tokens'

const PALETTE = BENTO_PALETTES.botanical

type SceneKey = 'home' | 'movie' | 'sleep' | 'away'

const SCENE_PRESETS: Record<
  SceneKey,
  {
    name: string
    solarKw: number
    batteryKw: number
    batteryPct: number
    gridKw: number
    homeKw: number
    watts: number
    targetTemp: number
    lightPct: number
  }
> = {
  home: {
    name: '回家',
    solarKw: 3.4,
    batteryKw: 1.2,
    batteryPct: 82,
    gridKw: -0.4,
    homeKw: 1.8,
    watts: 420,
    targetTemp: 23,
    lightPct: 75,
  },
  movie: {
    name: '影院',
    solarKw: 1.1,
    batteryKw: -0.6,
    batteryPct: 76,
    gridKw: 0.9,
    homeKw: 2.6,
    watts: 680,
    targetTemp: 22,
    lightPct: 20,
  },
  sleep: {
    name: '睡眠',
    solarKw: 0.0,
    batteryKw: -0.5,
    batteryPct: 68,
    gridKw: 0.2,
    homeKw: 0.7,
    watts: 190,
    targetTemp: 24,
    lightPct: 5,
  },
  away: {
    name: '离家',
    solarKw: 4.2,
    batteryKw: 2.4,
    batteryPct: 91,
    gridKw: -1.5,
    homeKw: 0.3,
    watts: 110,
    targetTemp: 26,
    lightPct: 0,
  },
}

const PLAYLIST = [
  { title: 'Midnight City (Acoustic)', artist: '客厅 HomePod', duration: '04:08', progress: 58 },
  { title: 'Weightless Pt. 1', artist: '客厅 HomePod', duration: '05:24', progress: 34 },
  { title: '夕阳之歌 · 现场版', artist: '客厅 HomePod', duration: '04:42', progress: 72 },
]

export function SmartHomeDemoPage() {
  const toast = useToast()
  const [scene, setScene] = React.useState<SceneKey>('home')
  const [securityArmed, setSecurityArmed] = React.useState(true)
  const [nightWarmth, setNightWarmth] = React.useState(true)
  const [acTemp, setAcTemp] = React.useState(23)
  const [lightLevel, setLightLevel] = React.useState(75)
  const [trackIndex, setTrackIndex] = React.useState(0)
  const [playing, setPlaying] = React.useState(true)
  const [liked, setLiked] = React.useState(false)

  const sceneData = SCENE_PRESETS[scene]
  const currentTrack = PLAYLIST[trackIndex]!

  const handleScene = (next: SceneKey) => {
    const preset = SCENE_PRESETS[next]
    setScene(next)
    setAcTemp(preset.targetTemp)
    setLightLevel(preset.lightPct)
    toast({
      title: `已切换到「${preset.name}」`,
      status: 'normal',
    })
  }

  const stepTrack = (delta: number) => {
    const nextIdx = (trackIndex + delta + PLAYLIST.length) % PLAYLIST.length
    const nextTrack = PLAYLIST[nextIdx]!
    setTrackIndex(nextIdx)
    setPlaying(true)
    toast({
      title: `正在播放：${nextTrack.title}`,
      description: nextTrack.artist,
      status: 'info',
    })
  }

  return (
    <div className={`${PALETTE.accentClass} flex flex-col gap-8`}>
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-1.5">
          <h1 className="m-0 font-glaze-display text-4xl font-semibold tracking-tight text-glaze-n900">
            客厅 {(acTemp + 0.4).toFixed(1)}°C
          </h1>
          <p className="m-0 text-sm text-glaze-n600">
            62 台设备在线 · 当前功率 {sceneData.watts}W · PM2.5 11（优）
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <StatusPill status={securityArmed ? 'normal' : 'warning'}>
            {securityArmed ? '安防正常' : '安防已暂停'}
          </StatusPill>
          <SegmentedControl
            value={scene}
            onValueChange={handleScene}
            className="bg-glaze-n100"
            options={[
              { value: 'home', label: '回家' },
              { value: 'movie', label: '影院' },
              { value: 'sleep', label: '睡眠' },
              { value: 'away', label: '离家' },
            ]}
          />
        </div>
      </header>

      <Grid>
        <WeatherCard
          tone="aqua"
          city="上海 · 浦东"
          temp={21}
          condition="多云转晴"
          feelsLike="体感 20° · 湿度 54%"
        />
        <TemperatureCard
          tone="white"
          room="客厅空调"
          value={acTemp}
          onValueChange={(next) => {
            setAcTemp(next)
            toast({ title: `客厅空调已调至 ${next}°C`, status: 'info' })
          }}
          mode={scene === 'sleep' ? '静音' : scene === 'away' ? '节能' : '舒适'}
        />
        <SliderControlCard
          tone="lemon"
          hue="lemon"
          label="客厅主灯"
          value={lightLevel}
          onValueChange={setLightLevel}
          unit="%"
        />
        <BatteryCard
          tone="mint"
          device="扫拖机器人"
          percent={92}
          charging
          remaining="充电中 · 12 分钟后充满"
        />

        <PowerFlowCard
          tone="white"
          size="w"
          title={`家庭能源流向 · ${sceneData.name}`}
          solarKw={sceneData.solarKw}
          batteryKw={sceneData.batteryKw}
          batteryPct={sceneData.batteryPct}
          gridKw={sceneData.gridKw}
          homeKw={sceneData.homeKw}
        />

        <MediaPlayerCard
          tone={PALETTE.hero}
          title={currentTrack.title}
          artist={currentTrack.artist}
          duration={currentTrack.duration}
          progress={currentTrack.progress}
          playing={playing}
          onPlayingChange={(next) => {
            setPlaying(next)
            toast({
              title: next ? `继续播放：${currentTrack.title}` : '客厅音箱已暂停',
              status: 'info',
            })
          }}
          liked={liked}
          onLikeChange={(next) => {
            setLiked(next)
            toast({
              title: next ? `已收藏 ${currentTrack.title}` : '已取消收藏',
              status: 'info',
            })
          }}
          onPrev={() => stepTrack(-1)}
          onNext={() => stepTrack(1)}
        />

        <FloorPlanSensorCard
          tone="white"
          title="房间环境"
          rooms={[
            { name: '客厅', temp: `${(acTemp + 0.4).toFixed(1)}°`, humidity: '52%', lightOn: lightLevel > 0, hue: 'accent' },
            { name: '主卧', temp: '22.1°', humidity: '55%', lightOn: false, hue: 'accent' },
            { name: '书房', temp: '24.0°', humidity: '49%', lightOn: scene !== 'away', hue: 'accent' },
            { name: '儿童房', temp: '23.0°', humidity: '54%', lightOn: false, hue: 'accent' },
          ]}
        />

        <DeviceControlStripCard
          tone="white"
          className="gap-4 [&>:last-child]:flex-1"
          title="客厅设备"
          devices={[
            { id: 'd1', label: '氛围灯带', description: '暖光 2700K', hue: 'accent', defaultChecked: true },
            { id: 'd2', label: '空气净化', description: '自动低风', hue: 'accent', defaultChecked: true },
            { id: 'd3', label: '加湿器', description: '目标 55%', hue: 'accent', defaultChecked: false },
          ]}
        />

        <ScheduleAgendaCard
          tone="white"
          dateLabel="今日自动化"
          events={[
            { time: '07:30', title: '主卧窗帘开启', room: '日出唤醒 · 已执行', hue: 'accent' },
            { time: '10:00', title: '扫拖机器人清扫', room: '离家自动 · 已完成', hue: 'accent' },
            { time: '18:30', title: '玄关与客厅灯带点亮', room: '日落触发 · 已执行', hue: 'accent' },
            { time: '23:00', title: '门锁自检并切换静音', room: '晚安模式 · 待执行', hue: 'accent' },
          ]}
        />

        <QuickSettingsCard
          tone="white"
          title="安防与节能"
          settings={[
            { id: 's1', label: '有人时自动开灯', desc: '走廊、卫生间', hue: 'accent', defaultChecked: true },
            { id: 's2', label: '开窗自动暂停空调', desc: '全屋门窗', hue: 'accent', defaultChecked: true },
            { id: 's3', label: '门铃推送截图', desc: '手机、电视', hue: 'accent', defaultChecked: true },
            { id: 's4', label: '夜间儿童锁', desc: '22:00 后锁定插座', hue: 'accent', defaultChecked: false },
          ]}
        />

        <QuickActionGridCard
          tone="aqua"
          label="快捷操作"
          actions={[
            { id: 'a1', label: '全屋关灯', icon: <LampIcon size={16} />, hue: 'accent', onClick: () => { setLightLevel(0); toast({ title: '已关闭全屋灯光', status: 'info' }) } },
            { id: 'a2', label: '新风强排', icon: <FanIcon size={16} />, hue: 'accent', onClick: () => toast({ title: '新风强排已开启，15 分钟后关闭', status: 'normal' }) },
            { id: 'a3', label: '影院模式', icon: <TelevisionIcon size={16} />, hue: 'accent', onClick: () => handleScene('movie') },
            { id: 'a4', label: '锁门', icon: <LockKeyIcon size={16} />, hue: 'accent', onClick: () => toast({ title: '入户门已反锁', status: 'normal' }) },
          ]}
        />

        <SwitchCard
          tone="mint"
          title="离家布防"
          description={securityArmed ? '已布防' : '已暂停'}
          checked={securityArmed}
          onCheckedChange={setSecurityArmed}
          icon={<ShieldIcon />}
          iconHue="mint"
        />

        <MetricCard
          tone="white"
          label="今日用电"
          value="8.6"
          unit="kWh"
        />

        <SwitchCard
          tone="lemon"
          title="夜间暖光"
          description={nightWarmth ? '18:00 起 3000K' : '已暂停'}
          checked={nightWarmth}
          onCheckedChange={setNightWarmth}
          icon={scene === 'sleep' ? <MoonIcon /> : <SunIcon />}
          iconHue="peach"
        />

        <HoldActionCard
          tone="white"
          size="w"
          title="全屋离家断电"
          description="关闭非安防插座、灯光与空调，保留网关与冰箱供电"
          actionLabel="长按断电"
          holdingLabel="继续按住确认…"
          confirmedLabel="已断电"
          duration={1200}
          variant="danger"
          onConfirm={() => {
            setScene('away')
            setSecurityArmed(true)
            setAcTemp(SCENE_PRESETS.away.targetTemp)
            setLightLevel(0)
            setPlaying(false)
            toast({
              title: '全屋离家断电已执行',
              description: '已切换至离家场景并开启安防布防',
              status: 'warning',
            })
          }}
        />

        <WeatherForecastCard
          tone="lemon"
          location="上海 · 浦东"
          days={[
            { day: '今天', high: 22, low: 14, rain: '10%' },
            { day: '周六', high: 24, low: 15, rain: '5%' },
            { day: '周日', high: 20, low: 13, rain: '45%' },
            { day: '周一', high: 19, low: 11, rain: '20%' },
            { day: '周二', high: 23, low: 14, rain: '0%' },
          ]}
        />

        <AreaTrendCard
          tone="white"
          title="今日功耗"
          summary="峰值 680W"
          points={[260, 290, 340, 520, 680, 590, 440, 420]}
          axisLabels={['00:00', '06:00', '12:00', '18:00', '23:59']}
        />

        <CommandPaletteBarCard
          tone="white"
          placeholder="例如：把书房空调调到 24 度"
          quickActions={[
            { label: '全屋关灯', shortcut: '⌘L' },
            { label: '开启影院', shortcut: '⌘M' },
            { label: '检查门锁', shortcut: '⌘K' },
          ]}
          onAction={(label) => toast({ title: `已执行：${label}`, status: 'normal' })}
        />
      </Grid>
    </div>
  )
}
