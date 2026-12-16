---
name: davinci-sistema
description: Use para transformar a direção visual escolhida em um sistema de design com tokens (cor, tipografia, espaço, raio, elevação, movimento, foco) e regras de componente, ou para organizar um projeto com valores soltos e inconsistentes. Gera tokens semânticos com contraste verificado, escala tipográfica, escala de espaço e grava as decisões no DAVINCI.md.
---

# Sistema DaVinci

Um sistema é um conjunto pequeno de decisões aplicadas sem exceção. Valores
soltos (14px, 17px, 22px; botões de 36, 38 e 40 px) são o sinal mais
confiável de interface montada sem sistema.

## 0. Antes de criar, procure o que existe

Leia CSS, tema, tailwind.config, variáveis do Figma, componentes. Se já há
sistema, estenda. Se há valores soltos, faça um inventário (quantos tons de
cinza, quantos tamanhos de fonte, quantos raios) e proponha a consolidação.

## 1. Cor

- Defina em OKLCH (ou HSL) para controlar luminosidade de forma previsível.
- Camadas: primitivos (`--azul-600`) → semânticos (`--cor-acao`,
  `--cor-texto`, `--cor-texto-suave`, `--cor-borda`, `--cor-fundo`,
  `--cor-superficie`, `--cor-foco`, `--cor-erro`, `--cor-aviso`,
  `--cor-sucesso`, `--cor-info`). Componentes só usam semânticos.
- **Verifique cada par que vai aparecer junto** e escreva a razão na
  tabela: texto normal 4,5:1; texto grande (24 px, ou 18,66 px negrito) e
  componentes/ícones/bordas de campo/foco 3:1. Cinza claro sobre branco
  para texto secundário quase sempre falha; meça.
- Neutros com temperatura escolhida (puxando para a cor da marca), não
  cinza puro nem o preto tingido padrão.
- Uma cor de ação. Ênfase e ação não são a mesma cor se isso confundir.
- Estados (erro, aviso, sucesso) nunca dependem só da cor: ícone ou texto.
- Modo escuro: desenhado, não invertido. Reduza saturação, eleve
  superfícies com luminosidade, reverifique todos os contrastes.

## 2. Tipografia

- No máximo duas famílias, com papéis fixos. Carregue só os pesos usados.
- Escala modular com razão declarada (1,2 em painel denso; 1,25 a 1,333 em
  sites; até 1,5 em editorial de impacto). Fluida com `clamp()` onde fizer
  sentido (Utopia gera).
- Corpo mínimo 16 px (18 px em leitura longa); entrelinha 1,4 a 1,6 no
  corpo, 1,05 a 1,2 em títulos; medida de 45 a 75 caracteres.
- Peso diferencia mais que tamanho. Evite seis tamanhos próximos.
- Números: `font-variant-numeric: tabular-nums` em tabelas e valores.
- Tokens: `--fonte-texto`, `--fonte-titulo`, `--tam-0..-6`, `--entrelinha-*`.

## 3. Espaço e grid

- Base 4 ou 8 px. Escala: 4, 8, 12, 16, 24, 32, 48, 64, 96.
- Ritmo desigual de propósito: mais espaço entre seções que dentro delas.
- Grid definido pelo conteúdo (quantas colunas o conteúdo pede?) e
  quebrado de propósito em um ponto, o da assinatura.
- Densidade como decisão em px: altura de controle (ex.: 32 compacto,
  40 padrão, 48 toque) e padding de célula.

## 4. Raio, borda e elevação

- Raio como token com hierarquia (ex.: 0 em superfícies grandes, 4 em
  controles, 999 só em pílulas que são de fato pílulas). Pode ser zero.
- Escolha UMA estratégia de profundidade: bordas, ou sombras, ou camadas de
  luminosidade. Sombra só para o que flutua de verdade (menu, modal, toast).

## 5. Movimento

- Tokens de duração: `--dur-rapida: 120ms`, `--dur-base: 200ms`,
  `--dur-lenta: 320ms`. Curvas: `--ease-saida: cubic-bezier(.2,.8,.2,1)`
  para entrar, mais rápida para sair.
- `@media (prefers-reduced-motion: reduce)` zera deslocamentos e mantém
  apenas opacidade curta. Detalhes em `davinci-movimento`.

## 6. Foco e alvos

- `--foco`: contorno de 2 px ou mais, 3:1 contra o fundo adjacente, com
  `outline-offset`. Use `:focus-visible`. Nunca `outline: none` sem
  substituto.
- Alvos: mínimo 24x24 px (WCAG 2.5.8); 44x44 px nas ações principais no
  mobile (meta DaVinci).

## 7. Componentes

Ordem de escolha: elemento nativo → primitiva acessível (Radix, React Aria)
→ feito à mão. Cada componente documenta: anatomia, variantes por prop,
estados (padrão, hover, foco, ativo, desabilitado, carregando, erro),
nome acessível, teclado. Se usar shadcn/ui ou peças do 21st/React Bits,
troque tipo, raio, cor, espaço e sombra pelos tokens: o visual padrão dessas
libs é hoje o visual padrão da IA.

## Saída

1. Arquivo de tokens (CSS custom properties, ou o formato do projeto:
   Tailwind theme, Style Dictionary JSON).
2. Tabela de contraste: par, razão, passa/falha.
3. Seção **Tokens** do DAVINCI.md com o resumo e as regras ("raio 0 em
   superfícies; sombras só em menu e modal").
4. Lista de valores soltos encontrados e por qual token foram trocados.
