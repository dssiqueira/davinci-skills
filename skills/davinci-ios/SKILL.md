---
name: davinci-ios
description: Use ao desenhar, construir ou revisar um app iOS ou iPadOS nativo (SwiftUI ou UIKit) no método DaVinci. Aplica as Human Interface Guidelines sem copiar o sistema, navegação nativa, o material atual do sistema (Liquid Glass) com legibilidade, Dynamic Type, SF Symbols, safe areas, alvos de 44 pt, VoiceOver, preferências de acessibilidade, iPad e multitarefa, e os rótulos de acessibilidade da App Store.
---

# iOS DaVinci

No iPhone, quem usa espera que o app se comporte como o sistema: voltar
deslizando da borda, abas embaixo, folhas que descem, texto que cresce com o
Dynamic Type. A identidade vem do conteúdo, dos tokens e de um
elemento-assinatura, não de reinventar controles. Leia o DAVINCI.md. Antes
de afirmar algo de versão, confira as Human Interface Guidelines e a
documentação atual em developer.apple.com: o visual do sistema muda a cada
versão.

## 1. Estrutura e navegação

- Tab bar para 2 a 5 seções principais; cada aba guarda sua pilha.
- `NavigationStack` com título grande na raiz e título inline no detalhe;
  voltar pelo gesto da borda nunca é bloqueado.
- Folhas (`.sheet`) para tarefas curtas com "Cancelar" e a ação
  confirmatória nomeada ("Salvar", "Enviar"); detents médios quando o
  contexto atrás importa.
- Ações destrutivas em vermelho do sistema (`role: .destructive`), com
  confirmação que nomeia o objeto ou com desfazer.
- iPad: `NavigationSplitView`, suporte a todas as orientações, Split View e
  Stage Manager, teclado físico com atalhos (`keyboardShortcut`) e ponteiro
  com hover.

## 2. Material do sistema e identidade

- Desde o iOS 26 o sistema usa o material Liquid Glass em barras, abas e
  controles. Use os componentes e modificadores do sistema para recebê-lo;
  não imite vidro com blur próprio.
- Vidro é para a camada de controle, não para o conteúdo. Não empilhe vidro
  sobre vidro e confira a legibilidade de texto e ícone sobre qualquer fundo,
  inclusive com "Reduzir transparência" e "Aumentar contraste" ligados.
- Cor de destaque (`tint`) da marca, aplicada com parcimônia; cores
  semânticas do sistema (`.primary`, `.secondary`, `Color(.systemBackground)`)
  para se adaptarem ao modo escuro e ao alto contraste.
- Ícone do app e elemento-assinatura vêm do DAVINCI.md; o resto obedece ao
  sistema. App que parece "site embrulhado" (botões web, abas no topo,
  hambúrguer) é a cara genérica no iOS.

## 3. Tipografia e Dynamic Type

- Estilos de texto do sistema (`.body`, `.headline`, `.largeTitle`) ou
  fontes próprias com `relativeTo:` para escalar com o Dynamic Type.
- Teste em todos os tamanhos, inclusive os de acessibilidade (AX1 a AX5):
  layout troca de horizontal para vertical (`ViewThatFits`,
  `dynamicTypeSize`), nada trunca informação essencial, nada sobrepõe.
- SF Symbols com a mesma escala e peso do texto ao lado; símbolo com ação
  tem nome acessível.

## 4. Toque, safe areas e teclado

- Alvos de 44x44 pt no mínimo (`contentShape` para ampliar a área sem
  mudar o visual).
- Respeite safe areas (ilha dinâmica, indicador de início); fundo pode ir
  até a borda, conteúdo e controles não.
- Teclado certo: `keyboardType`, `textContentType` (preenchimento de
  senha, código SMS com `.oneTimeCode`, endereço), `submitLabel`; o campo
  com foco sobe acima do teclado; `@FocusState` move o foco entre campos.
- Passkeys e "Iniciar sessão com a Apple" quando houver login (e permitir
  colar e gerenciador de senhas).

## 5. Acessibilidade (VoiceOver e preferências)

- Todo controle tem `accessibilityLabel` curto, sem o tipo ("Favoritar",
  não "Botão favoritar"); `accessibilityHint` só quando o resultado não é
  óbvio; `accessibilityValue` em controles com estado.
- Agrupe células com `.accessibilityElement(children: .combine)`; marque
  títulos com `.accessibilityAddTraits(.isHeader)` para o rotor.
- Ações de deslizar e menus de contexto também como
  `accessibilityActions`; arrastar tem alternativa.
- Anuncie mudanças com `AccessibilityNotification.Announcement` e mova o
  foco (`AccessibilityFocusState`) ao abrir folhas e alertas.
- Respeite Reduzir movimento, Reduzir transparência, Aumentar contraste,
  Diferenciar sem cor, Negrito e Texto em botões (formas dos botões);
  verifique com as variáveis de ambiente do SwiftUI.
- Voice Control: o rótulo visível é o nome falado
  (`accessibilityInputLabels` para alternativas).
- Contraste AA nos modos claro, escuro e alto contraste.

## 6. Rótulos de acessibilidade da App Store

A App Store exibe rótulos de acessibilidade declarados pelo
desenvolvedor (VoiceOver, Voice Control, texto maior, modo escuro,
movimento reduzido, contraste suficiente, legendas e outros). Declare só o
que funciona nas tarefas comuns do app inteiro, depois de testar; prometer
e falhar é pior que não declarar.

## 7. Estados, permissões e feedback

Carregando com `ProgressView` e conteúdo provisório (`.redacted`) do
tamanho real; vazio com `ContentUnavailableView` e próxima ação; erro com
tentar de novo; offline com cache. Permissões (câmera, localização,
notificações) pedidas no momento do uso, com explicação antes do alerta do
sistema e texto claro no `Info.plist`. Háptico com significado
(`sensoryFeedback`), nunca em toda interação. Ver `davinci-estados`.

## 8. Performance

Inicialização rápida, listas com identidade estável, imagens no tamanho
exibido, nada pesado na main thread. Meça com Instruments (Time Profiler,
Hangs, SwiftUI) e as métricas do Xcode Organizer.

## 9. Como testar

- Accessibility Inspector (auditoria) em cada tela; VoiceOver no fluxo
  principal; Voice Control e Switch Control em uma passada.
- Testes de UI (XCUITest) consultando por rótulo de acessibilidade, com
  `performAccessibilityAudit()` onde disponível.
- iPhone pequeno e grande, iPad em Split View, paisagem, maior tamanho de
  Dynamic Type, modo escuro, Reduzir transparência ligado, idioma com texto
  longo e RTL.

## Checklist iOS

- [ ] Navegação nativa (abas, pilha, folhas) e gesto de voltar livre
- [ ] Material e cores do sistema; marca em tint e assinatura
- [ ] Dynamic Type até AX5 sem cortes; SF Symbols com nome acessível
- [ ] Alvos de 44 pt; safe areas; teclado e preenchimento corretos
- [ ] VoiceOver no fluxo principal; títulos e ações de acessibilidade
- [ ] Reduzir movimento, transparência e Aumentar contraste testados
- [ ] Permissões em contexto; estados completos
- [ ] Rótulos de acessibilidade da App Store só para o que foi testado
