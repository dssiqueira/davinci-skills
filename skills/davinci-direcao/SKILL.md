---
name: davinci-direcao
description: Use para definir a direção visual de uma interface (paleta, tipografia, composição, elemento-assinatura) a partir do DAVINCI.md, ou quando uma tela "parece feita por IA", está genérica ou sem identidade. Gera 2 ou 3 direções distintas com tokens resumidos e wireframes ASCII, testa cada uma contra os padrões que modelos produzem por default e registra a escolhida.
---

# Direção DaVinci

Objetivo: escolhas visuais que só fazem sentido para ESTE brief. Leia o
DAVINCI.md antes. Se ele não existir, rode `davinci-contexto`.

## 1. Extraia o vocabulário do assunto

Liste 10 a 15 coisas concretas do mundo do cliente: materiais, ferramentas,
documentos, lugares, gestos, números típicos, jargão. Um escritório de
arquitetura tem cotas, carimbo, papel manteiga, escala 1:50. Uma padaria
tem fermentação, horário de fornada, papel kraft, balança.
As escolhas distintivas saem daqui, não de "estilos" de catálogo
(glassmorphism, bento grid, neubrutalism), que são o caminho mais curto
para a cara de IA.

## 2. Gere 2 ou 3 direções realmente diferentes

Cada direção tem:
- **Nome e tese** em uma frase, ligada ao vocabulário ("Prancheta: a página
  se comporta como uma folha técnica com cotas e carimbo").
- **Cor:** 4 a 6 valores nomeados em hex ou OKLCH, com papel de cada um
  (fundo, texto, ação, ênfase, estado). Diga de onde a cor veio.
- **Tipo:** 1 ou 2 famílias e o papel de cada uma. Justifique pela
  personalidade, não pela popularidade. Teste com acentos, ç, números.
- **Composição:** grid, alinhamento (esquerda, centro, assimetria) e
  densidade, com um wireframe ASCII da primeira dobra e de uma seção típica.
- **Elemento-assinatura:** UMA coisa memorável (corte de grid, tratamento de
  foto, forma de mostrar números, régua, carimbo). Tudo ao redor fica quieto.
- **Abertura:** como a página abre com a coisa mais característica do
  assunto (produto em uso, dado real, foto própria, demonstração), e por que
  não com o hero padrão.

As direções precisam diferir em pelo menos dois eixos (cor, tipo,
composição). Três variações do mesmo layout não contam.

## 3. Teste contra os defaults (obrigatório)

Pergunte: "Se eu recebesse um pedido parecido de outro cliente, chegaria
aqui?" Se sim, revise aquela parte e diga o que mudou. Confira contra a
calibração atual dos defaults de modelos:

1. Gradiente roxo-azul, aurora ou blobs de fundo.
2. Fundo creme quente (perto de #F4F1EA) com serifa de alto contraste e
   acento terracota (perto de #D97757).
3. Fundo quase preto (#0B0B0B, #111) com um único acento verde-ácido ou
   vermelhão.
4. Jornal falso: filetes finos, raio zero, colunas densas sem motivo.
5. Kit SaaS: tudo em cards arredondados iguais, mesmo raio, mesma sombra
   rgba(0,0,0,.1), lavagens de gradiente.
6. Cromo de template: rótulo em CAIXA ALTA espaçada acima de todo título;
   metadados com pontos médios "A · B · C"; "PALAVRA — fragmento"; fonte
   mono em rótulos pequenos; "→" no fim de todo link e botão.
7. Uma palavra do título destacada em itálico, negrito ou outra cor.
8. Números 01 / 02 / 03 em conteúdo que não é sequência.
9. Hero centralizado: título enorme, subtítulo cinza, dois botões, mockup
   flutuando; número grande com rótulo pequeno e gradiente.
10. Inter (ou a sans do sistema) em tudo, mesmo peso.
11. Entrada com fade-e-sobe em toda seção; hover que levanta todo card.

Qualquer um desses é legítimo SE o brief pedir. O que não pode é aparecer
por omissão. Se o usuário pediu explicitamente um desses visuais, obedeça.

## 4. Apresente e deixe o usuário escolher

Mostre as direções lado a lado (tabela ou mini-mockups, se puder
renderizar). Recomende uma, com o motivo ligado ao brief. Não construa
antes da escolha, a menos que o usuário peça para seguir.

## 5. Registre

No DAVINCI.md, seção **Direção**: nome, tese, paleta, tipo, composição,
elemento-assinatura e o que foi descartado (em "Já tentado e descartado"),
para não voltar nas próximas sessões.

## Regras de contenção

- Ousadia em um lugar só. Antes de terminar, tire um acessório (conselho de
  Chanel): o que pode sair sem perder a tese?
- A estrutura visual é informação: borda, número, rótulo e divisória só
  quando codificam algo do conteúdo.
- O piso de qualidade não é negociável e não precisa ser anunciado:
  contraste AA, foco visível, responsivo até 320 px, reduced-motion.

Próximo passo: `davinci-sistema`.
