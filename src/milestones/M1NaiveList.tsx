import { useState } from 'react'
import { LessonBanner } from '../components/LessonBanner'
import { rowSummary } from '../format'
import type { Emission } from '../types/emission'

type M1NaiveListProps = {
  rows: Emission[]
}

export function M1NaiveList({ rows }: M1NaiveListProps) {
  const [armed, setArmed] = useState(false)

  return (
    <div>
      <LessonBanner title="M1 — Sentir a dor">
        Aqui não há virtualização: um .map() cria um nó DOM para cada lançamento.
        Com 50k isso é propositalmente pesado. O botão existe para o menu de
        milestones continuar clicável antes do freeze.
      </LessonBanner>

      {!armed ? (
        <div className="danger-panel">
          <p>
            Renderizar {rows.length.toLocaleString('pt-BR')} linhas de uma vez
            vai travar a aba por alguns segundos (ou mais). Abra o DevTools
            (Elements) e compare com o M2 depois.
          </p>
          <button type="button" className="danger-btn" onClick={() => setArmed(true)}>
            Renderizar {rows.length.toLocaleString('pt-BR')} linhas agora
          </button>
        </div>
      ) : (
        <ul className="naive-list">
          {rows.map((row) => (
            <li key={row.id} data-row className="naive-row">
              {rowSummary(row)}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
