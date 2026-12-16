---
name: davinci-responsivo
description: Use ao criar ou revisar o comportamento mobile e responsivo de uma interface web (site, PWA ou painel no celular e no tablet). Cobre mobile-first, breakpoints pelo conteúdo, container queries, unidades de viewport dinâmicas, safe areas, toque e ponteiro grosso, teclado virtual, campos, navegação mobile, tabelas, imagens responsivas, orientação, zoom e reflow, com o teste em aparelho real.
---

# Responsivo e web mobile DaVinci

No Brasil a maior parte do acesso é pelo celular, muitas vezes Android
intermediário em rede móvel. Desenhe para ele primeiro e cresça a partir
daí. Leia o DAVINCI.md (público, tipo de projeto) antes.

## 1. Mobile-first de verdade

- Escreva o CSS base para a tela estreita e adicione com `min-width`.
- Comece pelo conteúdo e pela tarefa principal no celular: o que fica na
  primeira tela, o que vai para depois, o que some. Esconder no mobile o que
  importa no desktop é decisão de conteúdo, não de CSS.
- Largura de referência: 360 px (Android comum) e 375/390 px (iPhone); o
  layout não quebra em 320 px (WCAG 1.4.10).

## 2. Breakpoints e layout

- Breakpoints onde o conteúdo quebra, não por modelo de aparelho. Em geral
  dois ou três bastam; nomeie pelo uso (`--bp-duas-colunas`), não por marca.
- Componentes que mudam conforme o espaço que têm: `@container` (container
  queries) em vez de media query global.
- Tipografia e espaço fluidos com `clamp()` a partir dos tokens.
- Grid com `minmax(0,1fr)` e `min-width: 0` em filhos de flex para nada
  estourar a largura; `overflow-wrap: anywhere` em URLs e códigos longos.
- Sem rolagem horizontal da página. Tabela larga, mapa e código podem rolar
  dentro de um contêiner com foco por teclado (`tabindex="0"` e nome).

## 3. Viewport, barras do navegador e safe areas

- `<meta name="viewport" content="width=device-width, initial-scale=1,
  viewport-fit=cover">`. Nunca `maximum-scale=1` nem `user-scalable=no`:
  zoom é direito do usuário (WCAG 1.4.4).
- Altura de tela cheia com `100dvh` (ou `svh` para o menor caso), não `100vh`,
  que fica atrás da barra do navegador no celular.
- Notch e barra de gestos: `padding` com `env(safe-area-inset-*)` em barras
  fixas no topo e no rodapé.
- Barra fixa no rodapé: no máximo uma, sem cobrir conteúdo, foco nem o
  teclado virtual.

## 4. Toque e ponteiro

- Alvos de 24x24 px no mínimo (WCAG 2.5.8); 44x44 px nas ações principais
  (meta DaVinci, alinhada à Apple; o Android recomenda 48 dp).
- Espaço entre alvos vizinhos para não errar o toque.
- Nada depende de hover: `@media (hover: hover) and (pointer: fine)` para
  efeitos de hover; no toque, a informação aparece de outro jeito.
- `touch-action: manipulation` em controles (sem atraso de duplo toque);
  `-webkit-tap-highlight-color` desenhado.
- Gesto (deslizar, arrastar, pinçar) sempre com alternativa de botão
  (WCAG 2.5.7) e nunca como único jeito de navegar.
- Ações principais na metade de baixo da tela, ao alcance do polegar.

## 5. Teclado virtual e campos

- Fonte dos campos com 16 px ou mais (o iOS dá zoom abaixo disso).
- `type`, `inputmode` e `autocomplete` corretos trazem o teclado certo:
  `inputmode="numeric"` em CPF, CEP e código; `type="email"`, `tel`, `url`;
  `enterkeyhint="search" | "next" | "send"`.
- O campo com foco não fica atrás do teclado nem de barra fixa
  (`scroll-padding`, `scrollIntoView`, e a API VirtualKeyboard quando
  disponível).
- Nunca bloqueie colar; aceite código SMS com `autocomplete="one-time-code"`.

## 6. Navegação no celular

- Até 5 destinos principais podem ir numa barra inferior; acima disso, menu.
- Menu "hambúrguer" com rótulo visível ("Menu") ou nome acessível, botão com
  `aria-expanded`, foco vai para o menu e volta ao botão; Esc fecha.
- Busca e a ação principal visíveis sem abrir menu.
- Voltar do navegador funciona em abas, filtros e modais (estado na URL);
  modal em tela cheia no mobile fecha com o voltar.

## 7. Conteúdo que costuma quebrar

- Tabelas: no celular, viram lista de registros com os 3 ou 4 campos que
  importam, ou rolam dentro do contêiner com a primeira coluna fixa.
- Carrossel: evite. Se ficar, com botões, indicador de posição, sem avanço
  automático e acessível por teclado e leitor de tela.
- Modais longos viram página ou bottom sheet com título e fechar visíveis.
- Imagens com `srcset`/`sizes` e `<picture>` para recorte diferente no
  celular (direção de arte), sempre com `width` e `height`.
- Vídeo com `playsinline`, sem autoplay com som, com legenda.

## 8. Orientação, zoom e preferências

- Funciona em retrato e paisagem (WCAG 1.3.4); não trave orientação.
- Zoom de 200% e texto ampliado do sistema não cortam nada.
- `prefers-reduced-motion`, `prefers-color-scheme` e `prefers-contrast`
  respeitados.

## 9. Performance no celular real

Teste em perfil de Android intermediário e rede 4G lenta: LCP até 2,5 s,
INP até 200 ms. JS de terceiros e fontes pesam mais aqui. Ver
`davinci-performance`.

## 10. Como testar

- Larguras 320, 360, 390, 768, 1024 e 1440 px; retrato e paisagem.
- Pelo menos um Android (Chrome) e um iPhone (Safari) reais: emulador não
  mostra teclado virtual, barras dinâmicas nem toque de verdade.
- TalkBack no Android e VoiceOver no iOS no fluxo principal.
- Zoom 200%, texto grande do sistema e modo escuro.

## Saída

Tabela de problemas por largura e aparelho (Antes / Depois / Por quê), com
captura em cada largura testada, e a lista do que não foi testado em
aparelho real.
