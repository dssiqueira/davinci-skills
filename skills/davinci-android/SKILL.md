---
name: davinci-android
description: Use ao desenhar, construir ou revisar um app Android nativo (Jetpack Compose ou Views) no método DaVinci. Aplica Material 3 sem virar template, layouts adaptativos por window size class, edge-to-edge e predictive back do Android 16, tema com cor dinâmica e tokens da marca, alvos de 48 dp, TalkBack, fonte ampliada, estados, performance e checagem com Accessibility Scanner e testes de Compose.
---

# Android DaVinci

Um app Android bom parece Android e parece da marca ao mesmo tempo. Material
3 é o vocabulário de interação; a identidade vem dos tokens, do conteúdo e
de um elemento-assinatura, não de trocar padrões do sistema. Leia o
DAVINCI.md. Antes de afirmar algo sobre versão, confira a documentação
atual em developer.android.com e m3.material.io: as regras mudam a cada
versão do Android.

## 1. Padrões da plataforma primeiro

- Navegação: barra de navegação inferior para 3 a 5 destinos no celular,
  navigation rail em telas médias, drawer ou rail expandido em telas
  grandes. Top app bar com título e ações.
- Voltar do sistema sempre funciona e volta um nível; nunca há botão
  "voltar" que faz diferente do gesto.
- Componentes Material 3 (botões, FAB, chips, cards, bottom sheets, snackbar,
  diálogos) antes de inventar. Cuidado com o kit: FAB em toda tela, cards
  iguais e chips decorativos são a cara de app genérico.

## 2. Tema e identidade

- `MaterialTheme` com `ColorScheme`, `Typography` e `Shapes` vindos dos
  tokens do `davinci-sistema` (gere com o Material Theme Builder a partir
  da cor da marca e ajuste).
- Cor dinâmica (Material You) é opção, não obrigação. Se usar, a marca
  aparece em outro lugar (tipo, ilustração, elemento-assinatura); se não
  usar, diga por quê no DAVINCI.md.
- Tema claro e escuro desenhados e testados; contraste AA nos dois.
- Material 3 Expressive (formas, movimento com molas, ênfase tipográfica):
  use os componentes oficiais quando disponíveis no seu Compose BOM e aplique
  ênfase em UM lugar, como a assinatura.

## 3. Layout adaptativo

- Decida por window size class (compacto < 600 dp, médio 600 a 839 dp,
  expandido ≥ 840 dp), não por modelo de aparelho. Use as APIs adaptativas
  do Compose (NavigationSuiteScaffold, list-detail, supporting pane).
- No Android 16, com alvo API 36, em telas com menor largura ≥ 600 dp o
  sistema ignora restrições de orientação, redimensionamento e proporção:
  o app precisa funcionar em paisagem, tablet, dobrável e janela livre.
- Preserve estado na rotação e na mudança de tamanho (ViewModel,
  rememberSaveable).

## 4. Edge-to-edge e voltar preditivo

- Com alvo API 36 não dá mais para sair do edge-to-edge: desenhe atrás das
  barras do sistema e trate insets (`WindowInsets.safeDrawing`,
  `systemBars`, `ime`, `displayCutout`) para nada ficar sob a barra de
  status, de gestos ou do teclado.
- Voltar preditivo vem ligado por padrão com alvo 36, inclusive na
  navegação de três botões. Use `BackHandler`/`PredictiveBackHandler` e as
  APIs do Navigation; não intercepte o voltar sem necessidade.

## 5. Toque, texto e conteúdo

- Alvo mínimo de 48x48 dp (`minimumInteractiveComponentSize`), com 8 dp
  entre alvos.
- Texto em `sp`, nunca `dp`. Teste com fonte em 200% (escala não linear do
  Android 14+): nada corta, nada sobrepõe, contêineres crescem.
- Strings em `strings.xml` com plurais (`plurals`), formatação por
  localidade e suporte a RTL com início/fim, não esquerda/direita.
- Teclado certo: `KeyboardOptions(keyboardType, imeAction, autoCorrect)`;
  preenchimento automático com `contentType`/autofill.

## 6. Acessibilidade (TalkBack)

- Todo elemento interativo tem papel e nome: `contentDescription` em ícones
  com ação; `null` em ícones decorativos; não repita o texto visível.
- Agrupe linhas de lista com `Modifier.semantics(mergeDescendants = true)`
  para ser lido como um item; `heading()` nos títulos de seção.
- Ações customizadas (`customActions`) para gestos como deslizar para
  arquivar; todo gesto tem alternativa visível.
- Ordem de foco lógica (`traversalIndex` quando preciso); foco vai para o
  título ao abrir tela ou sheet.
- Mudanças importantes anunciadas por `liveRegion` (o
  `announceForAccessibility` foi descontinuado no Android 16).
- Contraste AA; cor nunca é o único sinal; teste o modo de texto com
  contorno (que substituiu o texto de alto contraste no Android 16).
- Respeite "remover animações" (escala de animação 0) e as preferências de
  tamanho de fonte e exibição.

## 7. Estados e feedback

Carregando (shimmer só com a forma real), vazio, erro com tentar de novo,
offline com dados em cache, sem permissão (e o pedido de permissão em
contexto, explicando o porquê antes do diálogo do sistema). Snackbar com
desfazer para ações destrutivas, sem roubar foco. Ver `davinci-estados`.

## 8. Performance

Inicialização fria rápida (Baseline Profiles), listas com `LazyColumn` e
chaves estáveis, sem recomposição desnecessária (estado estável, `remember`,
`derivedStateOf`), imagens no tamanho exibido. Meça com Macrobenchmark e
o Android Vitals (ANR, travamentos, quadros lentos).

## 9. Como testar

- Accessibility Scanner em cada tela; TalkBack no fluxo principal;
  navegação com teclado físico e Switch Access em uma passada.
- Testes de UI do Compose consultando por semântica
  (`onNodeWithText`, `onNodeWithContentDescription`), com checagem de
  acessibilidade habilitada onde sua versão do Compose suportar.
- Celular compacto, tablet ou dobrável, paisagem, fonte 200%, tema escuro,
  idioma com texto longo (alemão) e RTL.

## Checklist Android

- [ ] Navegação por padrão da plataforma e voltar sempre funcionando
- [ ] Tema dos tokens da marca, claro e escuro, contraste AA
- [ ] Layout por window size class; paisagem, tablet e dobrável testados
- [ ] Edge-to-edge com insets tratados; voltar preditivo funcionando
- [ ] Alvos de 48 dp; texto em sp; fonte 200% sem cortes
- [ ] TalkBack no fluxo principal; ícones com nome; títulos marcados
- [ ] Estados e permissões em contexto
- [ ] Accessibility Scanner sem problemas abertos
