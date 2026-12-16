---
name: davinci-movimento
description: Use ao adicionar, revisar ou remover animações e transições de interface (entrada de página, hover, modais, menus, toasts, scroll, carrosséis, contadores, efeitos de React Bits ou Motion). Aplica um roteiro de decisão (frequência, propósito, curva, duração), regras de performance (só transform e opacity) e prefers-reduced-motion, e corta o movimento que vira cara de IA.
---

# Movimento DaVinci

Fade-e-sobe em toda seção e hover que levanta todo card são o movimento
padrão de página gerada. Movimento bom responde a uma ação ou explica uma
mudança. Leia o DAVINCI.md (personalidade e tokens de duração).

## 1. Roteiro de decisão (em ordem)

**a. Deve animar?** Pela frequência:

| Frequência | Decisão |
|---|---|
| Centenas de vezes por dia (atalho, paleta de comandos, troca de aba no teclado) | Não anima |
| Dezenas (hover, navegação em lista) | Mínimo ou nada |
| Ocasional (modal, gaveta, toast) | Animação curta padrão |
| Rara (onboarding, conclusão, momento-assinatura) | Pode ter caráter |

Ação feita pelo teclado não anima.

**b. Para quê?** Precisa haver resposta: continuidade espacial (de onde veio,
para onde foi), indicação de estado (salvando → salvo), explicação (como o
produto funciona) ou o UM momento-assinatura da página. "Fica bonito" não é
propósito.

**c. Que curva?** Entrada com ease-out (rápida no início: responde na hora).
Saída mais curta que a entrada. Nada com ease-in em resposta a clique.
Molas (spring) para coisas arrastáveis e interrompíveis.

**d. Quanto tempo?** 120 a 200 ms para micro (hover, press); 200 a 320 ms
para modal e gaveta; até 500 ms só para transições grandes e raras. Use os
tokens `--dur-*` do sistema.

## 2. Detalhes que fazem diferença

- Botão responde ao toque: `:active { transform: scale(.97) }`.
- Nada nasce de `scale(0)`: comece em `scale(.95)` com opacidade 0.
- Popover e menu crescem a partir do gatilho (`transform-origin`); modal
  fica centrado.
- Tooltip: atraso no primeiro, sem atraso nos vizinhos.
- Prefira transição CSS (interrompível) a keyframes para UI que muda de
  estado. Entrada com `@starting-style` quando suportado.
- Nunca `transition: all`; liste as propriedades.
- Toast entra e sai pelo mesmo lado; deslizar para dispensar na mesma
  direção.

## 3. Performance

- Anime só `transform` e `opacity`. Nunca `width`, `height`, `top`,
  `left`, `margin`, `box-shadow` grande ou `filter: blur` amplo em scroll.
- Preferência: CSS > Web Animations API > biblioteca JS (Motion).
- Scroll: `animation-timeline: view()` ou IntersectionObserver; nunca
  listener de scroll sem throttle.
- WebGL, canvas e shaders: um ponto só, carregado sob demanda, com
  fallback estático. Meça INP e CLS antes e depois.

## 4. Acessibilidade

- `@media (prefers-reduced-motion: reduce)`: remova deslocamento, zoom,
  parallax, autoplay; mantenha só opacidade curta ou nada.
- Movimento automático que dura mais de 5 s tem pausa visível (2.2.2):
  carrossel, vídeo de fundo, marquee, Lottie em loop.
- Nada pisca mais de 3 vezes por segundo (2.3.1).
- Contador animado: o número final está no HTML e é o que o leitor de tela
  lê.
- Conteúdo nunca depende da animação para aparecer (se o JS falhar, está
  visível).

## 5. Bibliotecas de efeito (React Bits, 21st, Motion)

Um efeito por página, no momento-assinatura. Troque cores, curvas e durações
pelos tokens, adicione reduced-motion e meça o peso. Repetido em toda
seção, vira cara de IA.

## Saída

Tabela **Antes / Depois / Por quê**, por exemplo:

| Antes | Depois | Por quê |
|---|---|---|
| `transition: all .3s` | `transition: transform .2s var(--ease-saida)` | Propriedades explícitas; só o que o compositor anima |
| fade-up em 9 seções | Só o hero tem sequência de entrada | Um momento orquestrado vale mais que efeitos espalhados |
| Sem reduced-motion | `@media (prefers-reduced-motion: reduce) { ... }` | WCAG 2.3.3 e conforto vestibular |
