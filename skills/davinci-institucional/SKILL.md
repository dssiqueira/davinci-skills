---
name: davinci-institucional
description: Use ao criar, refazer ou revisar um site institucional (empresa, órgão público, escritório, ONG, universidade) no método DaVinci. Parte das tarefas reais do visitante para definir arquitetura de informação, menu, home como índice, contato, documentos, idiomas, declaração de acessibilidade e governança de conteúdo, com checklist de entrega.
---

# Site institucional DaVinci

O visitante chega com uma tarefa (achar contato, mandar currículo, baixar
um relatório, entender um serviço), não para ler um manifesto. Leia o
DAVINCI.md antes.

## 1. Tarefas antes de páginas

Liste as 10 tarefas mais comuns, com fonte (analytics, busca interna,
atendimento, e-mails recebidos). Se não houver dados, proponha a lista e
marque como hipótese. Cada tarefa fica a no máximo 2 cliques da home.

## 2. Arquitetura de informação

- Menu com as palavras do público: "Serviços", "Trabalhe conosco",
  "Contato", não "Soluções", "Nosso DNA", "Conecte-se".
- Até 7 itens no menu principal; o resto vai para submenu ou rodapé.
- Valide com card sorting ou tree testing com 5 a 15 pessoas; se não for
  possível, diga que a estrutura é hipótese.
- Breadcrumb a partir do terceiro nível.
- Mapa do site gerado, não mantido à mão.

## 3. Home como índice

A home não é uma landing page gigante. Ela tem: o destaque do momento,
atalhos para as tarefas principais, notícias ou novidades recentes, e
contato. Missão, visão e valores em 3 cards com ícone raramente ajudam;
mostre valores em decisões e casos reais, ou a seção sai.

## 4. Páginas que sempre falham

- **Contato:** formulário, telefone clicável, e-mail, endereço com link de
  mapa, horário. O mapa nunca é o único caminho.
- **Documentos:** formato e tamanho no link ("Relatório anual 2025, PDF,
  2,4 MB"); PDF com tags, título e ordem de leitura; prefira HTML.
- **Vagas:** filtro por área e local, prazo, etapas e o que acontece depois.
- **Equipe:** pessoas reais, nome e papel de verdade, fotos com crédito.
- **404:** busca, atalhos das tarefas principais e contato.
- **Idiomas:** nome de cada idioma nele mesmo ("English", "Español"), sem
  bandeiras; `lang` e `hreflang` corretos.

## 5. Acessibilidade e conformidade

- Contato e ajuda no mesmo lugar em todas as páginas (WCAG 3.2.6).
- Mega menu por teclado: Enter/Espaço abre, Esc fecha, setas navegam,
  `aria-expanded` no gatilho; abre por clique, não só por hover.
- Declaração de acessibilidade com nível alcançado, limitações conhecidas,
  data da última avaliação e contato para relatar barreiras.
- Órgão público: considere eMAG e a Lei Brasileira de Inclusão
  (13.146/2015). Overlays/widgets de acessibilidade não substituem correção
  no código e não contam como conformidade.
- LGPD: banner de cookies que não cobre conteúdo nem foco, com recusar tão
  fácil quanto aceitar.

## 6. Governança

Cada página tem dono e data de revisão. O CMS exige alt, não deixa pular
nível de título, limita tamanho de imagem e mostra prévia mobile.

## Evite → faça

| Evite | Faça |
|---|---|
| "Somos apaixonados por inovação e excelência" | "Desde 1998 projetamos hospitais no Nordeste; 42 obras entregues" |
| Missão, visão e valores em 3 cards | Valores mostrados em decisões e casos |
| Foto de banco de equipe sorrindo | Pessoas, lugares e trabalho reais, com crédito |
| Home como landing gigante | Home como índice das tarefas |

## Checklist institucional

- [ ] 10 tarefas principais a até 2 cliques da home
- [ ] Menu validado com o vocabulário do público
- [ ] Contato e ajuda no mesmo lugar em todas as páginas
- [ ] Fatos verificáveis, fotos próprias
- [ ] Documentos com formato e tamanho; PDFs acessíveis
- [ ] Declaração de acessibilidade publicada
- [ ] Dono e data de revisão por seção
