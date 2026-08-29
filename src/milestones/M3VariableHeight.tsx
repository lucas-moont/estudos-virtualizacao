import { useRef } from 'react'
import { useVirtualizer } from '@tanstack/react-virtual'
import { LessonBanner } from '../components/LessonBanner'
import { SCROLL_CONTAINER_HEIGHT_PX } from '../data/constants'
import { formatTco2e, rowSummary, virtualRowClassName } from '../format'
import type { Emission } from '../types/emission'

const ESTIMATED_ROW_HEIGHT_PX = 48
const OVERSCAN = 8

type M3VariableHeightProps = {
  rows: Emission[]
}

export function M3VariableHeight({ rows }: M3VariableHeightProps) {
  const parentRef = useRef<HTMLDivElement>(null)

  const virtualizer = useVirtualizer({
    count: rows.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => ESTIMATED_ROW_HEIGHT_PX,
    overscan: OVERSCAN,
  })

  return (
    <div>
      <LessonBanner title="M3 — Altura variável">
        ~12% das linhas têm uma observação longa e ficam mais altas. O
        virtualizer começa com um chute (estimateSize) e corrige depois de
        pintar, medindo o DOM de verdade.
      </LessonBanner>

      <div
        ref={parentRef}
        className="scroll-parent"
        style={{ height: SCROLL_CONTAINER_HEIGHT_PX }}
      >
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
                className={virtualRowClassName(virtualRow.index)}
                style={{
                  transform: `translateY(${virtualRow.start}px)`,
                }}
              >
                <span>{rowSummary(row)}</span>
                {row.observacao ? (
                  <span className="row-note">
                    Observação: {row.observacao} · {formatTco2e(row.tCO2e)} tCO2e
                  </span>
                ) : null}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

/*
  Pegadinha (c) — altura variável exige medir DEPOIS de renderizar.

  estimateSize é um chute usado ANTES de a linha existir no DOM. O
  virtualizer precisa dele para calcular um scrollbar aproximado e
  decidir quais índices estão na tela. Se o chute for péssimo (ex.: 20px
  para um parágrafo de 120px), o scrollbar "pula" quando a medição
  real chega.

  measureElement (passado como ref) + data-index ligam o nó DOM ao
  índice. Por baixo, um ResizeObserver lê getBoundingClientRect() depois
  do paint e atualiza o cache. Só então getTotalSize() e os translateY
  das linhas seguintes ficam corretos.

  Não dá para medir antes de renderizar: o texto ainda não quebrou,
  a fonte pode não ter carregado, o container pode não ter largura.
  Por isso a ordem é: chute → pintar visíveis → medir → corrigir.
*/
