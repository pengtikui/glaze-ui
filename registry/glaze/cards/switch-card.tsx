import * as React from 'react'
import RotateCwIcon from 'kubai-icons-react/icons/rotate-cw'
import { FeatureIcon } from '@/components/ui/feature-icon'
import { Switch } from '@/components/ui/switch'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { TILE_THEMES, type Hue, type TileTone } from '@/lib/tokens'

export interface SwitchCardProps extends CardTileProps<'s'> {
  /** Name of the setting, also the accessible label of the switch */
  title: string
  /** Line under the name */
  description: string
  /** Whether the switch is on, for controlled use */
  checked?: boolean
  /** Whether the switch is on at first, for uncontrolled use */
  defaultChecked?: boolean
  /** Called with the new state when the switch is toggled */
  onCheckedChange?: (checked: boolean) => void
  /** Icon above the text; a rotate icon when omitted */
  icon?: React.ReactNode
  /** Color of the icon and the switch */
  iconHue?: Hue
  /** Card background */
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
        <FeatureIcon hue={iconHue} surface="tinted">{icon ?? <RotateCwIcon />}</FeatureIcon>
        <Switch
          hue={iconHue}
          checked={checked}
          defaultChecked={defaultChecked}
          onCheckedChange={onCheckedChange}
          aria-label={title}
        />
      </span>
      <span className="flex flex-col gap-0.5">
        <span className="text-base font-semibold">{title}</span>
        <span className="text-sm" style={{ color: theme.soft }}>
          {description}
        </span>
      </span>
    </Tile>
  )
}
