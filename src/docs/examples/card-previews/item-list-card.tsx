import { Broadcast, Cpu, HardDrives, Pulse } from '@phosphor-icons/react'
import { ItemListCard } from '@/components/cards/item-list-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <ItemListCard
                  tone="white"
                  title="核心服务"
                  summary="4 个"
                  rows={[
                    { mark: <Broadcast size={16} />, hue: 'sky', name: 'API 网关集群', subtitle: '12 实例运行中', value: '12 ms', status: 'normal' },
                    { mark: <HardDrives size={16} />, hue: 'mint', name: '主数据库集群', subtitle: '主从同步正常', value: '4 ms', status: 'normal' },
                    { mark: <Cpu size={16} />, hue: 'peach', name: '图像转码队列', subtitle: '堆积 18 项任务', value: '78%', status: 'warning' },
                    { mark: <Pulse size={16} />, hue: 'lilac', name: '推送服务', subtitle: '长连接在线', value: '4.2k', status: 'info' },
                  ]}
                />
)

export default preview
