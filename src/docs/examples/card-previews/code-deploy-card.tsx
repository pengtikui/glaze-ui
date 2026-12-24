import { CodeDeployCard } from '@/components/cards/code-deploy-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <CodeDeployCard
                  tone="white"
                  repo="web-console"
                  branch="main"
                  commit="f48d29a"
                  duration="34s"
                  status="normal"
                />
)

export default preview
