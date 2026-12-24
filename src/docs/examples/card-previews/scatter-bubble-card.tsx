import { ScatterBubbleCard } from '@/components/cards/scatter-bubble-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <ScatterBubbleCard
                  tone="white"
                  title="节点延迟与吞吐"
                  subtitle="气泡大小：并发连接数"
                  badge="6 个节点"
                  xKey="latency"
                  yKey="qps"
                  zKey="size"
                  xLabel="延迟"
                  yLabel="吞吐"
                  xUnit="ms"
                  yUnit=" req/s"
                  series={[
                    {
                      name: '主集群',
                      hue: 'periwinkle',
                      data: [
                        { latency: 12, qps: 1800, size: 200 },
                        { latency: 17, qps: 2700, size: 280 },
                        { latency: 23, qps: 3600, size: 350 },
                      ],
                    },
                    {
                      name: '灰度',
                      hue: 'aqua',
                      data: [
                        { latency: 10, qps: 2200, size: 220 },
                        { latency: 15, qps: 3400, size: 310 },
                        { latency: 19, qps: 4250, size: 380 },
                      ],
                    },
                  ]}
                />
)

export default preview
