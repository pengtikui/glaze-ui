# AiImageVariationsCard

> Image Variations (L60) — Prompt · candidates · refine the one you pick

- Install: `npx shadcn@latest add @glaze/ai-image-variations-card`
- For the example photos, run `npx shadcn@latest add @glaze/scenes` or use your own image URLs.
- Import: `import { AiImageVariationsCard } from '@/components/cards/ai-image-variations-card'`
- Sizes in the 4-column `<Grid>`: `t` 1 × 2, min height 416px; `l` 2 × 2, min height 416px (default)
- Domain: ai
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/ai-image-variations-card.json

## Usage

```tsx
import * as React from 'react'
import { AiImageVariationsCard } from '@/components/cards/ai-image-variations-card'
import { SCENES } from '@/lib/scenes'
import { useToast } from '@/components/ui/toast'

function Variations({ onDownload }: { onDownload: () => void }) {
  const [generating, setGenerating] = React.useState(false)
  React.useEffect(() => {
    if (!generating) return
    const timer = window.setTimeout(() => setGenerating(false), 1800)
    return () => window.clearTimeout(timer)
  }, [generating])
  return (
    <AiImageVariationsCard
      prompt="A wooden cabin by a lake, morning mist, mountains behind, shot on film"
      generating={generating}
      images={[
        { id: 'a', src: SCENES.lakeside, alt: 'Cabin by a lake below snowy mountains' },
        { id: 'b', src: SCENES.cabin, alt: 'Cabin in an autumn forest' },
        { id: 'c', src: SCENES.lake, alt: 'Lake between mountains with a sailboat' },
        { id: 'd', src: SCENES.forest, alt: 'Misty path through pines' },
      ]}
      suggestions={['Warmer light', 'Make it winter', 'More mist']}
      onRefine={() => setGenerating(true)}
      onVary={() => setGenerating(true)}
      onDownload={onDownload}
    />
  )
}

export function Example() {
  const toast = useToast()
  return <Variations onDownload={() => toast({ title: 'Image downloaded', status: 'normal' })} />
}
```

## Props

### AiImageVariationsCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `prompt` | `string` | — | Prompt the images were made from |
| `images` | `GeneratedImage[]` | — | Generated candidates |
| `defaultImage?` | `string` | — | Id of the image shown large at first |
| `suggestions?` | `string[]` | `[]` | Ready-made changes offered as chips |
| `generating?` | `boolean` | `false` | Covers the images while new ones are being generated |
| `onRefine?` | `(image: GeneratedImage, change: string) => void` | — | Called with the picked image and the change that was asked for |
| `onVary?` | `(image: GeneratedImage) => void` | — | Called with the picked image when similar ones are wanted |
| `onDownload?` | `(image: GeneratedImage) => void` | — | Called with the picked image when it is downloaded |

### Types

**`GeneratedImage`**

| Field | Type | Required |
| --- | --- | --- |
| `id` | `string` | Yes |
| `src` | `string` | Yes |
| `alt` | `string` | Yes |

## Built from

- UI components: [ai-suggestions](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/ai-suggestions.md), [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [input](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/input.md), [skeleton](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/skeleton.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
