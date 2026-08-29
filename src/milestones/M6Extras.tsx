import { useMemo, useRef, useState, type FormEvent } from 'react'
import { useVirtualizer } from '@tanstack/react-virtual'
import { LessonBanner } from '../components/LessonBanner'
import { SCROLL_CONTAINER_HEIGHT_PX } from '../data/constants'
import { rowSummary, virtualRowClassName } from '../format'
import type { Emission, Scope } from '../types/emission'

const ESTIMATED_ROW_HEIGHT_PX = 48
const OVERSCAN = 8

type ScopeFilter = 'all' | Scope

type M6ExtrasProps = {
  rows: Emission[]
}

export function M6Extras({ rows }: M6ExtrasProps) {
  const parentRef = useRef<HTMLDivElement>(null)
  const [scopeFilter, setScopeFilter] = useState<ScopeFilter>('all')
  const [jumpInput, setJumpInput] = useState('1')

  const filtered = useMemo(() => {
    if (scopeFilter === 'all') {
      return rows
    }
    return rows.filter((row) => row.escopo === scopeFilter)
  }, [rows, scopeFilter])

  const virtualizer = useVirtualizer({
    count: filtered.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => ESTIMATED_ROW_HEIGHT_PX,
    overscan: OVERSCAN,
    getItemKey: (index) => {
      const row = filtered[index]
      return row?.id ?? index
    },
  })

  function handleJump(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (filtered.length === 0) {
      return
    }
    const parsed = Number.parseInt(jumpInput, 10)
    if (Number.isNaN(parsed)) {
      return
    }
    const oneBased = Math.min(Math.max(parsed, 1), filtered.length)
    virtualizer.scrollToIndex(oneBased - 1, { align: 'start' })
  }

  return (
    <div>
      <LessonBanner title="M6 — scrollToIndex e filtro por escopo">
        Filtrar muda o array e o count do virtualizer. getItemKey usa o id
        da linha para o cache de medidas não misturar a linha 10 antiga com
        a nova linha 10. scrollToIndex pula para um índice da lista já filtrada.
      </LessonBanner>

      <div className="extras-bar">
        <label>
          Escopo
          <select
            value={scopeFilter === 'all' ? 'all' : String(scopeFilter)}
            onChange={(event) => {
              const value = event.target.value
              if (value === '1') {
                setScopeFilter(1)
                return
              }
              if (value === '2') {
                setScopeFilter(2)
                return
              }
              if (value === '3') {
                setScopeFilter(3)
                return
              }
              setScopeFilter('all')
            }}
          >
            <option value="all">Todos</option>
            <option value="1">Escopo 1</option>
            <option value="2">Escopo 2</option>
            <option value="3">Escopo 3</option>
          </select>
        </label>

        <form onSubmit={handleJump}>
          <label>
            Pular para a linha (1–{filtered.length.toLocaleString('pt-BR')})
            <input
              value={jumpInput}
              onChange={(event) => setJumpInput(event.target.value)}
              inputMode="numeric"
            />
          </label>
          <button type="submit" className="primary-btn">
            Ir
          </button>
        </form>
      </div>

      <p className="status-line">
        {filtered.length.toLocaleString('pt-BR')} linhas após o filtro (de{' '}
        {rows.length.toLocaleString('pt-BR')}).
      </p>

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
            const row = filtered[virtualRow.index]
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
                <span className="mono">#{virtualRow.index + 1}</span> {rowSummary(row)}
                {row.observacao ? (
                  <span className="row-note">{row.observacao}</span>
                ) : null}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
