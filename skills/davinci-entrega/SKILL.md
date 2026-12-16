---
name: davinci-entrega
description: Use ao finalizar uma entrega de interface DaVinci, antes de mostrar ao cliente ou abrir o PR final. Roda axe e Lighthouse em cada template e estado, faz a checagem manual (teclado, leitor de tela, zoom, 320 px, reduced-motion), confere o checklist da base e do tipo de projeto, aplica o portão de entrega e escreve o relatório de acessibilidade e UX.
---

# Entrega DaVinci

A entrega só sai quando o portão passa. Se uma checagem não pôde ser feita,
ela aparece no relatório como pendente, com o motivo. Nunca declare
"acessível" ou "pronto" sem ter rodado as ferramentas.

## 1. Defina a amostra

Liste os templates e estados que serão testados: cada tipo de página, cada
fluxo principal (ex.: cadastro do início ao fim), e os estados carregando,
vazio, erro e sucesso. Sem amostra declarada, o relatório não vale.

## 2. Automático

**axe** (`@axe-core/playwright`, `@axe-core/cli` ou extensão) em cada item
da amostra, com as regras WCAG 2.2 AA (`wcag2a, wcag2aa, wcag21aa,
wcag22aa`). Exemplo com Playwright:

```js
import AxeBuilder from '@axe-core/playwright';
const r = await new AxeBuilder({ page })
  .withTags(['wcag2a','wcag2aa','wcag21aa','wcag22aa']).analyze();
```

**Lighthouse** em mobile e desktop (`npx lighthouse URL --form-factor=mobile`
ou Lighthouse CI). Rode 3 vezes e use a mediana em Performance.

**Detector de cara de IA**: procure no código os padrões da
`davinci-critica` (gradientes roxo-azul, `rounded-2xl` em tudo,
`shadow-lg` repetido, `font-family: Inter` único, emojis em títulos,
`animate-fade-in` em toda seção). Se tiver o Impeccable instalado,
`npx impeccable detect` cobre boa parte disso.

## 3. Manual (as ferramentas acham cerca de 30 a 40% dos problemas)

- Teclado do começo ao fim de cada fluxo: ordem lógica, nada inalcançável,
  sem armadilha, Esc fecha, foco volta ao gatilho.
- Foco visível e não encoberto por cabeçalho fixo, banner ou chat (2.4.11).
- Zoom 200% e largura de 320 px sem perda nem rolagem horizontal.
- `prefers-reduced-motion: reduce` ligado: nada se desloca sem necessidade.
- Leitor de tela (NVDA + Firefox/Chrome ou VoiceOver + Safari) no fluxo
  principal: títulos, landmarks, nomes de botões, erros anunciados.
- Alvos de toque: 24x24 px mínimo, 44x44 px nas ações principais mobile.
- Texto 30 a 40% maior (simule tradução) sem quebrar layout.
- Celular real: um Android (Chrome) e um iPhone (Safari) na web, ou o
  aparelho da plataforma no app nativo, com TalkBack ou VoiceOver.
  Checklist de `davinci-responsivo`, `davinci-android` ou `davinci-ios`.

## 4. Metas

| Item | Meta | Bloqueia? |
|---|---|---|
| axe | 0 violações sérias ou críticas | Sim |
| Lighthouse Acessibilidade | 100 | Sim, abaixo de 95 |
| Lighthouse Performance mobile | 90+ | Não, mas exige plano |
| LCP / INP / CLS | ≤ 2,5 s / ≤ 200 ms / ≤ 0,1 | Não, mas exige plano |
| Teclado no fluxo principal | Completo | Sim |
| Estados nos fluxos principais | Todos | Sim |
| Sinais de cara de IA | No máximo 1, justificado | Não, vira P1 |

## 5. Checklist

Marque o checklist da base (identidade, acessibilidade, usabilidade,
engenharia) e o do tipo de projeto (skill do tipo, seção "Checklist").
Item não marcado precisa de motivo.

## 6. Relatório

```markdown
## Relatório de entrega: [projeto], [data]
Amostra: [templates e estados testados]

| Item | Ferramenta | Resultado | Problemas encontrados | Ação |
|---|---|---|---|---|
| Acessibilidade automática | axe 4.x | 0 sérias, 2 moderadas | ... | ... |
| Acessibilidade e performance | Lighthouse (mediana de 3) | A11y 100, Perf 94 mobile | ... | ... |
| Core Web Vitals (lab) | Lighthouse | LCP 1,9 s, TBT 80 ms, CLS 0,02 | ... | ... |
| Teclado e leitor de tela | Manual, NVDA 2026.x | ... | ... | ... |
| Heurísticas de UX | davinci-critica | ... | ... | ... |
| Cara de IA | Revisão / detector | ... | ... | ... |

### Problemas de UX encontrados (inclusive os que não bloqueiam)
### Pendências e por quê
### Veredito: liberado | liberado com ressalvas | bloqueado
```

Se algo P0 falhar, o veredito é "bloqueado" e você lista o que corrigir.
Ofereça corrigir e rodar de novo só as checagens que falharam.
