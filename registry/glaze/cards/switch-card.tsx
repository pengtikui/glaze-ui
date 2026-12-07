import { RotateCw } from 'kubai-icons-react/duotone'
import { FeatureIcon, type FeatureIconProps } from '@/components/ui/feature-icon'
import { Switch } from '@/components/ui/switch'
import { Tile } from '@/components/ui/tile'
import { TILE_THEMES, type Hue, type TileTone } from '@/lib/tokens'

export interface SwitchCardProps {
  title: string
  description: string
  checked?: boolean
  defaultChecked?: boolean
  onCheckedChange?: (checked: boolean) => void
  icon?: FeatureIconProps['icon']
  iconHue?: Hue
  tone?: TileTone
}

export function SwitchCard({
  title,
  description,
  checked,
  defaultChecked = true,
  onCheckedChange,
  icon,
  iconHue = 'mint',
  tone = 'white',
}: SwitchCardProps) {
  const theme = TILE_THEMES[tone]
  return (
    <Tile size="s" tone={tone}>
      <span className="flex items-start justify-between">
        <FeatureIcon icon={icon ?? RotateCw} hue={iconHue} surface="tinted" />
        <Switch
          hue={iconHue}
          checked={checked}
          defaultChecked={defaultChecked}
          onCheckedChange={onCheckedChange}
          aria-label={title}
        />
      </span>
      <span className="flex flex-col gap-0.5">
        <span className="text-[18px] font-bold">{title}</span>
        <span className="text-[13px]" style={{ color: theme.soft }}>
          {description}
        </span>
      </span>
    </Tile>
  )
}
