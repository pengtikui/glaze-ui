import * as React from 'react'
import { Fan, Lamp, LockKey, Television } from '@phosphor-icons/react'
import { MoonIcon } from '@/components/icons/moon'
import { ShieldIcon } from '@/components/icons/shield'
import { SunIcon } from '@/components/icons/sun'
import { AreaTrendCard } from '@/components/cards/area-trend-card'
import { BatteryCard } from '@/components/cards/battery-card'
import { CommandPaletteBarCard } from '@/components/cards/command-palette-bar-card'
import { DeviceControlStripCard } from '@/components/cards/device-control-strip-card'
import { FloorPlanSensorCard } from '@/components/cards/floor-plan-sensor-card'
import { MediaPlayerCard } from '@/components/cards/media-player-card'
import { MetricCard } from '@/components/cards/metric-card'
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

export function SmartHomeDemoPage() {
  const toast = useToast()
  const [scene, setScene] = React.useState<'home' | 'movie' | 'sleep' | 'away'>('home')
  const [securityArmed, setSecurityArmed] = React.useState(true)
  const [nightWarmth, setNightWarmth] = React.useState(true)

  const handleScene = (next: 'home' | 'movie' | 'sleep' | 'away') => {
    setScene(next)
    const names = { home: '回家', movie: '影院', sleep: '睡眠', away: '离家' }
    toast({
      title: `已切换到「${names[next]}」`,
      status: 'normal',
    })
  }

  return (
    <div className="flex flex-col gap-8">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-1.5">
          <h1 className="m-0 font-glaze-display text-[32px] leading-[36px] font-bold text-glaze-sky-900 sm:text-[38px] sm:leading-[46px]">
            客厅 23.4°C
          </h1>
          <p className="m-0 text-[15px] leading-[24px] text-glaze-n700">
            62 台设备在线 · 当前功率 420W · PM2.5 11（优）
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <StatusPill status="normal">安防正常</StatusPill>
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
          tone="sky"
          city="上海 · 浦东"
          temp={21}
          condition="多云转晴"
          feelsLike="体感 20° · 湿度 54%"
        />
        <TemperatureCard
          tone="aqua"
          room="客厅空调"
          defaultValue={23}
          mode={scene === 'sleep' ? '静音' : '舒适'}
        />
        <SliderControlCard
          tone="white"
          label="客厅主灯"
          defaultValue={scene === 'movie' ? 20 : 75}
          unit="%"
          hue="peach"
        />
        <BatteryCard
          tone="mint"
          device="扫拖机器人"
          percent={92}
          charging
          remaining="充电中 · 12 分钟后充满"
        />

        <FloorPlanSensorCard
          tone="white"
          title="房间环境"
          rooms={[
            { name: '客厅', temp: '23.4°', humidity: '52%', lightOn: true, hue: 'peach' },
            { name: '主卧', temp: '22.1°', humidity: '55%', lightOn: false, hue: 'lilac' },
            { name: '书房', temp: '24.0°', humidity: '49%', lightOn: true, hue: 'sky' },
            { name: '儿童房', temp: '23.0°', humidity: '54%', lightOn: false, hue: 'mint' },
          ]}
        />

        <DeviceControlStripCard
          tone="white"
          title="客厅设备"
          devices={[
            { id: 'd1', label: '氛围灯带', description: '暖光 2700K', hue: 'peach', defaultChecked: true },
            { id: 'd2', label: '空气净化', description: '自动低风', hue: 'mint', defaultChecked: true },
            { id: 'd3', label: '加湿器', description: '目标 55%', hue: 'sky', defaultChecked: false },
          ]}
        />

        <MediaPlayerCard
          tone="lilac-dark"
          title="Midnight City (Acoustic)"
          artist="客厅 HomePod"
          duration="04:08"
          progress={58}
        />

        <ScheduleAgendaCard
          tone="white"
          dateLabel="今日自动化"
          events={[
            { time: '07:30', title: '主卧窗帘开启', room: '日出唤醒 · 已执行', hue: 'peach' },
            { time: '10:00', title: '扫拖机器人清扫', room: '离家自动 · 已完成', hue: 'mint' },
            { time: '18:30', title: '玄关与客厅灯带点亮', room: '日落触发 · 已执行', hue: 'lilac' },
            { time: '23:00', title: '门锁自检并切换静音', room: '晚安模式 · 待执行', hue: 'periwinkle' },
          ]}
        />

        <QuickSettingsCard
          tone="white"
          title="安防与节能"
          settings={[
            { id: 's1', label: '有人时自动开灯', desc: '走廊、卫生间', hue: 'peach', defaultChecked: true },
            { id: 's2', label: '开窗自动暂停空调', desc: '全屋门窗', hue: 'mint', defaultChecked: true },
            { id: 's3', label: '门铃推送截图', desc: '手机、电视', hue: 'sky', defaultChecked: true },
            { id: 's4', label: '夜间儿童锁', desc: '22:00 后锁定插座', hue: 'coral', defaultChecked: false },
          ]}
        />

        <QuickActionGridCard
          tone="white"
          label="快捷操作"
          actions={[
            { id: 'a1', label: '全屋关灯', icon: <Lamp size={16} />, hue: 'peach', onClick: () => toast({ title: '已关闭全屋灯光', status: 'info' }) },
            { id: 'a2', label: '新风强排', icon: <Fan size={16} />, hue: 'aqua', onClick: () => toast({ title: '新风强排已开启，15 分钟后关闭', status: 'normal' }) },
            { id: 'a3', label: '影院模式', icon: <Television size={16} />, hue: 'lilac', onClick: () => handleScene('movie') },
            { id: 'a4', label: '锁门', icon: <LockKey size={16} />, hue: 'mint', onClick: () => toast({ title: '入户门已反锁', status: 'normal' }) },
          ]}
        />

        <SwitchCard
          tone="peach"
          title="离家布防"
          description={securityArmed ? '已布防' : '已暂停'}
          checked={securityArmed}
          onCheckedChange={setSecurityArmed}
          icon={ShieldIcon}
          iconHue="peach"
        />

        <MetricCard
          tone="lemon"
          label="今日用电"
          value="8.6"
          unit="kWh"
        />

        <SwitchCard
          tone="white"
          title="夜间暖光"
          description={nightWarmth ? '18:00 起 3000K' : '已暂停'}
          checked={nightWarmth}
          onCheckedChange={setNightWarmth}
          icon={scene === 'sleep' ? MoonIcon : SunIcon}
          iconHue="lemon"
        />

        <WeatherForecastCard
          tone="white"
          location="未来五天"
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
          hue="aqua"
        />

        <CommandPaletteBarCard
          tone="ink"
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
