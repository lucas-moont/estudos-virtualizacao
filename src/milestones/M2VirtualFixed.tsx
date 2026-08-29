import { useRef } from 'react'
import { useVirtualizer } from '@tanstack/react-virtual'
import { LessonBanner } from '../components/LessonBanner'
import { SCROLL_CONTAINER_HEIGHT_PX } from '../data/constants'
import { rowSummary, virtualRowClassName } from '../format'
import type { Emission } from '../types/emission'

const ROW_HEIGHT_PX = 36
const OVERSCAN = 8

type M2VirtualFixedProps = {
  rows: Emission[]
}

export function M2VirtualFixed({ rows }: M2VirtualFixedProps) {
  const parentRef = useRef<HTMLDivElement>(null)

  const virtualizer = useVirtualizer({
    count: rows.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => ROW_HEIGHT_PX,
    overscan: OVERSCAN,
  })

  return (
    <div>
      <LessonBanner title="M2 — Virtualizar">
        Só as linhas visíveis (mais um overscan) entram no DOM. Role a lista
        e olhe o contador: ele fica em dezenas, mesmo com 50k lançamentos.
      </LessonBanner>

      {/*
        Pegadinha (a) — o container que rola precisa de altura FIXA.

        O virtualizer pergunta: "quantos pixels do scroll eu estou vendo?".
        Essa pergunta só tem resposta se o elemento tiver uma altura limitada
        (aqui: 560px) e overflow: auto. Se a altura for "auto"/conteúdo, o
        browser acha que o viewport é a lista INTEIRA e o hook tenta medir
        (e renderizar) as 50k linhas — voltamos à dor do M1.

        getScrollElement aponta para ESTE div, não para window.
      */}
      <div
        ref={parentRef}
        className="scroll-parent"
        style={{ height: SCROLL_CONTAINER_HEIGHT_PX }}
      >
        {/*
          Pegadinha (b) — espaçador + position:absolute + translateY.

          O scrollbar precisa saber o tamanho TOTAL da lista, senão ele
          "acaba" depois de ~20 linhas. O div interno tem height =
          getTotalSize() (50k * 36px) mas está VAZIO: é só um fantasma
          para o scrollbar.

          As linhas reais são poucas, posicionadas com position:absolute
          e translateY(virtualRow.start). Assim a linha 40.000 aparece no
          pixel certo sem que as 39.999 anteriores existam no DOM.
        */}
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
                data-row
                className={virtualRowClassName(virtualRow.index, 'virtual-row-fixed')}
                style={{
                  height: ROW_HEIGHT_PX,
                  transform: `translateY(${virtualRow.start}px)`,
                }}
              >
                {rowSummary(row)}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
