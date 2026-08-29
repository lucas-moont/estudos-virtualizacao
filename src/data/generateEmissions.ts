import type { Emission } from '../types/emission'
import { OBSERVACOES_LONGAS, SOURCES, UNIDADES_OPERACIONAIS } from './catalogs'
import { SEED } from './constants'
import { createMulberry32, pick, roundTo, uuidFromRng } from './prng'

const LONG_NOTE_RATE = 0.12

export function generateEmissions(count: number): Emission[] {
  const rng = createMulberry32(SEED)
  const rows: Emission[] = []

  for (let i = 0; i < count; i += 1) {
    const source = pick(rng, SOURCES)
    const span = source.maxQuantidade - source.minQuantidade
    const quantidade = roundTo(source.minQuantidade + rng() * span, 2)
    const jitter = 0.85 + rng() * 0.3
    const tCO2e = roundTo(quantidade * source.fatorTco2e * jitter, 3)
    const dayOffset = Math.floor(rng() * 365)
    const date = new Date(Date.UTC(2025, 0, 1 + dayOffset))
    const hasLongNote = rng() < LONG_NOTE_RATE

    rows.push({
      id: uuidFromRng(rng),
      fonte: source.fonte,
      escopo: source.escopo,
      atividade: source.atividade,
      quantidade,
      unidade: source.unidade,
      tCO2e,
      data: date.toISOString(),
      unidadeOperacional: pick(rng, UNIDADES_OPERACIONAIS),
      observacao: hasLongNote ? pick(rng, OBSERVACOES_LONGAS) : null,
    })
  }

  return rows
}
