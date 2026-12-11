import * as React from 'react'
import { Check, Copy } from '@phosphor-icons/react'
import { Tile } from '@/components/ui/tile'
import { PRESS_CLASS } from '@/lib/motion'
import { getSocialPlatform, SocialPlatformBadge, type SocialPlatformId } from '@/lib/social'
import { alpha, TILE_THEMES, type TileTone, glass } from '@/lib/tokens'

function buildMatrix(seed: string): boolean[][] {
  let h = 2166136261
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  const size = 9
  const grid: boolean[][] = Array.from({ length: size }, () => Array(size).fill(false))
  const setFinder = (r0: number, c0: number) => {
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        grid[r0 + r][c0 + c] = !(r === 1 && c === 1)
      }
    }
  }
  setFinder(0, 0)
  setFinder(0, size - 3)
  setFinder(size - 3, 0)
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      const inFinder =
        (r < 3 && c < 3) || (r < 3 && c >= size - 3) || (r >= size - 3 && c < 3)
      if (inFinder) continue
      h = Math.imul(h ^ (r * 31 + c * 17), 16777619)
      grid[r][c] = (h >>> 0) % 5 !== 0 && (h >>> 0) % 2 === 0
    }
  }
  grid[4][4] = true
  return grid
}

export interface SocialQrCardProps {
  /** 社交平台预设（如 wechat、wechat-mp、xiaohongshu、bilibili、telegram 等） */
  platform?: SocialPlatformId
  /** 标题（默认取平台名 + 名片） */
  title?: string
  /** 账号 / 微信号 / 主页短链 */
  handle: string
  /** 账号下方的补充信息（可选） */
  hint?: string
  /** 自定义二维码图片 URL（不传时自动生成柔和点阵码） */
  qrImageSrc?: string
  /** 复制账号回调 */
  onCopy?: (handle: string) => void
  /** 卡片色调 */
  tone?: TileTone
}

export function SocialQrCard({
  platform = 'wechat',
  title,
  handle,
  hint,
  qrImageSrc,
  onCopy,
  tone = 'mint',
}: SocialQrCardProps) {
  const [copied, setCopied] = React.useState(false)
  const theme = TILE_THEMES[tone]
  const preset = getSocialPlatform(platform)
  const matrix = React.useMemo(() => buildMatrix(`${platform}:${handle}`), [platform, handle])

  // Resolved inside the `.light` plate below, so n0 / n900 are white / near-black in both themes.
  const qrPlateBg = theme.dark ? alpha('var(--glaze-n0)', 95) : 'var(--glaze-n0)'
  const qrDotColor = theme.dark ? 'var(--glaze-n900)' : theme.ink
  const btnBg = theme.dark
    ? alpha(theme.ink, 16)
    : theme.id === 'white'
      ? 'var(--glaze-n50)'
      : glass(0.72)

  const handleCopy = () => {
    navigator.clipboard?.writeText(handle).catch(() => {})
    setCopied(true)
    onCopy?.(handle)
    window.setTimeout(() => setCopied(false), 1600)
  }

  return (
    <Tile size="s" tone={tone} className="justify-between gap-3">
      <div className="flex items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2">
          <SocialPlatformBadge platform={platform} size="sm" />
          <span className="truncate text-[13px] font-bold">
            {title ?? `${preset.label}名片`}
          </span>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          aria-label="复制账号"
          className={`inline-flex h-7 shrink-0 cursor-pointer items-center gap-1 rounded-full px-2.5 text-[11px] font-semibold whitespace-nowrap glaze-focus ${PRESS_CLASS}`}
          style={{ backgroundColor: btnBg, color: theme.ink }}
        >
          {copied ? <Check size={12} weight="bold" /> : <Copy size={12} weight="bold" />}
          <span>{copied ? '已复制' : '复制'}</span>
        </button>
      </div>

      <div className="flex items-center gap-3.5">
        <div
          // QR codes need a white plate with dark modules in both themes.
          className="light flex h-20 w-20 shrink-0 items-center justify-center rounded-inner p-2"
          style={{ backgroundColor: qrPlateBg }}
        >
          {qrImageSrc ? (
            <img src={qrImageSrc} alt={`${preset.label} QR`} className="h-full w-full rounded-sm object-contain" />
          ) : (
            <svg viewBox="0 0 90 90" className="h-full w-full" aria-hidden="true">
              {matrix.map((row, r) =>
                row.map((on, c) =>
                  on ? (
                    <rect
                      key={`${r}-${c}`}
                      x={c * 10 + 1}
                      y={r * 10 + 1}
                      width={8}
                      height={8}
                      rx={2.5}
                      fill={qrDotColor}
                    />
                  ) : null,
                ),
              )}
            </svg>
          )}
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <span className="truncate font-glaze-mono text-[13px] font-bold" style={{ color: theme.ink }}>
            {handle}
          </span>
          {hint && (
            <span className="line-clamp-2 text-[11.5px] leading-snug" style={{ color: theme.soft }}>
              {hint}
            </span>
          )}
        </div>
      </div>
    </Tile>
  )
}
