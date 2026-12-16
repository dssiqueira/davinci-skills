---
name: davinci-performance
description: Use para medir e melhorar a performance de uma interface (Core Web Vitals LCP, INP e CLS, peso de página, imagens, fontes, JavaScript, terceiros). Trabalha com evidência primeiro, separando dados de campo (CrUX, RUM) de laboratório (Lighthouse, trace) e de leitura de código, e entrega correções priorizadas por impacto com metas DaVinci.
---

# Performance DaVinci

Meça antes de mexer. Uma otimização sem medida antes e depois é palpite.

## Metas DaVinci (p75, mobile)

LCP ≤ 2,5 s · INP ≤ 200 ms · CLS ≤ 0,1 · Lighthouse Performance 90+ mobile.
LP: página abaixo de 1 MB transferido no mobile.

## 1. Evidência, em quatro tipos

| Tipo | Responde | Fonte |
|---|---|---|
| Campo (CrUX) | Como usuários reais do Chrome viveram a URL | PageSpeed Insights, CrUX API |
| RUM próprio | Como seus usuários vivem cada rota/release | web-vitals no analytics |
| Laboratório | O que aconteceu numa sessão controlada e por quê | Lighthouse, DevTools trace, WebPageTest |
| Código | O que pode ser problema quando não dá para rodar | Leitura do repositório |

Campo define o impacto; laboratório diagnostica. Diga sempre qual tipo
sustenta cada afirmação. Sem campo (site novo), use laboratório em perfil
mobile lento e rode 3 vezes (mediana).

## 2. LCP

Descubra qual é o elemento LCP (trace ou PerformanceObserver). Então:
- Imagem LCP: no HTML inicial (não injetada por JS), `fetchpriority="high"`,
  sem `loading="lazy"`, AVIF/WebP, `srcset`/`sizes` corretos.
- Fonte do título: preload do arquivo usado, `font-display: swap`,
  subset, fallback com métricas ajustadas (`size-adjust`).
- TTFB: SSR/SSG, cache de borda, sem redirecionamento em cadeia.
- Nada bloqueando render: CSS crítico enxuto, JS com `defer`/`module`.

## 3. INP

- Encontre as interações lentas (trace com interação, RUM com atribuição).
- Quebre tarefas longas (> 50 ms): `scheduler.yield()` ou `setTimeout`,
  trabalho pesado fora do caminho do clique, Web Worker para cálculo.
- React: evite re-render global (estado próximo de quem usa, memo onde
  medido), `useTransition` para filtros, virtualização de listas longas,
  debounce em busca.
- Hidratação: menos JS no carregamento, ilhas/RSC, code splitting por rota
  e por módulo.
- Feedback visual imediato no clique, mesmo se o trabalho demora.

## 4. CLS

- `width`/`height` (ou `aspect-ratio`) em toda imagem, vídeo e iframe.
- Espaço reservado para anúncios, embeds, banners de cookie e avisos.
- Skeleton do tamanho final. Fonte com fallback ajustado.
- Nada inserido acima do conteúdo depois da carga sem ação do usuário.
- Animações só com `transform`/`opacity`.

## 5. Peso e terceiros

- Orçamento: JS inicial, imagens, fontes (2 famílias, pesos usados).
- Imagens responsivas e comprimidas (Squoosh, sharp); SVG otimizado.
- Terceiros (pixels, chat, A/B, mapas) depois da interação ou com
  `async`/fachada; A/B no servidor.
- WebGL/Three.js e bibliotecas de efeito: carregar sob demanda, um ponto
  por página.

## 6. Prevenção

Lighthouse CI com orçamento no PR; RUM com alertas por rota; revisão de
dependência nova pelo peso (bundlephobia/pkg-size).

## Saída

| # | Métrica | Evidência (tipo) | Causa | Correção | Ganho esperado | Esforço |
|---|---|---|---|---|---|---|

Ordene por ganho/esforço. Depois de corrigir, rode de novo a mesma medição
e mostre antes e depois. Se não puder medir, diga que a recomendação é
baseada em código.
