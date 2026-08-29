import { useRef } from 'react'
import { useVirtualizer } from '@tanstack/react-virtual'
import { LessonBanner } from '../components/LessonBanner'
import { SCROLL_CONTAINER_HEIGHT_PX } from '../data/constants'
import {
  formatIsoDate,
  formatQuantidade,
  formatTco2e,
  virtualRowClassName,
} from '../format'
import type { Emission } from '../types/emission'

const ESTIMATED_ROW_HEIGHT_PX = 44
const OVERSCAN = 8

type M4StickyWideTableProps = {
  rows: Emission[]
}

export function M4StickyWideTable({ rows }: M4StickyWideTableProps) {
  const parentRef = useRef<HTMLDivElement>(null)

  const virtualizer = useVirtualizer({
    count: rows.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => ESTIMATED_ROW_HEIGHT_PX,
    overscan: OVERSCAN,
  })

  return (
    <div>
      <LessonBanner title="M4 — Cabeçalho fixo + rolagem horizontal">
        Um único overflow: auto cuida do eixo Y (virtualizado) e do X
        (tabela larga). O header fica sticky no topo DENTRO desse container,
        senão as colunas do thead não acompanham o scroll horizontal.
      </LessonBanner>

      {/*
        Header sticky + scroll X no MESMO parent do virtualizer.
        Se o header ficasse fora, o body rolava no X e as colunas
        desencontravam. Tabela HTML + position:absolute brigam no
        display:table — por isso o layout é div + CSS grid.
      */}
      <div
        ref={parentRef}
        className="scroll-parent"
        style={{ height: SCROLL_CONTAINER_HEIGHT_PX }}
      >
        <div className="wide-table">
          <div className="table-header" role="row">
            <span>#</span>
            <span>Fonte</span>
            <span>Escopo</span>
            <span>Atividade</span>
            <span>Qtd</span>
            <span>Unid.</span>
            <span>tCO2e</span>
            <span>Data</span>
            <span>Unidade op.</span>
            <span>Observação</span>
          </div>

          <div
            className="virtual-spacer"
            style={{ height: virtualizer.getTotalSize() }}
          >
            {virtualizer.getVirtualItems().map((virtualRow) => {
              const row = rows[virtualRow.index]
              if (!row) {
                return null
              }

              return (
                <div
                  key={virtualRow.key}
                  data-index={virtualRow.index}
                  data-row
                  ref={virtualizer.measureElement}
                  role="row"
                  className={virtualRowClassName(virtualRow.index, 'table-row')}
                  style={{
                    transform: `translateY(${virtualRow.start}px)`,
                  }}
                >
                  <span className="cell mono">{virtualRow.index + 1}</span>
                  <span className="cell">{row.fonte}</span>
                  <span className="cell">{row.escopo}</span>
                  <span className="cell">{row.atividade}</span>
                  <span className="cell mono">{formatQuantidade(row.quantidade)}</span>
                  <span className="cell">{row.unidade}</span>
                  <span className="cell mono">{formatTco2e(row.tCO2e)}</span>
                  <span className="cell mono">{formatIsoDate(row.data)}</span>
                  <span className="cell">{row.unidadeOperacional}</span>
                  <span className="cell">{row.observacao ?? '—'}</span>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
