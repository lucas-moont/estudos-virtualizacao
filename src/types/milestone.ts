export type MilestoneId = 'm1' | 'm2' | 'm3' | 'm4' | 'm5' | 'm6'

export type MilestoneDef = {
  id: MilestoneId
  shortLabel: string
  title: string
  implemented: boolean
}

export const MILESTONES: readonly MilestoneDef[] = [
  { id: 'm1', shortLabel: 'M1 Dor', title: 'Sentir a dor', implemented: true },
  { id: 'm2', shortLabel: 'M2 Virtual', title: 'Virtualizar', implemented: false },
  { id: 'm3', shortLabel: 'M3 Altura', title: 'Altura variável', implemented: false },
  { id: 'm4', shortLabel: 'M4 Sticky', title: 'Header + scroll X', implemented: false },
  { id: 'm5', shortLabel: 'M5 Infinite', title: 'Carregar mais', implemented: false },
  { id: 'm6', shortLabel: 'M6 Extras', title: 'scrollTo + filtro', implemented: false },
]
