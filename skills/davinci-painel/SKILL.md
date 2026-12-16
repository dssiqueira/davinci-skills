---
name: davinci-painel
description: Use ao criar, refazer ou revisar um painel administrativo, back-office, dashboard ou aplicação de trabalho (SaaS logado) no método DaVinci. Cobre modelo de objetos e navegação, densidade, tabelas acessíveis, filtros na URL, formulários longos, ações destrutivas, permissões, gráficos que respondem perguntas, tempo real, foco gerenciado e INP, com checklist de entrega.
---

# Painel administrativo DaVinci

Ferramenta usada horas por dia. A identidade vem de densidade bem resolvida,
velocidade e previsibilidade, não de gradientes e cards. Leia o DAVINCI.md.

## 1. Modelo de objetos

Liste os objetos do negócio (Pedidos, Clientes, Faturas) e, para cada um,
as ações (criar, ver, editar, aprovar, exportar, excluir) e quem pode cada
uma. A navegação segue os objetos; cada objeto tem lista, detalhe e edição
com o mesmo padrão em todo o produto.

## 2. Navegação e estado

- Item atual com `aria-current="page"` e marca além da cor.
- Filtros, ordenação, página, aba e painel aberto na URL (dá para
  compartilhar, recarregar e voltar).
- Busca global e paleta de comandos (Ctrl/Cmd+K). Atalhos de uma tecla só
  se puderem ser desligados ou remapeados (WCAG 2.1.4) e sem brigar com
  leitores de tela.
- Voltar restaura posição de rolagem e seleção.

## 3. Densidade como decisão

Defina em px: altura de linha de tabela (ex.: 36 compacto, 44 padrão),
altura de controle e padding de célula. Ofereça alternância de densidade se
o público for misto. Compacto ainda respeita alvos de 24x24 px.

## 4. Tabelas

- `<table>` de verdade com `<caption>`, `th scope`, ordenação em
  `<button>` dentro do `th` com `aria-sort`.
- Números alinhados à direita com `tabular-nums`; unidades no cabeçalho.
- Seleção em lote com contagem ("12 selecionados") e ações do lote visíveis.
- Colunas configuráveis e fixas (primeira coluna) quando houver muitas.
- No mobile, lista de registros com os 3 a 4 campos que importam, não a
  tabela espremida com rolagem horizontal.
- Grid editável (planilha) só com padrão de grid ARIA completo; prefira
  React Aria ou similar a fazer à mão.

## 5. Formulários e ações críticas

- Formulário longo em seções com título; rascunho automático; aviso ao
  sair com alterações não salvas. Detalhes em `davinci-formularios`.
- Destrutivo: desfazer quando possível (melhor que confirmação). Senão,
  confirmação que nomeia objeto e consequência: "Excluir 3 usuários? Eles
  perdem acesso agora." Botão diz "Excluir 3 usuários", não "OK".
- Sem permissão: a ação aparece desabilitada com explicação, ou some com
  motivo na página. Nunca erro 403 cru.
- Importação e exportação: progresso, pode sair da tela, aviso ao terminar,
  relatório de linhas com erro.

## 6. Gráficos

- Título é a pergunta: "Pedidos atrasados por transportadora, últimos 30
  dias". Período e comparativo sempre visíveis.
- Linha para tendência, barra para comparação, tabela para consulta.
  Rosca e área com gradiente raramente são a melhor escolha.
- Cor nunca sozinha: rótulos diretos, formas ou padrões; paleta testada
  para daltonismo. Alternativa em tabela para cada gráfico.
- KPI só se leva a uma ação: valor, período, comparativo e link para o
  detalhe. Seta verde com % sem período não diz nada.

## 7. Tempo real e sessão

- Atualização não move o conteúdo sob o cursor: mostre "3 novos pedidos,
  mostrar" e "Atualizado às 14:32", com pausa.
- Sessão avisa antes de expirar e permite estender (WCAG 2.2.1); dados do
  formulário sobrevivem ao novo login.

## 8. Foco gerenciado

Painel lateral abre com foco no título e fecha devolvendo ao gatilho. Após
excluir uma linha, o foco vai para a próxima linha (ou para o título da
lista se vazia). Toasts com `aria-live="polite"` e ação de desfazer
alcançável por teclado.

## 9. Performance

INP ≤ 200 ms em filtro, busca e ordenação (debounce, virtualização acima
de algumas centenas de linhas, sem re-render global). Code splitting por
módulo. Skeleton do tamanho final para CLS.

## Evite → faça

| Evite | Faça |
|---|---|
| 4 KPIs com seta verde e % sem período | Indicadores que levam a ação, com período e link |
| Rosca ou área com gradiente | Linha, barra ou tabela |
| Sidebar escura com gradiente, tudo em cards | Navegação neutra, cor só para ação e estado |
| "Gerencie seus dados" | "Exportar 128 pedidos filtrados em CSV" |

## Checklist de painel

- [ ] Navegação por objetos; lista e detalhe consistentes
- [ ] Filtros e ordenação na URL
- [ ] Tabelas semânticas, ordenáveis por teclado, com versão mobile
- [ ] Destrutivo com desfazer ou confirmação específica
- [ ] Todo gráfico com pergunta no título e tabela alternativa
- [ ] Carregando, vazio, erro e sem permissão em cada módulo
- [ ] Foco gerenciado em painéis, modais e após exclusões
- [ ] INP ≤ 200 ms em filtro e busca
