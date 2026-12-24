import { SocialAudienceTrendCard } from '@/components/cards/social-audience-trend-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <SocialAudienceTrendCard
    title="全网涨粉趋势"
    tone="white"
    channels={[
      {
        id: 'all',
        platform: 'website',
        label: '全网',
        totalFollowers: '312.6K',
        delta: '+18.4K / 30 天',
        engagementRate: '6.8%',
        dailyAvg: '+614',
        hue: 'periwinkle',
        data: [
          { date: '11/01', followers: 294200 },
          { date: '11/06', followers: 297800 },
          { date: '11/11', followers: 301500 },
          { date: '11/16', followers: 304900 },
          { date: '11/21', followers: 308700 },
          { date: '11/26', followers: 312600 },
        ],
      },
      {
        id: 'bili',
        platform: 'bilibili',
        totalFollowers: '92.4K',
        delta: '+7.6K',
        engagementRate: '8.4%',
        dailyAvg: '+253',
        data: [
          { date: '11/01', followers: 84800 },
          { date: '11/06', followers: 86100 },
          { date: '11/11', followers: 87900 },
          { date: '11/16', followers: 89200 },
          { date: '11/21', followers: 91000 },
          { date: '11/26', followers: 92400 },
        ],
      },
      {
        id: 'xhs',
        platform: 'xiaohongshu',
        totalFollowers: '68.5K',
        delta: '+6.2K',
        engagementRate: '9.1%',
        dailyAvg: '+206',
        data: [
          { date: '11/01', followers: 62300 },
          { date: '11/06', followers: 63400 },
          { date: '11/11', followers: 65100 },
          { date: '11/16', followers: 66200 },
          { date: '11/21', followers: 67300 },
          { date: '11/26', followers: 68500 },
        ],
      },
      {
        id: 'x',
        platform: 'x',
        totalFollowers: '49.6K',
        delta: '+2.4K',
        engagementRate: '4.5%',
        dailyAvg: '+80',
        data: [
          { date: '11/01', followers: 47200 },
          { date: '11/06', followers: 47600 },
          { date: '11/11', followers: 48100 },
          { date: '11/16', followers: 48600 },
          { date: '11/21', followers: 49100 },
          { date: '11/26', followers: 49600 },
        ],
      },
    ]}
  />
)

export default preview
