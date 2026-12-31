import * as React from 'react'
import { ArrowUpIcon, DownloadSimpleIcon, ShuffleIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { AiSuggestion, AiSuggestions } from '@/components/ui/ai-suggestions'
import { Button } from '@/components/ui/button'
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input'
import { Skeleton } from '@/components/ui/skeleton'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { TILE_THEMES } from '@/lib/tokens'

export interface AiImageVariationsCardProps extends CardTileProps<'t' | 'l'> {
  /** Prompt the images were made from */
  prompt: string
  /** Generated candidates */
  images: GeneratedImage[]
  /** Id of the image shown large at first */
  defaultImage?: string
  /** Ready-made changes offered as chips */
  suggestions?: string[]
  /** Covers the images while new ones are being generated */
  generating?: boolean
  /** Called with the picked image and the change that was asked for */
  onRefine?: (image: GeneratedImage, change: string) => void
  /** Called with the picked image when similar ones are wanted */
  onVary?: (image: GeneratedImage) => void
  /** Called with the picked image when it is downloaded */
  onDownload?: (image: GeneratedImage) => void
}

export interface GeneratedImage {
  id: string
  src: string
  alt: string
}

export function AiImageVariationsCard({
  prompt,
  images,
  defaultImage,
  suggestions = [],
  generating = false,
  onRefine,
  onVary,
  onDownload,
  size = 'l',
  tone = 'white',
  className,
  ...props
}: AiImageVariationsCardProps) {
  const theme = TILE_THEMES[tone]
  const [picked, setPicked] = React.useState(defaultImage ?? images[0]?.id)
  const [change, setChange] = React.useState('')
  const image = images.find((i) => i.id === picked) ?? images[0]

  const refine = (text: string) => {
    if (!text.trim() || generating) return
    setChange('')
    onRefine?.(image, text.trim())
  }

  return (
    <Tile size={size} tone={tone} data-slot="ai-image-variations-card" className={cn('@container gap-4', className)} {...props}>
      <p className="m-0 line-clamp-2 text-sm">{prompt}</p>

      <div className="flex min-h-0 flex-1 flex-col gap-2 @sm:flex-row">
        <div className="relative min-h-44 min-w-0 flex-1 @sm:min-h-60 overflow-hidden rounded-inner">
          <img src={image.src} alt={image.alt} className="absolute inset-0 size-full object-cover" />
          {generating && <Skeleton className="absolute inset-0 rounded-none" />}
          {!generating && (
            <span className="glaze-on-dark absolute end-3 bottom-3 flex gap-2">
              <Button size="icon" variant="dark-surface" className="bg-glaze-ink/70 hover:bg-glaze-ink/85" aria-label="生成相似图片" onClick={() => onVary?.(image)}>
                <ShuffleIcon size={18} />
              </Button>
              <Button size="icon" variant="dark-surface" className="bg-glaze-ink/70 hover:bg-glaze-ink/85" aria-label="下载" onClick={() => onDownload?.(image)}>
                <DownloadSimpleIcon size={18} />
              </Button>
            </span>
          )}
        </div>
        <div className="flex h-12 shrink-0 gap-2 @sm:h-auto @sm:w-20 @sm:flex-col">
          {images.map((i) => (
            <button
              key={i.id}
              type="button"
              aria-label={i.alt}
              aria-pressed={i.id === image.id}
              disabled={generating}
              onClick={() => setPicked(i.id)}
              className="relative min-h-0 flex-1 cursor-pointer overflow-hidden rounded-control outline-none focus-visible:ring-2 focus-visible:ring-glaze-accent-500 aria-pressed:ring-2 aria-pressed:ring-(--tile-ink) aria-pressed:ring-offset-2 aria-pressed:ring-offset-(--tile-bg)"
            >
              {generating ? <Skeleton className="absolute inset-0 rounded-none" /> : <img src={i.src} alt="" className="absolute inset-0 size-full object-cover" />}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-2.5">
        {suggestions.length > 0 && (
          <AiSuggestions>
            {suggestions.map((text) => (
              <AiSuggestion key={text} suggestion={text} disabled={generating} onSelect={refine} className="bg-(--tile-track)/70 hover:bg-(--tile-track) disabled:opacity-50" />
            ))}
          </AiSuggestions>
        )}
        <InputGroup surface={theme.id === 'white' ? 'soft' : 'white'}>
          <InputGroupInput
            aria-label="修改要求"
            placeholder="想怎么改？"
            value={change}
            onChange={(event) => setChange(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter' && !event.nativeEvent.isComposing) refine(change)
            }}
          />
          <InputGroupAddon align="inline-end">
            <Button size="icon" className="-me-2 size-8" aria-label="发送" disabled={!change.trim() || generating} onClick={() => refine(change)}>
              <ArrowUpIcon size={16} weight="bold" />
            </Button>
          </InputGroupAddon>
        </InputGroup>
      </div>
    </Tile>
  )
}
