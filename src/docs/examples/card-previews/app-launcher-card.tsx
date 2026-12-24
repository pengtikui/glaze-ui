import ActivityIcon from 'kubai-icons-react/icons/activity'
import CodeIcon from 'kubai-icons-react/icons/code'
import FileTextIcon from 'kubai-icons-react/icons/file-text'
import ImagesIcon from 'kubai-icons-react/icons/images'
import KanbanIcon from 'kubai-icons-react/icons/kanban'
import PenToolIcon from 'kubai-icons-react/icons/pen-tool'
import ShieldIcon from 'kubai-icons-react/icons/shield'
import TerminalIcon from 'kubai-icons-react/icons/terminal'
import { AppLauncherCard } from '@/components/cards/app-launcher-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <AppLauncherCard
                  tone="white"
                  title="常用应用"
                  summary="8 个"
                  apps={[
                    { id: '1', name: '文档', icon: <FileTextIcon />, hue: 'sky' },
                    { id: '2', name: '代码', icon: <CodeIcon />, hue: 'periwinkle' },
                    { id: '3', name: '看板', icon: <KanbanIcon />, hue: 'mint' },
                    { id: '4', name: '监控', icon: <ActivityIcon />, hue: 'peach', count: 2 },
                    { id: '5', name: '设计', icon: <PenToolIcon />, hue: 'lilac' },
                    { id: '6', name: '相册', icon: <ImagesIcon />, hue: 'rose' },
                    { id: '7', name: '终端', icon: <TerminalIcon />, hue: 'aqua' },
                    { id: '8', name: '安全', icon: <ShieldIcon />, hue: 'lemon' },
                  ]}
                />
)

export default preview
