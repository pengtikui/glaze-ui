import { BroadcastIcon, HardDrivesIcon, HouseIcon, StackIcon } from '@phosphor-icons/react'
import { HierarchyCard } from '@/components/cards/hierarchy-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <HierarchyCard
                  tone="white"
                  rootTitle="Platform Core"
                  rootSubtitle="4 区域多活 · 142 Pods"
                  rootIcon={<HouseIcon size={18} />}
                  groups={[
                    {
                      mark: <BroadcastIcon size={16} />,
                      hue: 'aqua',
                      name: '接入层',
                      meta: 'Edge',
                      status: 'normal',
                      statusLabel: '在线',
                      children: [{ name: 'HTTP/3 网关', tag: 'Edge', tagHue: 'aqua', meta: '18 节点', status: 'normal' }],
                    },
                    {
                      mark: <StackIcon size={16} />,
                      hue: 'periwinkle',
                      name: '服务层',
                      meta: 'Mesh',
                      status: 'normal',
                      statusLabel: '健康',
                      children: [{ name: '业务集群', tag: 'K8s', tagHue: 'periwinkle', meta: '142 Pods', status: 'normal' }],
                    },
                    {
                      mark: <HardDrivesIcon size={16} />,
                      hue: 'mint',
                      name: '存储层',
                      meta: 'Data',
                      status: 'normal',
                      statusLabel: '同步中',
                      children: [{ name: '分布式主从库', tag: 'PG', tagHue: 'mint', meta: '延迟 0 ms', status: 'normal' }],
                    },
                  ]}
                />
)

export default preview
