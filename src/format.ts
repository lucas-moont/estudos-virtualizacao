import type { Emission } from './types/emission'

export function formatIsoDate(iso: string): string {
  return iso.slice(0, 10)
}

export function formatTco2e(value: number): string {
  return value.toFixed(3)
}

export function formatQuantidade(value: number): string {
  return value.toLocaleString('pt-BR', { maximumFractionDigits: 2 })
}

export function virtualRowClassName(index: number, extras: string = ''): string {
  const alt = index % 2 === 0 ? '' : ' is-alt'
  return `virtual-row${extras ? ` ${extras}` : ''}${alt}`
}

export function rowSummary(row: Emission): string {
  return [
    row.fonte,
    `escopo ${row.escopo}`,
    `${formatQuantidade(row.quantidade)} ${row.unidade}`,
    `${formatTco2e(row.tCO2e)} tCO2e`,
    row.unidadeOperacional,
    formatIsoDate(row.data),
  ].join(' · ')
}
