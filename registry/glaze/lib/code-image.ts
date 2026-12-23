/**
 * Shared drawing for machine-readable codes (QrCode, Barcode, MatrixCode):
 * turns a module grid into one SVG path and saves a rendered code as an image.
 */

export type ModuleShape = 'square' | 'rounded' | 'dots'

const isDark = (matrix: readonly (readonly boolean[])[], row: number, column: number) =>
  matrix[row]?.[column] === true

/**
 * One path for every dark module, in units of one module.
 * `rounded` joins neighbors and rounds only the outer corners; `dots` draws separate circles.
 */
export function matrixToPath(
  matrix: readonly (readonly boolean[])[],
  shape: ModuleShape = 'square',
  skip?: (row: number, column: number) => boolean,
): string {
  let path = ''
  matrix.forEach((cells, y) => {
    for (let x = 0; x < cells.length; x++) {
      if (!cells[x] || skip?.(y, x)) continue

      if (shape === 'dots') {
        path += `M${x + 0.06} ${y + 0.5}a.44 .44 0 1 0 .88 0a.44 .44 0 1 0 -.88 0z`
        continue
      }

      if (shape === 'square') {
        // Merge the run, so no hairlines show between modules
        const start = x
        while (cells[x + 1] && !skip?.(y, x + 1)) x++
        path += `M${start} ${y}h${x - start + 1}v1h${start - x - 1}z`
        continue
      }

      const top = isDark(matrix, y - 1, x)
      const right = isDark(matrix, y, x + 1)
      const bottom = isDark(matrix, y + 1, x)
      const left = isDark(matrix, y, x - 1)
      const corner = (joined: boolean, dx: number, dy: number, sharp: string) =>
        joined ? sharp : `a.5 .5 0 0 1 ${dx} ${dy}`
      path +=
        `M${x} ${y + 0.5}` +
        corner(top || left, 0.5, -0.5, 'v-.5h.5') +
        corner(top || right, 0.5, 0.5, 'h.5v.5') +
        corner(bottom || right, -0.5, 0.5, 'v.5h-.5') +
        corner(bottom || left, -0.5, -0.5, 'h-.5v-.5') +
        'z'
    }
  })
  return path
}

export interface DownloadCodeImageOptions {
  /** `png` for sharing and printing, `svg` for design tools */
  type?: 'png' | 'svg'
  /** Width of the PNG (px) */
  width?: number
  /** Clear space around the code, as a share of its width; scanners need some */
  margin?: number
}

/** Saves the code rendered inside `root` (a QrCode, Barcode or MatrixCode element) as a file, on white. */
export async function downloadCodeImage(
  root: Element | null,
  fileName: string,
  { type = 'png', width = 1024, margin = 0.08 }: DownloadCodeImageOptions = {},
): Promise<void> {
  const source = root?.querySelector<SVGSVGElement>('svg[data-code]')
  if (!source) return

  const { width: shownWidth, height: shownHeight } = source.getBoundingClientRect()
  const height = Math.round((width * shownHeight) / shownWidth)
  const gap = Math.round(width * margin)
  const code = source.cloneNode(true) as SVGSVGElement
  code.setAttribute('x', String(gap))
  code.setAttribute('y', String(gap))
  code.setAttribute('width', String(width - gap * 2))
  code.setAttribute('height', String(Math.round(((width - gap * 2) * shownHeight) / shownWidth)))
  // The page's CSS variables don't exist in the file, so write the resolved color
  code.setAttribute('color', getComputedStyle(source).color)
  code.removeAttribute('class')

  const markup =
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">` +
    `<rect width="100%" height="100%" fill="#fff"/>${new XMLSerializer().serializeToString(code)}</svg>`
  const svgUrl = URL.createObjectURL(new Blob([markup], { type: 'image/svg+xml' }))
  if (type === 'svg') return saveUrl(svgUrl, fileName)

  try {
    const image = new Image()
    image.src = svgUrl
    await image.decode()
    const canvas = document.createElement('canvas')
    canvas.width = width
    canvas.height = height
    canvas.getContext('2d')?.drawImage(image, 0, 0, width, height)
    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/png'))
    if (blob) saveUrl(URL.createObjectURL(blob), fileName)
  } finally {
    URL.revokeObjectURL(svgUrl)
  }
}

function saveUrl(url: string, fileName: string) {
  const link = document.createElement('a')
  link.href = url
  link.download = fileName
  link.click()
  // The browser reads the URL after the click returns
  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
}
