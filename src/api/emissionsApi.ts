import type { Emission } from '../types/emission'

export const PAGE_SIZE = 80
export const API_DELAY_MS = 400

export type EmissionPage = {
  items: Emission[]
  nextCursor: number | null
  total: number
}

export function fetchEmissionPage(
  rows: Emission[],
  cursor: number,
): Promise<EmissionPage> {
  return new Promise((resolve) => {
    window.setTimeout(() => {
      const items = rows.slice(cursor, cursor + PAGE_SIZE)
      const nextCursor = cursor + PAGE_SIZE
      resolve({
        items,
        nextCursor: nextCursor < rows.length ? nextCursor : null,
        total: rows.length,
      })
    }, API_DELAY_MS)
  })
}
