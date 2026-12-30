import * as React from 'react'
import {
  getPaginationRange,
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationFirst,
  PaginationItem,
  PaginationLast,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination'
import type { ComponentDemoGroup } from '@/docs/examples/types'

function PaginationInteractiveDemo() {
  const [page, setPage] = React.useState(4)
  const totalPages = 12
  return (
    <div className="flex flex-col items-center gap-3">
      <Pagination aria-label="列表分页">
        <PaginationContent>
          <PaginationItem>
            <PaginationFirst disabled={page <= 1} onClick={() => setPage(1)} />
          </PaginationItem>
          <PaginationItem>
            <PaginationPrevious disabled={page <= 1} onClick={() => setPage((p) => Math.max(1, p - 1))} />
          </PaginationItem>
          {getPaginationRange(page, totalPages).map((item, idx) => (
            <PaginationItem key={item === 'ellipsis' ? `el-${idx}` : item}>
              {item === 'ellipsis' ? (
                <PaginationEllipsis />
              ) : (
                <PaginationLink active={item === page} onClick={() => setPage(item)}>
                  {item}
                </PaginationLink>
              )}
            </PaginationItem>
          ))}
          <PaginationItem>
            <PaginationNext
              disabled={page >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            />
          </PaginationItem>
          <PaginationItem>
            <PaginationLast disabled={page >= totalPages} onClick={() => setPage(totalPages)} />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
      <span className="text-xs text-glaze-n500 tabular-nums">
        第 {page} / {totalPages} 页
      </span>
    </div>
  )
}

function PaginationLabeledDemo() {
  const [page, setPage] = React.useState(2)
  return (
    <Pagination aria-label="带文字的分页" size="md">
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious disabled={page <= 1} onClick={() => setPage((p) => p - 1)}>
            上一页
          </PaginationPrevious>
        </PaginationItem>
        {[1, 2, 3, 4].map((p) => (
          <PaginationItem key={p}>
            <PaginationLink active={p === page} onClick={() => setPage(p)}>
              {p}
            </PaginationLink>
          </PaginationItem>
        ))}
        <PaginationItem>
          <PaginationNext disabled={page >= 4} onClick={() => setPage((p) => p + 1)}>
            下一页
          </PaginationNext>
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  )
}

const demo: ComponentDemoGroup = {
  hero: {
    render: () => <PaginationInteractiveDemo />,
    code: `import * as React from 'react'
import {
  getPaginationRange,
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination'

export function Example() {
  const [page, setPage] = React.useState(4)
  const totalPages = 12
  return (
    <Pagination aria-label="列表分页">
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious disabled={page <= 1} onClick={() => setPage(page - 1)} />
        </PaginationItem>
        {getPaginationRange(page, totalPages).map((item, i) => (
          <PaginationItem key={item === 'ellipsis' ? \`el-\${i}\` : item}>
            {item === 'ellipsis' ? (
              <PaginationEllipsis />
            ) : (
              <PaginationLink active={item === page} onClick={() => setPage(item)}>
                {item}
              </PaginationLink>
            )}
          </PaginationItem>
        ))}
        <PaginationItem>
          <PaginationNext disabled={page >= totalPages} onClick={() => setPage(page + 1)} />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  )
}`,
  },
  examples: [
    {
      id: 'labeled-nav',
      title: '带文字的上下页',
      render: () => <PaginationLabeledDemo />,
      code: `import * as React from 'react'
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination'

export function Example() {
  const [page, setPage] = React.useState(2)
  return (
    <Pagination aria-label="带文字的分页" size="md">
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious disabled={page <= 1} onClick={() => setPage((p) => p - 1)}>
            上一页
          </PaginationPrevious>
        </PaginationItem>
        {[1, 2, 3, 4].map((p) => (
          <PaginationItem key={p}>
            <PaginationLink active={p === page} onClick={() => setPage(p)}>{p}</PaginationLink>
          </PaginationItem>
        ))}
        <PaginationItem>
          <PaginationNext disabled={page >= 4} onClick={() => setPage((p) => p + 1)}>
            下一页
          </PaginationNext>
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  )
}`,
    },
    {
      id: 'first-last-and-links',
      title: '首尾页按钮与链接渲染',
      description: 'PaginationFirst / PaginationLast 跳到首尾页；render 传入 <a> 支持服务端分页链接，getPaginationRange 支持自定义 siblingCount。',
      render: () => (
        <Pagination aria-label="链接分页">
          <PaginationContent>
            <PaginationItem>
              <PaginationFirst render={<a href="#page-1" onClick={(e) => e.preventDefault()} />} />
            </PaginationItem>
            <PaginationItem>
              <PaginationPrevious render={<a href="#page-5" onClick={(e) => e.preventDefault()} />} />
            </PaginationItem>
            {getPaginationRange(6, 20, 2).map((item, i) => (
              <PaginationItem key={item === 'ellipsis' ? `el-${i}` : item}>
                {item === 'ellipsis' ? (
                  <PaginationEllipsis />
                ) : (
                  <PaginationLink
                    active={item === 6}
                    render={<a href={`#page-${item}`} onClick={(e) => e.preventDefault()} />}
                  >
                    {item}
                  </PaginationLink>
                )}
              </PaginationItem>
            ))}
            <PaginationItem>
              <PaginationNext render={<a href="#page-7" onClick={(e) => e.preventDefault()} />} />
            </PaginationItem>
            <PaginationItem>
              <PaginationLast render={<a href="#page-20" onClick={(e) => e.preventDefault()} />} />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      ),
      code: `import {
  getPaginationRange,
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationFirst,
  PaginationItem,
  PaginationLast,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination'

export function Example() {
  return (
    <Pagination aria-label="链接分页">
      <PaginationContent>
        <PaginationItem><PaginationFirst render={<a href="?page=1" />} /></PaginationItem>
        <PaginationItem><PaginationPrevious render={<a href="?page=5" />} /></PaginationItem>
        {getPaginationRange(6, 20, 2).map((item, i) => (
          <PaginationItem key={item === 'ellipsis' ? \`el-\${i}\` : item}>
            {item === 'ellipsis' ? (
              <PaginationEllipsis />
            ) : (
              <PaginationLink active={item === 6} render={<a href={\`?page=\${item}\`} />}>
                {item}
              </PaginationLink>
            )}
          </PaginationItem>
        ))}
        <PaginationItem><PaginationNext render={<a href="?page=7" />} /></PaginationItem>
        <PaginationItem><PaginationLast render={<a href="?page=20" />} /></PaginationItem>
      </PaginationContent>
    </Pagination>
  )
}`,
    },
  ],
}

export default demo
