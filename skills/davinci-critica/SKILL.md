---
name: davinci-critica
description: Use para revisar uma interface (código, captura, URL ou tela renderizada) contra o método DaVinci. Dá notas de identidade, hierarquia, usabilidade (10 heurísticas de Nielsen), estados, texto e acessibilidade, lista os sinais de cara de IA encontrados e devolve problemas priorizados de P0 a P3 com correção Antes / Depois / Por quê. Substitui a antiga davinci-revisao.
---

# Crítica DaVinci

Uma crítica útil aponta poucos problemas certos, com prova, em ordem de
impacto. Não invente problema que não consegue mostrar no material.

## 0. Prepare

- Leia o DAVINCI.md (brief, personalidade, direção, tokens). Sem ele, a
  crítica de identidade fica limitada; diga isso.
- Identifique o tipo de projeto e carregue a skill do tipo.
- Se houver navegador, renderize em 375, 768 e 1440 px, com e sem
  reduced-motion, e faça capturas. Critique o que vê, não só o código.
- Alvo estreito é melhor: uma seção revisada de perto vale mais que a
  página inteira por alto. Se o pedido for "o site todo", escolha as 3
  telas mais importantes e diga quais.

## 1. Teste dos 5 segundos

Olhe a primeira dobra e responda: do que se trata, para quem, qual a ação
principal. Se não dá para responder, isso é P1.

## 2. Teste do logo trocado

Troque mentalmente o logo por um concorrente. A página ainda serve? Liste
o que a torna específica. Se nada, é P1 de identidade.

## 3. Sinais de cara de IA

Marque cada sinal presente com onde ele aparece:
gradiente roxo-azul ou aurora; hero centralizado padrão; cards idênticos
com ícone, título e duas linhas; ícones genéricos (foguete, raio, escudo);
texto vago ("Eleve seu negócio"); Inter em tudo; glass, blur e sombras em
tudo; mesmo raio em tudo; imagem de banco, 3D genérico ou gerada;
animação de entrada em todo bloco; prova social sem fonte; emojis como
marcadores; FAQ e CTA de template; creme + serifa + terracota; preto +
acento ácido; caixa alta espaçada acima de todo título; "A · B · C";
"→" em todo botão; uma palavra do título em itálico/cor; 01/02/03 sem
sequência real.
Dois ou mais na mesma tela, sem justificativa no brief: P1.

## 4. Hierarquia e craft

Um foco por tela? Escala tipográfica consistente com os tokens? Valores
soltos? Alinhamentos que quase batem? Medida de linha acima de 80
caracteres? Densidade coerente? Estrutura visual (bordas, números,
rótulos) codificando informação ou decorando?

## 5. Heurísticas de Nielsen (nota 0 a 4 cada)

1 Visibilidade do estado, 2 Linguagem do usuário, 3 Controle e liberdade
(desfazer, cancelar, voltar), 4 Consistência, 5 Prevenção de erros,
6 Reconhecer em vez de lembrar, 7 Eficiência (atalhos, lote, filtros
salvos), 8 Minimalismo, 9 Recuperação de erros, 10 Ajuda no contexto.
0 = falha grave, 4 = sem problema. Justifique cada nota abaixo de 3.

## 6. Estados

Para cada componente que carrega dados ou envia algo: carregando, vazio,
erro, parcial, sucesso, sem permissão. Faltou um em fluxo principal: P1.
Use `davinci-estados` para detalhar.

## 7. Texto

Botões dizem o que acontece? Erros dizem o que fazer? Termos do usuário?
Mesma ação com o mesmo nome no fluxo todo? Use `davinci-texto` se houver
mais de 3 problemas.

## 8. Acessibilidade por amostragem

Contraste dos pares principais, foco visível e não encoberto, ordem de
tabulação, nomes acessíveis de ícones, alvos de 24 px, alternativas de
imagens, reduced-motion. Auditoria completa é `davinci-acessibilidade`.

## Escala de gravidade

- **P0** impede a tarefa ou exclui pessoas (não dá para enviar por
  teclado, contraste ilegível no CTA, dado perdido no erro).
- **P1** atrapalha muito ou derruba a identidade (sem estado de erro, 2+
  sinais de IA, ação principal ambígua).
- **P2** atrito moderado (texto vago, inconsistência, hierarquia fraca).
- **P3** polimento.

## Saída

1. Resumo em 3 linhas: o que funciona, o maior problema, a próxima ação.
2. Placar: Identidade, Hierarquia, Heurísticas (média), Estados, Texto,
   Acessibilidade, de 0 a 4.
3. Tabela de problemas, ordenada por gravidade:

| # | Gravidade | Onde | Problema (com prova) | Regra | Correção |
|---|---|---|---|---|---|

4. Para os 5 primeiros, a correção em **Antes / Depois / Por quê**, com
   código ou texto concreto.
5. Marque cada achado como *verificado* (visto na tela/ferramenta) ou
   *inferido* (lido no código).

Não reescreva a página inteira na crítica. Ofereça corrigir os P0 e P1.
