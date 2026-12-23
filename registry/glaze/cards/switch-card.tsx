import { ArrowClockwiseIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { FeatureIcon, type FeatureIconProps } from '@/components/ui/feature-icon'
import { Switch } from '@/components/ui/switch'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { TILE_THEMES, type Hue, type TileTone } from '@/lib/tokens'

export interface SwitchCardProps extends CardTileProps {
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
  size = 's',
  className,
  ...props
}: SwitchCardProps) {
  const theme = TILE_THEMES[tone]
  return (
    <Tile size={size} tone={tone} data-slot="switch-card" className={className} {...props}>
      <span className="flex items-start justify-between">
        <FeatureIcon icon={icon ?? <ArrowClockwiseIcon weight="duotone" />} hue={iconHue} surface="tinted" />
        <Switch
          hue={iconHue}
          checked={checked}
          defaultChecked={defaultChecked}
          onCheckedChange={onCheckedChange}
          aria-label={title}
        />
      </span>
      <span className="flex flex-col gap-0.5">
        <span className="text-[17px] font-bold">{title}</span>
        <span className="text-[14px]" style={{ color: theme.soft }}>
          {description}
        </span>
      </span>
    </Tile>
  )
}
