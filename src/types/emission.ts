export type Scope = 1 | 2 | 3

export type Emission = {
  id: string
  fonte: string
  escopo: Scope
  atividade: string
  quantidade: number
  unidade: string
  tCO2e: number
  data: string
  unidadeOperacional: string
  observacao: string | null
}
