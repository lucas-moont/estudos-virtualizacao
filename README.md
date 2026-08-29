# Sandbox de virtualização de listas

Sandbox didático para **aprender** virtualização de listas em React, na mão, com [`@tanstack/react-virtual`](https://tanstack.com/virtual/v3) (headless). Não é um grid de produção. O domínio é um inventário fake de emissões de carbono (50 mil lançamentos, seed fixa).

## Modelo mental

Imagine um prédio de 50 mil andares. Você não constrói os 50 mil andares em alvenaria só para olhar pela janela. Você constrói **só os andares que a janela está vendo** (mais um pouco acima e abaixo, o *overscan*), e mente para o elevador dizendo que o prédio tem a altura total.

Três peças:

1. **A janela** — um container com **altura fixa** e `overflow: auto`. É o viewport. Sem altura limitada, o browser acha que está vendo o prédio inteiro.
2. **O prédio fantasma** — um div interno com `height = soma das alturas` (`getTotalSize()`). Ele não tem as 50k linhas; só empurra o scrollbar para o tamanho certo.
3. **Os andares de verdade** — poucas linhas no DOM, cada uma com `position: absolute` e `transform: translateY(offset)`. A linha 40.000 aparece no pixel certo sem as 39.999 anteriores existirem.

Altura variável: o virtualizer **chuta** (`estimateSize`) para montar o scrollbar, pinta as visíveis, **mede** o DOM (`measureElement` + `data-index`) e corrige o cache. Não dá para medir antes de pintar: o texto ainda não quebrou.

## O que cada milestone ensina

| Milestone | Arquivo | Lição |
| --- | --- | --- |
| **M1 Dor** | `src/milestones/M1NaiveList.tsx` | `.map()` de 50k nós. O botão existe para o menu não congelar no mount. |
| **M2 Virtual** | `src/milestones/M2VirtualFixed.tsx` | `useVirtualizer` + as pegadinhas **(a)** container com altura fixa e **(b)** espaçador + `translateY`. |
| **M3 Altura** | `src/milestones/M3VariableHeight.tsx` | Pegadinha **(c)**: `estimateSize` é chute; `measureElement` mede depois do paint. |
| **M4 Sticky** | `src/milestones/M4StickyWideTable.tsx` | Header sticky **dentro** do mesmo overflow; scroll X e Y juntos. Sem datagrid pronto. |
| **M5 Infinite** | `src/milestones/M5Infinite.tsx` | `useInfiniteQuery` + virtualizer. A lista virtual só conhece as páginas já baixadas. |
| **M6 Extras** | `src/milestones/M6Extras.tsx` | `scrollToIndex` e filtro por escopo com `getItemKey` pelo `id`. |

As 3 pegadinhas clássicas estão comentadas no código (em pt-BR, com o **porquê**).

## Como rodar

```bash
npm install
npm run dev
```

Abra o endereço do Vite. Use os botões M1–M6 no topo. O seletor 1k / 50k / 200k muda o tamanho do dataset (constante + UI em `src/data/constants.ts`).

Typecheck:

```bash
npx tsc -p tsconfig.app.json --noEmit
```

(equivale a `npm run typecheck`)

No DevTools → Elements, procure `[data-row]`. No M2+ você deve ver **dezenas** de nós, não 50 mil. O contador no header faz a mesma conta.

## Onde olhar no código

- Gerador reproduzível: `src/data/prng.ts` + `src/data/generateEmissions.ts` (seed `SEED`, não use `crypto.randomUUID` — ele não tem seed).
- API fake paginada: `src/api/emissionsApi.ts` (atraso de 400 ms, 80 itens por página).
- Comentários (a) e (b): `M2VirtualFixed.tsx`
- Comentário (c): `M3VariableHeight.tsx`

## Exercícios para eu tentar sozinho

1. **Agrupar por unidade operacional** — inserir uma linha-cabeçalho de grupo (Planta SP, Filial RJ…) e usar `rangeExtractor` para manter o grupo visível grudado no topo.
2. **Coluna esquerda sticky** — no M4, deixe `#` e `Fonte` com `position: sticky; left: 0` (e um `z-index` maior no canto do header). Cuidado com fundo opaco, senão o texto de baixo aparece através.
3. **Seleção de linhas** — um `Set<string>` de ids selecionados; checkbox na linha; Shift+clique para intervalo. O virtualizer não pode “perder” a seleção só porque a linha saiu do DOM: a fonte da verdade é o Set, não o DOM.
4. **Dois eixos virtualizados** — virtualize também as colunas (`horizontal: true`) quando a tabela tiver 100 colunas. O M4 de propósito **não** faz isso.
5. **Trocar o chute** — no M3, mude `estimateSize` para `20` e depois para `200`. Observe o scrollbar “pular” até as medidas reais chegarem.

## Stack

- Vite 6 + React + TypeScript (`strict`, sem `any`)
- `@tanstack/react-virtual` v3 (headless)
- `@tanstack/react-query` v5 só no M5
- CSS simples, sem kit de UI, sem AG Grid / MUI DataGrid / react-data-grid

> Vite 8 (Rolldown) usa um binário nativo (`.node`). Em alguns Windows com Controle de Aplicativo isso impede o `npm run dev`. Este sandbox fica no Vite 6 (esbuild) de propósito.
