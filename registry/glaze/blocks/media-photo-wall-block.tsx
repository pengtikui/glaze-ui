import * as React from 'react'
import { Check, CheckSquare, DownloadSimple, Heart, Trash } from '@phosphor-icons/react'
import { cn } from 'cn'
import {
  ActionBar,
  ActionBarActions,
  ActionBarCount,
  ActionBarDismiss,
} from '@/components/ui/action-bar'
import { AspectRatio } from '@/components/ui/aspect-ratio'
import { Button } from '@/components/ui/button'
import { Lightbox, LightboxTrigger } from '@/components/ui/lightbox'
import { useToast } from '@/components/ui/toast'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { SCENES } from '@/lib/scenes'

export interface MediaPhotoWallBlockProps extends Omit<React.ComponentProps<'section'>, 'title'> {
  title?: string
  photos?: MediaPhoto[]
  /** Called with the photo IDs when Download is clicked in selection mode */
  onDownload?: (ids: string[]) => void
  /** Called with the photo IDs when photos are removed */
  onRemove?: (ids: string[]) => void
}

export interface MediaPhoto {
  id: string
  src: string
  alt: string
  /** Album the photo is filtered by */
  album: string
  /** Shown on hover and below the enlarged photo */
  caption: string
  /** Width divided by height in the wall */
  ratio: number
  favorite?: boolean
}

const DEFAULT_PHOTOS: MediaPhoto[] = [
  { id: 'dawn', src: SCENES.dawn, alt: '日出时的群山', album: '山', caption: '莫干山，5:40', ratio: 3 / 4, favorite: true },
  { id: 'coffee', src: SCENES.coffee, alt: '一杯拿铁', album: '吃喝', caption: '下山第一杯', ratio: 1 },
  { id: 'lake', src: SCENES.lake, alt: '湖上的帆船', album: '水边', caption: '太湖，风力 3 级', ratio: 3 / 2, favorite: true },
  { id: 'cabin', src: SCENES.cabin, alt: '林间木屋', album: '山', caption: '住了两晚的木屋', ratio: 4 / 5 },
  { id: 'noodles', src: SCENES.noodles, alt: '一碗汤面', album: '吃喝', caption: '车站对面的面馆', ratio: 4 / 3 },
  { id: 'night', src: SCENES.night, alt: '星空下的帐篷', album: '山', caption: '营地，没有路灯', ratio: 2 / 3 },
  { id: 'field', src: SCENES.field, alt: '成排的花田', album: '路上', caption: '国道边的花田', ratio: 5 / 4 },
  { id: 'cake', src: SCENES.cake, alt: '草莓蛋糕', album: '吃喝', caption: '阿宁生日', ratio: 1 },
  { id: 'snow', src: SCENES.snow, alt: '雪山与缆车', album: '山', caption: '缆车上往下看', ratio: 3 / 4 },
  { id: 'city', src: SCENES.city, alt: '傍晚的城市', album: '路上', caption: '到家，18:20', ratio: 16 / 9, favorite: true },
  { id: 'forest', src: SCENES.forest, alt: '雾里的松林', album: '山', caption: '下山路', ratio: 5 / 6 },
  { id: 'dunes', src: SCENES.dunes, alt: '沙丘', album: '路上', caption: '返程经过', ratio: 7 / 4 },
]

const ALL = 'all'
const FAVORITES = 'favorites'

export function MediaPhotoWallBlock({
  title = '秋天，往南走',
  photos: initialPhotos = DEFAULT_PHOTOS,
  onDownload,
  onRemove,
  className,
  ...props
}: MediaPhotoWallBlockProps) {
  const toast = useToast()
  const [photos, setPhotos] = React.useState(initialPhotos)
  const [filter, setFilter] = React.useState(ALL)
  const [selecting, setSelecting] = React.useState(false)
  const [selected, setSelected] = React.useState<string[]>([])

  const albums = [...new Set(initialPhotos.map((photo) => photo.album))]
  const shown = photos.filter((photo) =>
    filter === ALL ? true : filter === FAVORITES ? photo.favorite : photo.album === filter,
  )

  const stopSelecting = () => {
    setSelecting(false)
    setSelected([])
  }

  const toggle = (id: string) =>
    setSelected((ids) => (ids.includes(id) ? ids.filter((other) => other !== id) : [...ids, id]))

  const favorite = () => {
    setPhotos((all) => all.map((photo) => (selected.includes(photo.id) ? { ...photo, favorite: true } : photo)))
    toast({ title: `已收藏 ${selected.length} 张`, status: 'normal' })
    stopSelecting()
  }

  const remove = () => {
    setPhotos((all) => all.filter((photo) => !selected.includes(photo.id)))
    onRemove?.(selected)
    toast({ title: `已删除 ${selected.length} 张`, status: 'normal' })
    stopSelecting()
  }

  const download = () => {
    onDownload?.(selected)
    toast({ title: `正在下载 ${selected.length} 张`, status: 'info' })
    stopSelecting()
  }

  return (
    <section
      data-slot="media-photo-wall-block"
      className={cn('relative flex w-full flex-col gap-6 text-glaze-n900', className)}
      {...props}
    >
      <header className="flex flex-col gap-5">
        <div className="flex items-end justify-between gap-4">
          <h2 className="m-0 font-glaze-display text-4xl font-semibold tracking-tight">{title}</h2>
          <Button
            variant={selecting ? 'primary' : 'secondary'}
            aria-pressed={selecting}
            onClick={() => (selecting ? stopSelecting() : setSelecting(true))}
          >
            <CheckSquare size={16} weight="bold" />
            {selecting ? '完成' : '选择'}
          </Button>
        </div>
        <ToggleGroup
          aria-label="相册"
          value={[filter]}
          onValueChange={(next) => {
            setFilter(String(next[0] ?? ALL))
            setSelected([])
          }}
          className="flex-wrap self-start rounded-tile bg-transparent p-0"
        >
          <ToggleGroupItem value={ALL}>全部 {photos.length}</ToggleGroupItem>
          <ToggleGroupItem value={FAVORITES} aria-label="收藏">
            <Heart size={16} weight="fill" />
          </ToggleGroupItem>
          {albums.map((album) => (
            <ToggleGroupItem key={album} value={album}>
              {album}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </header>

      {shown.length === 0 && <p className="m-0 py-20 text-center text-base text-glaze-n600">这里还没有照片</p>}

      <Lightbox loop>
        <div className="columns-2 gap-3 sm:gap-4 md:columns-3 xl:columns-4">
          {shown.map((photo) => {
            const checked = selected.includes(photo.id)
            const picture = (
              <AspectRatio ratio={photo.ratio}>
                <img src={photo.src} alt={photo.alt} className="size-full object-cover" />
              </AspectRatio>
            )
            return (
              <figure key={photo.id} className="group relative m-0 mb-3 break-inside-avoid overflow-hidden rounded-tile sm:mb-4">
                {selecting ? (
                  <button
                    type="button"
                    aria-pressed={checked}
                    onClick={() => toggle(photo.id)}
                    className="block w-full cursor-pointer rounded-tile border-0 bg-transparent p-0 outline-none focus-visible:ring-4 focus-visible:ring-glaze-accent-500 focus-visible:ring-inset"
                  >
                    {picture}
                    <span
                      aria-hidden="true"
                      className={cn(
                        'pointer-events-none absolute inset-0 rounded-tile ring-inset transition-shadow duration-150',
                        checked && 'bg-glaze-accent-500/25 ring-4 ring-glaze-accent-500',
                      )}
                    />
                    <span
                      aria-hidden="true"
                      className={cn(
                        'absolute top-3 left-3 flex size-7 items-center justify-center rounded-full',
                        checked ? 'bg-glaze-accent-500 text-glaze-on-accent' : 'bg-glaze-scrim ring-2 ring-glaze-on-accent ring-inset',
                      )}
                    >
                      {checked && <Check size={16} weight="bold" />}
                    </span>
                  </button>
                ) : (
                  <LightboxTrigger href={photo.src} caption={photo.caption} data-width={900} data-height={600} className="rounded-tile">
                    {picture}
                  </LightboxTrigger>
                )}
                {photo.favorite && (
                  <span className="glaze-on-dark pointer-events-none absolute top-3 right-3 flex size-7 items-center justify-center rounded-full bg-glaze-ink/60 text-glaze-n0">
                    <Heart size={15} weight="fill" aria-label="已收藏" />
                  </span>
                )}
                <figcaption className="glaze-on-dark pointer-events-none absolute inset-x-0 bottom-0 bg-linear-to-t from-glaze-ink/85 to-transparent px-4 pt-10 pb-3 text-sm font-medium text-glaze-n0 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-has-focus-visible:opacity-100">
                  {photo.caption}
                </figcaption>
              </figure>
            )
          })}
        </div>
      </Lightbox>

      <ActionBar open={selected.length > 0} scope="container">
        <ActionBarCount count={selected.length}>已选照片</ActionBarCount>
        <ActionBarActions>
          <Button size="icon" variant="dark-surface" aria-label="收藏" className="size-9" onClick={favorite}>
            <Heart size={16} weight="bold" />
          </Button>
          <Button size="icon" variant="dark-surface" aria-label="下载" className="size-9" onClick={download}>
            <DownloadSimple size={16} weight="bold" />
          </Button>
          <Button size="icon" variant="dark-surface" aria-label="删除" className="size-9" onClick={remove}>
            <Trash size={16} weight="bold" />
          </Button>
          <ActionBarDismiss onClick={stopSelecting} />
        </ActionBarActions>
      </ActionBar>
    </section>
  )
}
