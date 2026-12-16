---
name: davinci
description: Ponto de entrada do método DaVinci para interfaces sem cara de IA. Use quando alguém pedir para criar, refazer, revisar ou entregar uma landing page, site institucional, portal de conteúdo, painel administrativo ou app Android/iOS e não estiver claro qual skill DaVinci aplicar. Lê o DAVINCI.md do projeto, descobre a etapa do trabalho e encaminha para a skill certa.
---

# DaVinci: roteador

O DaVinci é um conjunto de skills em três eixos. Esta skill decide quais
usar e em que ordem. Ela não desenha nada sozinha.

## 1. Leia o contexto

Procure `DAVINCI.md` na raiz do projeto (ou em `docs/`). Ele guarda brief,
personalidade, conteúdo, direção, tokens e decisões. Se não existir, a
primeira skill é sempre `davinci-contexto`. Nunca comece layout sem ele.

## 2. Descubra a etapa

| Pedido do usuário | Skill |
|---|---|
| "Vamos fazer um site/tela novo", "não sei por onde começar" | `davinci-contexto` |
| "Qual a cara disso?", "proponha um visual", "está genérico" | `davinci-direcao` |
| "Monte os tokens", "paleta", "escala de tipo", "design system" | `davinci-sistema` |
| "Revise", "o que está ruim", "critique", "parece IA" | `davinci-critica` |
| "Está pronto?", "vamos entregar", "rode o axe/Lighthouse" | `davinci-entrega` |

## 3. Some o tipo de projeto

Sempre que houver construção ou revisão, carregue também UMA skill de tipo:
`davinci-landing`, `davinci-institucional`, `davinci-portal` ou
`davinci-painel`. Se o projeto mistura tipos (ex.: site institucional com
área logada), trate cada área com sua skill.

## 4. Some a plataforma quando não for só web de desktop

| Onde roda | Skill |
|---|---|
| Web no celular e no tablet, responsivo, PWA | `davinci-responsivo` |
| App Android nativo (Compose ou Views) | `davinci-android` |
| App iOS ou iPadOS nativo (SwiftUI ou UIKit) | `davinci-ios` |

Todo projeto web passa por `davinci-responsivo` antes da entrega. App nativo
usa a skill da plataforma no lugar da skill de tipo de site; as etapas e
disciplinas continuam valendo.

## 5. Chame a disciplina só quando o problema for dela

| Sintoma | Skill |
|---|---|
| Contraste, teclado, leitor de tela, ARIA, WCAG | `davinci-acessibilidade` |
| Título vago, botão "Enviar", erro "Algo deu errado", tom | `davinci-texto` |
| Animação, transição, scroll, reduced-motion | `davinci-movimento` |
| Campo, validação, login, checkout, cadastro | `davinci-formularios` |
| Tela branca, "Nenhum dado", carregando, sem permissão | `davinci-estados` |
| Lento, LCP, INP, CLS, peso, imagem | `davinci-performance` |

Carregue no máximo duas disciplinas por pedido. Mais que isso vira lista de
checagem sem foco; prefira `davinci-critica`, que cobre todas por amostragem.

## Fluxo completo de um projeto novo

1. `davinci-contexto` escreve o DAVINCI.md.
2. `davinci-direcao` propõe 2 ou 3 direções; o usuário escolhe uma.
3. `davinci-sistema` transforma a direção em tokens.
4. Construção com a skill do tipo (ou da plataforma) + disciplinas sob
   demanda; `davinci-responsivo` em todo projeto web.
5. `davinci-critica` em cada tela importante, antes de mostrar.
6. `davinci-entrega` fecha com axe, Lighthouse, checagem manual e relatório.

## Regras que valem em todas as skills

- **Conteúdo real primeiro.** Sem lorem ipsum. Lacuna fica marcada como
  `[FALTA: depoimento com nome e resultado]`.
- **Evidência.** Toda afirmação de problema aponta arquivo:linha, seletor,
  texto exato ou captura. Diga se foi *verificado* (rodou a ferramenta, viu
  na tela) ou *inferido* (leu o código).
- **Gravidade única:** P0 bloqueia a entrega, P1 grave, P2 moderado,
  P3 polimento.
- **Correção no formato Antes / Depois / Por quê**, uma linha por problema.
- **Olhe o resultado.** Se houver navegador, renderize em 375, 768 e
  1440 px e confira antes de dizer que terminou.
- **Registre decisões** no DAVINCI.md (seção Decisões) para a próxima
  sessão não desfazer o que foi escolhido.
- Responda no idioma do usuário (padrão: português do Brasil).
