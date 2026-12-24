import { AirplaneTiltIcon, BedIcon, ForkKnifeIcon, MapPinIcon, PersonSimpleWalkIcon, TrainIcon } from '@phosphor-icons/react'
import { TripItineraryCard } from '@/components/cards/trip-itinerary-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <TripItineraryCard
    title="京都三日"
    subtitle="11 月 20–22 日 · 2 人"
    days={[
      {
        label: '周五',
        stops: [
          { time: '09:20', title: '浦东 → 关西', detail: 'MU515 · T1 登机口 24', icon: <AirplaneTiltIcon size={20} weight="fill" />, hue: 'sky' },
          { time: '14:10', title: '特快 Haruka', detail: '关西机场 → 京都 · 5 车 12A', icon: <TrainIcon size={20} weight="fill" />, hue: 'lilac' },
          { time: '15:40', title: '入住 四条町屋', detail: '下京区 · 自助办理', icon: <BedIcon size={20} weight="fill" />, hue: 'peach' },
          { time: '18:30', title: '锦市场晚餐', detail: '已订 2 位', icon: <ForkKnifeIcon size={20} weight="fill" />, hue: 'coral' },
          { time: '20:30', title: '鸭川散步', detail: '回住处 12 分钟', icon: <PersonSimpleWalkIcon size={20} weight="fill" />, hue: 'aqua' },
        ],
      },
      {
        label: '周六',
        stops: [
          { time: '08:00', title: '清水寺', detail: '早上人少', icon: <MapPinIcon size={20} weight="fill" />, hue: 'mint' },
          { time: '11:30', title: '二年坂散步', icon: <PersonSimpleWalkIcon size={20} weight="fill" />, hue: 'aqua' },
          { time: '17:00', title: '东福寺红叶', detail: '闭园 18:30', icon: <MapPinIcon size={20} weight="fill" />, hue: 'coral' },
        ],
      },
      {
        label: '周日',
        stops: [
          { time: '09:30', title: '岚山竹林', icon: <MapPinIcon size={20} weight="fill" />, hue: 'mint' },
          { time: '13:00', title: '退房取行李', icon: <BedIcon size={20} weight="fill" />, hue: 'peach' },
          { time: '18:45', title: '关西 → 浦东', detail: 'MU516 · 起飞前 2 小时到', icon: <AirplaneTiltIcon size={20} weight="fill" />, hue: 'sky' },
        ],
      },
    ]}
  />
)

export default preview
