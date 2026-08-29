import { useMemo, useState } from 'react'
import { DatasetSizeControl } from './components/DatasetSizeControl'
import { DomCounter } from './components/DomCounter'
import { MilestoneNav } from './components/MilestoneNav'
import { DEFAULT_DATASET_SIZE, type DatasetSize } from './data/constants'
import { generateEmissions } from './data/generateEmissions'
import { M1NaiveList } from './milestones/M1NaiveList'
import { M2VirtualFixed } from './milestones/M2VirtualFixed'
import { M3VariableHeight } from './milestones/M3VariableHeight'
import { M4StickyWideTable } from './milestones/M4StickyWideTable'
import { M5Infinite } from './milestones/M5Infinite'
import type { MilestoneId } from './types/milestone'

export default function App() {
  const [milestone, setMilestone] = useState<MilestoneId>('m1')
  const [datasetSize, setDatasetSize] = useState<DatasetSize>(DEFAULT_DATASET_SIZE)
  const rows = useMemo(() => generateEmissions(datasetSize), [datasetSize])

  return (
    <div className="app">
      <header className="app-header">
        <p className="eyebrow">Sandbox didático</p>
        <h1>Inventário de emissões de carbono</h1>
        <p className="lede">
          Compare os 6 milestones. O contador abaixo mostra quantas linhas
          realmente existem no DOM — o ponto da virtualização.
        </p>
        <MilestoneNav current={milestone} onChange={setMilestone} />
        <div className="toolbar">
          <DatasetSizeControl value={datasetSize} onChange={setDatasetSize} />
          <DomCounter />
        </div>
      </header>

      <main className="app-main">
        {milestone === 'm1' ? <M1NaiveList rows={rows} /> : null}
        {milestone === 'm2' ? <M2VirtualFixed rows={rows} /> : null}
        {milestone === 'm3' ? <M3VariableHeight rows={rows} /> : null}
        {milestone === 'm4' ? <M4StickyWideTable rows={rows} /> : null}
        {milestone === 'm5' ? <M5Infinite rows={rows} /> : null}
        {milestone === 'm6' ? <ComingSoon /> : null}
      </main>
    </div>
  )
}

function ComingSoon() {
  return (
    <p className="coming-soon">
      Este milestone entra no próximo commit. Volte ao M1 ou avance o
      histórico git.
    </p>
  )
}
