import type { Scope } from '../types/emission'

export type EmissionSource = {
  fonte: string
  unidade: string
  escopo: Scope
  atividade: string
  minQuantidade: number
  maxQuantidade: number
  fatorTco2e: number
}

export const SOURCES: readonly EmissionSource[] = [
  {
    fonte: 'Diesel - Frota',
    unidade: 'L',
    escopo: 1,
    atividade: 'Combustão móvel — caminhões',
    minQuantidade: 40,
    maxQuantidade: 2_400,
    fatorTco2e: 0.00268,
  },
  {
    fonte: 'Gasolina - Frota',
    unidade: 'L',
    escopo: 1,
    atividade: 'Combustão móvel — veículos leves',
    minQuantidade: 20,
    maxQuantidade: 800,
    fatorTco2e: 0.00231,
  },
  {
    fonte: 'Gás natural',
    unidade: 'm³',
    escopo: 1,
    atividade: 'Combustão estacionária — caldeira',
    minQuantidade: 100,
    maxQuantidade: 8_000,
    fatorTco2e: 0.00202,
  },
  {
    fonte: 'Energia elétrica',
    unidade: 'kWh',
    escopo: 2,
    atividade: 'Consumo da rede — iluminação e processos',
    minQuantidade: 500,
    maxQuantidade: 40_000,
    fatorTco2e: 0.000074,
  },
  {
    fonte: 'Voo doméstico',
    unidade: 'km',
    escopo: 3,
    atividade: 'Deslocamento aéreo nacional',
    minQuantidade: 300,
    maxQuantidade: 3_500,
    fatorTco2e: 0.000133,
  },
  {
    fonte: 'Voo internacional',
    unidade: 'km',
    escopo: 3,
    atividade: 'Deslocamento aéreo internacional',
    minQuantidade: 2_000,
    maxQuantidade: 14_000,
    fatorTco2e: 0.000151,
  },
  {
    fonte: 'Transporte de insumos',
    unidade: 'tkm',
    escopo: 3,
    atividade: 'Logística upstream — rodoviário',
    minQuantidade: 80,
    maxQuantidade: 12_000,
    fatorTco2e: 0.000105,
  },
  {
    fonte: 'Resíduos enviados',
    unidade: 't',
    escopo: 3,
    atividade: 'Resíduos sólidos para aterro',
    minQuantidade: 0.2,
    maxQuantidade: 18,
    fatorTco2e: 0.58,
  },
]

export const UNIDADES_OPERACIONAIS = [
  'Planta SP',
  'Filial RJ',
  'CD Campinas',
  'Planta MG',
  'Escritório Brasília',
  'Terminal Santos',
] as const

export const OBSERVACOES_LONGAS = [
  'Divergência entre o relógio da bomba e a nota fiscal: a quantidade foi conferida no pátio e o fator de emissão do diesel B12 foi reaplicado após o ajuste do volume.',
  'Medidor da cabine de energia apresentou pico no horário de ponta. O valor foi rateado entre iluminação do galpão e a linha de envase, com observação do operador de manutenção.',
  'Trecho aéreo com conexão em GRU. O trecho doméstico e o internacional foram lançados em atividades distintas; esta linha cobre apenas o primeiro voo e inclui o fator de altitude médio da rota.',
  'Carga fracionada compartilhada com outro centro. O tkm foi estimado pela distância rodoviária e pela massa líquida da nota, sem o palete retornável do transportador.',
  'Resíduo úmido pesado na balança da portaria. A umidade residual eleva a massa; o fator de aterro sanitário municipal foi usado até a análise laboratorial chegar.',
] as const
