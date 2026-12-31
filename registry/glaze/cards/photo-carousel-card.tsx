import { cn } from 'cn'
import { Carousel, CarouselContent, CarouselIndicators, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel'
import { Lightbox, LightboxTrigger } from '@/components/ui/lightbox'
import { Tile, type CardTileProps } from '@/components/ui/tile'

export interface PhotoCarouselCardProps extends Omit<CardTileProps<'s' | 'w' | 't' | 'l'>, 'tone'> {
  /** Album name */
  title: string
  /** Place or date below the name */
  meta?: string
  /** Slides in order; alt must be unique */
  photos: CarouselPhoto[]
}

export interface CarouselPhoto {
  src: string
  alt: string
  caption?: string
}

/** Pictures run edge to edge; swipe to browse, click to enlarge. */
export function PhotoCarouselCard({ title, meta, photos, size = 'l', className, ...props }: PhotoCarouselCardProps) {
  return (
    <Tile size={size} tone="ink" data-slot="photo-carousel-card" className={cn('border-0 p-0', className)} {...props}>
      <Lightbox loop>
        <Carousel aria-label={title} opts={{ loop: true }} className="absolute inset-0 gap-0 [&_[data-slot=carousel-content]]:h-full [&_[data-slot=carousel-viewport]]:h-full">
          <CarouselContent className="ms-0">
            {photos.map((photo) => (
              <CarouselItem key={photo.alt} className="ps-0">
                <LightboxTrigger href={photo.src} caption={photo.caption ?? photo.alt} className="size-full rounded-none focus-visible:ring-inset">
                  <img src={photo.src} alt={photo.alt} draggable={false} className="size-full object-cover" />
                </LightboxTrigger>
              </CarouselItem>
            ))}
          </CarouselContent>
          <span aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-glaze-ink to-transparent" />
          <div className="pointer-events-none absolute inset-x-6 bottom-6 flex items-end justify-between gap-4">
            <div className="flex min-w-0 flex-col">
              <span className="truncate font-glaze-display text-2xl font-semibold tracking-tight">{title}</span>
              {meta && <span className="truncate text-sm">{meta}</span>}
            </div>
            <div className="pointer-events-auto flex shrink-0 gap-2">
              <CarouselPrevious variant="dark-surface" />
              <CarouselNext variant="dark-surface" />
            </div>
          </div>
          <CarouselIndicators className="absolute inset-x-0 top-4 [&_[data-slot=carousel-indicator]]:bg-glaze-n0/50 [&_[data-slot=carousel-indicator][data-active]]:bg-glaze-n0" />
        </Carousel>
      </Lightbox>
    </Tile>
  )
}
