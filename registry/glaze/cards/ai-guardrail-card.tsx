import * as React from 'react'
import { cn } from 'cn'
import {
  AiGuardrail,
  AiGuardrailActions,
  AiGuardrailDescription,
  AiGuardrailExcerpt,
  AiGuardrailHeader,
  AiGuardrailTitle,
  AiRedactedText,
  type AiGuardrailKind,
} from '@/components/ui/ai-guardrail'
import { Button } from '@/components/ui/button'
import { StatusPill } from '@/components/ui/status-pill'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { HUE_PALETTES, TILE_THEMES, alpha, type Hue } from '@/lib/tokens'

export interface AiGuardrailCardProps extends CardTileProps<'w' | 't' | 'f'> {
  /** Blocked event title */
  title: string
  /** Trigger reason or rule description */
  description: string
  /** Block type: policy (policy block), injection (injection alert), pii (PII redaction) */
  kind?: AiGuardrailKind
  /** ID of the matched policy or rule */
  ruleName?: string
  /** Category label of the redacted field */
  redactedLabel?: string
  /** Original text before the redacted span */
  excerptBefore?: string
  /** Sensitive original text to mask */
  excerptSecret?: string
  /** Original text after the redacted span */
  excerptAfter?: string
  /** Called when Allow is clicked */
  onAllow?: () => void
  /** Called when Keep blocked is clicked */
  onBlock?: () => void
}

const KIND_HUE: Record<AiGuardrailKind, Hue> = {
  policy: 'coral',
  injection: 'rose',
  pii: 'peach',
}

export function AiGuardrailCard({
  title,
  description,
  kind = 'policy',
  ruleName,
  redactedLabel = '敏感信息',
  excerptBefore,
  excerptSecret,
  excerptAfter,
  onAllow,
  onBlock,
  size = 'w',
  tone = 'white',
  className,
  ...props
}: AiGuardrailCardProps) {
  const theme = TILE_THEMES[tone]
  const [decision, setDecision] = React.useState<'pending' | 'allowed' | 'blocked'>('pending')
  const palette = HUE_PALETTES[KIND_HUE[kind]]
  const hasExcerpt = Boolean(excerptBefore || excerptSecret || excerptAfter)

  const handleAllow = () => {
    setDecision('allowed')
    onAllow?.()
  }

  const handleBlock = () => {
    setDecision('blocked')
    onBlock?.()
  }

  return (
    <Tile
      size={size}
      tone={tone}
      data-slot="ai-guardrail-card"
      className={cn('justify-between gap-2 p-5', className)}
      {...props}
    >
      <AiGuardrail kind={kind} className="flex-1 justify-between">
        <div className="flex flex-col gap-2.5">
          <AiGuardrailHeader>
            <div className="flex flex-wrap items-center gap-2">
              <AiGuardrailTitle>{title}</AiGuardrailTitle>
              {ruleName && (
                <span
                  className="rounded-full px-2 py-0.5 font-glaze-mono text-2xs font-medium"
                  style={{
                    backgroundColor: alpha(palette[900], 10),
                    color: palette[700],
                  }}
                >
                  {ruleName}
                </span>
              )}
            </div>
            <AiGuardrailDescription>{description}</AiGuardrailDescription>
          </AiGuardrailHeader>

          {hasExcerpt && (
            <AiGuardrailExcerpt>
              {excerptBefore}
              {excerptSecret && (
                <AiRedactedText label={redactedLabel} revealable className="mx-1">
                  {excerptSecret}
                </AiRedactedText>
              )}
              {excerptAfter}
            </AiGuardrailExcerpt>
          )}
        </div>

        <AiGuardrailActions>
          {decision === 'pending' ? (
            <>
              <Button variant="ghost" size="sm" onClick={handleAllow}>
                放行
              </Button>
              <Button variant="danger" size="sm" onClick={handleBlock}>
                维持拦截
              </Button>
            </>
          ) : (
            <>
              <StatusPill status={decision === 'allowed' ? 'normal' : 'error'} size="sm">
                {decision === 'allowed' ? '已放行' : '已拦截'}
              </StatusPill>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setDecision('pending')}
                style={{ color: theme.dark ? palette[700] : undefined }}
              >
                撤销
              </Button>
            </>
          )}
        </AiGuardrailActions>
      </AiGuardrail>
    </Tile>
  )
}
