---
name: davinci-acessibilidade
description: Use para auditar ou corrigir a acessibilidade de uma interface contra WCAG 2.2 nível AA (contraste, teclado, foco, leitores de tela, ARIA, formulários, alvos de toque, movimento, zoom e reflow). Segue um método inspirado no WCAG-EM com amostra declarada, testes automáticos (axe, Lighthouse) e manuais, e devolve achados por critério com gravidade e correção em código.
---

# Acessibilidade DaVinci (WCAG 2.2 AA)

Ferramentas automáticas acham uma parte dos problemas. Esta skill combina
automático, manual e leitura de código, e diz claramente o que cada achado
precisa de revisão humana.

## 1. Escopo e amostra

Declare: páginas/telas, fluxos completos (ex.: cadastro → confirmação),
estados (erro, vazio, modal aberto), tecnologias de apoio usadas
(NVDA + Chrome/Firefox no Windows, VoiceOver + Safari no macOS/iOS,
TalkBack no Android). Sem amostra, não há conclusão.

## 2. Automático

axe com tags `wcag2a, wcag2aa, wcag21aa, wcag22aa` em cada item da amostra
e Lighthouse Acessibilidade. Agrupe por regra, não por ocorrência.

## 3. Manual, por princípio

### Perceptível
- **1.1.1** `alt` diz a função; decorativa `alt=""`; ícone-botão tem nome.
- **1.3.1** Estrutura no HTML: títulos em ordem, listas, tabelas com `th`,
  `label` ligado ao campo, landmarks (`header`, `nav`, `main`, `footer`).
- **1.3.5** `autocomplete` nos dados pessoais.
- **1.4.3 / 1.4.11** Texto 4,5:1 (grande 3:1); bordas de campo, ícones e
  foco 3:1. Meça também sobre imagem e em hover/disabled que transmitem
  informação.
- **1.4.4 / 1.4.10** Zoom 200% e 320 px de largura sem perda nem rolagem
  horizontal (exceto tabelas e mapas).
- **1.4.12** Aguenta espaçamento de texto aumentado sem cortar.
- **1.4.13** Tooltip/popover: dispensável (Esc), "hoverável", persistente.

### Operável
- **2.1.1 / 2.1.2** Tudo por teclado, sem armadilha.
- **2.1.4** Atalho de uma tecla pode ser desligado ou remapeado.
- **2.2.1 / 2.2.2** Tempo limite ajustável; movimento automático > 5 s tem
  pausa.
- **2.3.1** Nada pisca mais de 3 vezes por segundo.
- **2.4.1** Link "Pular para o conteúdo".
- **2.4.3** Ordem de foco segue a leitura.
- **2.4.7** Foco visível. **2.4.11 (novo)** foco não encoberto por
  cabeçalho fixo, banner de cookies ou chat; use `scroll-padding-top`.
- **2.5.7 (novo)** Todo arrastar tem alternativa de clique.
- **2.5.8 (novo)** Alvos 24x24 px ou espaçamento equivalente.
- **2.5.3** Nome acessível contém o texto visível.

### Compreensível
- **3.1.1 / 3.1.2** `lang` no `html` e em trechos de outro idioma.
- **3.2.1 / 3.2.2** Foco e mudança de campo não disparam navegação.
- **3.2.6 (novo)** Ajuda/contato no mesmo lugar em todas as páginas.
- **3.3.1 / 3.3.3** Erro identificado em texto, com sugestão.
- **3.3.7 (novo)** Não pedir de novo o que já foi informado no fluxo.
- **3.3.8 (novo)** Login sem teste cognitivo: permitir colar, gerenciador
  de senhas, passkeys ou link por e-mail; CAPTCHA com alternativa.

### Robusto
- **4.1.2** Nome, papel e valor corretos. ARIA só quando o HTML não
  resolve; nunca `role="button"` em `div` se `<button>` serve.
- **4.1.3** Mensagens de status com `role="status"` / `aria-live`.

## 4. Padrões de componente (APG)

Para modal, menu, abas, combobox, acordeão, carrossel, árvore e grid, siga
o WAI-ARIA Authoring Practices: teclas esperadas, foco inicial, onde o foco
volta. Modal: `<dialog>` com `showModal()` ou primitiva acessível; foco
preso, Esc fecha, foco volta ao gatilho, fundo inerte.

## 5. Leitor de tela no fluxo principal

Navegue por títulos (H), landmarks (D), formulários (F) e Tab. Anote o que
é anunciado quando difere do esperado. Erros de formulário precisam ser
anunciados ao enviar.

## Gravidade

P0 = impede a tarefa (sem teclado no envio, armadilha de foco, CAPTCHA sem
alternativa). P1 = falha AA em conteúdo principal. P2 = falha AA em
secundário ou boas práticas importantes. P3 = melhoria além do AA.

## Saída

| # | Critério | Gravidade | Onde | O que acontece | Correção (código) | Verificado como |
|---|---|---|---|---|---|---|

"Verificado como": axe, Lighthouse, teclado, NVDA, VoiceOver, leitura de
código ou "precisa de revisão humana". Termine com a lista do que NÃO foi
testado. Overlays de acessibilidade nunca são correção.
