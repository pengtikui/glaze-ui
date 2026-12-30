import { PronunciationCard } from '@/components/cards/pronunciation-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = ({ toast }) => (
  <PronunciationCard
    words={[
      { text: 'Could', score: 92, phonetic: '/kʊd/' },
      { text: 'you', score: 96, phonetic: '/juː/' },
      { text: 'recommend', score: 74, phonetic: '/ˌrekəˈmend/', tip: '重音在最后一个音节' },
      { text: 'a', score: 98, phonetic: '/ə/' },
      { text: 'comfortable', score: 48, phonetic: '/ˈkʌmftəbl/', tip: '中间的 or 不发音' },
      { text: 'hotel', score: 88, phonetic: '/həʊˈtel/' },
      { text: 'nearby?', score: 81, phonetic: '/ˌnɪəˈbaɪ/', tip: '句尾语调上扬' },
    ]}
    onListen={(word) => toast({ title: `播放 ${word.text}`, status: 'info' })}
    onRetry={() => toast({ title: '开始录音', status: 'info' })}
  />
)

export default preview
