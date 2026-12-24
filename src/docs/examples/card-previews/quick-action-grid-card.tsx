import { LampIcon, LockKeyIcon, ShieldCheckIcon, TelevisionIcon } from '@phosphor-icons/react'
import { QuickActionGridCard } from '@/components/cards/quick-action-grid-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <QuickActionGridCard
                  tone="white"
                  label="快捷操作"
                  actions={[
                    { id: '1', label: '灯光', icon: <LampIcon size={14} />, hue: 'peach' },
                    { id: '2', label: '门锁', icon: <LockKeyIcon size={14} />, hue: 'mint' },
                    { id: '3', label: '影院', icon: <TelevisionIcon size={14} />, hue: 'lilac' },
                    { id: '4', label: '布防', icon: <ShieldCheckIcon size={14} />, hue: 'sky' },
                  ]}
                />
)

export default preview
