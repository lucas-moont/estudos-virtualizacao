import { useEffect, useRef } from 'react'
import { useInfiniteQuery } from '@tanstack/react-query'
import { useVirtualizer } from '@tanstack/react-virtual'
import { fetchEmissionPage, PAGE_SIZE } from '../api/emissionsApi'
import { LessonBanner } from '../components/LessonBanner'
import { SCROLL_CONTAINER_HEIGHT_PX } from '../data/constants'
import { rowSummary, virtualRowClassName } from '../format'
import type { Emission } from '../types/emission'

const ROW_HEIGHT_PX = 36
const OVERSCAN = 8

type M5InfiniteProps = {
  rows: Emission[]
}

export function M5Infinite({ rows }: M5InfiniteProps) {
  const parentRef = useRef<HTMLDivElement>(null)

  const query = useInfiniteQuery({
    queryKey: ['emissions', rows.length],
    queryFn: ({ pageParam }) => fetchEmissionPage(rows, pageParam),
    initialPageParam: 0,
    getNextPageParam: (lastPage) => lastPage.nextCursor ?? undefined,
  })

  const loadedRows = query.data?.pages.flatMap((page) => page.items) ?? []
  const total = query.data?.pages[0]?.total ?? rows.length
  const loaderCount = query.hasNextPage ? 1 : 0

  const virtualizer = useVirtualizer({
    count: loadedRows.length + loaderCount,
    getScrollElement: () => parentRef.current,
    estimateSize: () => ROW_HEIGHT_PX,
    overscan: OVERSCAN,
  })

  const virtualItems = virtualizer.getVirtualItems()

  useEffect(() => {
    const lastItem = virtualItems[virtualItems.length - 1]
    if (!lastItem) {
      return
    }

    const nearEnd = lastItem.index >= loadedRows.length - 1
    if (nearEnd && query.hasNextPage && !query.isFetchingNextPage) {
      void query.fetchNextPage()
    }
  }, [
    virtualItems,
    loadedRows.length,
    query.hasNextPage,
    query.isFetchingNextPage,
    query.fetchNextPage,
  ])

  return (
    <div>
      <LessonBanner title="M5 — Carregar mais (infinite)">
        A API fake devolve {PAGE_SIZE} linhas por vez, com atraso artificial.
        O virtualizer só conhece as páginas já baixadas. Quando o último item
        virtual chega perto do fim, o React Query busca a próxima página.
      </LessonBanner>

      <p className="status-line">
        {query.isPending
          ? 'Carregando a primeira página…'
          : `${loadedRows.length.toLocaleString('pt-BR')} de ${total.toLocaleString('pt-BR')} linhas na memória (${PAGE_SIZE} por página).`}
        {query.isFetchingNextPage ? ' Buscando próxima página…' : ''}
      </p>

      {query.isError ? (
        <p className="status-line">Falha ao carregar a lista simulada.</p>
      ) : (
        <div
          ref={parentRef}
          className="scroll-parent"
          style={{ height: SCROLL_CONTAINER_HEIGHT_PX }}
        >
          <div
            className="virtual-spacer"
            style={{ height: virtualizer.getTotalSize() }}
          >
            {virtualItems.map((virtualRow) => {
              const row = loadedRows[virtualRow.index]
              const isLoader = virtualRow.index >= loadedRows.length

              return (
                <div
                  key={virtualRow.key}
                  data-row
                  className={virtualRowClassName(virtualRow.index, 'virtual-row-fixed')}
                  style={{
                    height: ROW_HEIGHT_PX,
                    transform: `translateY(${virtualRow.start}px)`,
                  }}
                >
                  {isLoader || !row
                    ? 'Carregando mais lançamentos…'
                    : rowSummary(row)}
                </div>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
