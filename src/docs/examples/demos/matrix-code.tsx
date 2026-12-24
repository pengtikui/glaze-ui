import { MatrixCode, type MatrixCodeFormat } from '@/components/ui/matrix-code'
import type { ComponentDemoGroup } from '@/docs/examples/types'

const FORMATS: { format: MatrixCodeFormat; label: string; value: string }[] = [
  { format: 'data-matrix', label: '零件标识', value: 'PN 48210-B SN 0093417' },
  { format: 'aztec', label: '车票', value: 'G1024 SHH BJN 1224 06C' },
  { format: 'pdf417', label: '登机牌', value: 'MU5105 PVG PEK 24DEC 12A' },
]

function MatrixCodeHeroDemo() {
  return <MatrixCode value="LOT 2612-A07 EXP 2028-06" aria-label="药品批号" />
}

function MatrixCodeFormatsDemo() {
  return (
    <div className="flex flex-wrap items-end justify-center gap-8">
      {FORMATS.map(({ format, label, value }) => (
        <div key={format} className="flex flex-col items-center gap-2">
          <MatrixCode
            format={format}
            value={value}
            aria-label={label}
            className={format === 'pdf417' ? 'w-60' : 'size-28'}
          />
          <span className="text-xs text-glaze-n600">{label}</span>
        </div>
      ))}
    </div>
  )
}

const demo: ComponentDemoGroup = {
  hero: {
    minHeight: 240,
    render: () => <MatrixCodeHeroDemo />,
    code: `import { MatrixCode } from '@/components/ui/matrix-code'

export function Example() {
  return <MatrixCode value="LOT 2612-A07 EXP 2028-06" aria-label="药品批号" />
}`,
  },
  examples: [
    {
      id: 'formats',
      title: '三种格式',
      minHeight: 260,
      render: () => <MatrixCodeFormatsDemo />,
      code: `import { MatrixCode, type MatrixCodeFormat } from '@/components/ui/matrix-code'

const FORMATS: { format: MatrixCodeFormat; label: string; value: string }[] = [
  { format: 'data-matrix', label: '零件标识', value: 'PN 48210-B SN 0093417' },
  { format: 'aztec', label: '车票', value: 'G1024 SHH BJN 1224 06C' },
  { format: 'pdf417', label: '登机牌', value: 'MU5105 PVG PEK 24DEC 12A' },
]

export function Example() {
  return (
    <div className="flex flex-wrap items-end justify-center gap-8">
      {FORMATS.map(({ format, label, value }) => (
        <div key={format} className="flex flex-col items-center gap-2">
          <MatrixCode
            format={format}
            value={value}
            aria-label={label}
            className={format === 'pdf417' ? 'w-60' : 'size-28'}
          />
          <span className="text-xs text-glaze-n600">{label}</span>
        </div>
      ))}
    </div>
  )
}`,
    },
  ],
}

export default demo
