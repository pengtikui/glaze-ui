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

export interface AiGuardrailCardProps extends CardTileProps {
  /** 拦截事件标题 */
  title: string
  /** 触发原因或规则说明 */
  description: string
  /** 拦截类型：policy 策略拦截、injection 注入告警、pii 隐私脱敏 */
  kind?: AiGuardrailKind
  /** 命中的策略或规则标识 */
  ruleName?: string
  /** 脱敏字段分类标签 */
  redactedLabel?: string
  /** 脱敏片段前的原文内容 */
  excerptBefore?: string
  /** 需要脱敏遮蔽的敏感原文 */
  excerptSecret?: string
  /** 脱敏片段后的原文内容 */
  excerptAfter?: string
  /** 点击放行时回调 */
  onAllow?: () => void
  /** 点击维持拦截时回调 */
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
                  className="rounded-full px-2 py-0.5 font-glaze-mono text-[11px] font-semibold"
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
