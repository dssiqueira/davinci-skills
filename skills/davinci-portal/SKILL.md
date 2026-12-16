---
name: davinci-portal
description: Use ao criar, refazer ou revisar um portal de conteúdo (notícias, blog, revista, base de conhecimento, documentação) no método DaVinci. Cobre sistema de templates, hierarquia editorial da home, tipografia de leitura longa, busca, paginação, publicidade sem CLS, SEO de artigo, gráficos acessíveis e governança editorial, com checklist de entrega.
---

# Portal de conteúdo DaVinci

O design serve à leitura e à descoberta. A identidade vem de tipografia
editorial, hierarquia de notícias e templates consistentes, não de
decoração. Leia o DAVINCI.md antes.

## 1. Sistema de templates

Poucos templates bem resolvidos: home, editoria, artigo, busca, autor, tag,
arquivo e 404. Para cada um, desenhe carregando, vazio e erro. Liste os
blocos de conteúdo que o CMS permite (citação, imagem com legenda,
galeria, vídeo, gráfico, tabela, box, nota de correção) e desenhe cada um.

## 2. Home com critério editorial

Manchete, destaques e listas com pesos diferentes, decididos por
importância, não por grade. Uma grade de cards iguais com sombra é o oposto
de hierarquia editorial. Muitas vezes basta título forte, linha fina e
metadados, sem imagem.

## 3. Tipografia de leitura

- Par editorial pensado para leitura longa (serifa de texto + sem serifa de
  apoio, ou uma família com óticas). Teste com acentos, aspas curvas,
  travessões, números e itálico.
- Coluna de 60 a 75 caracteres; corpo de 18 px ou mais no desktop;
  entrelinha perto de 1,5; espaço entre parágrafos claro.
- Títulos com o fato e o sujeito, não "Tudo o que você precisa saber".
- Modo escuro desenhado (contraste levemente menor no corpo, sem branco
  puro sobre preto puro).

## 4. Metadados e confiança

Toda matéria: data de publicação e de atualização (`<time datetime>`),
autor com link para página de autor, editoria. Correções com nota visível
e data. Publicidade rotulada ("Publicidade"); conteúdo patrocinado
identificado no topo. Resumo automático, se houver, é revisado por pessoa
e identificado como tal.

## 5. Busca e navegação

- Busca em todas as páginas; resultados por relevância e data, com filtros
  (editoria, período, tipo) e o termo destacado.
- Sem resultado: sugestão de grafia, editorias e matérias recentes.
- Paginação com URLs reais. Rolagem infinita só com URL atualizada,
  botão "Carregar mais" e rodapé alcançável.
- Paywall e cookies não quebram a ordem de foco nem escondem o título.

## 6. Acessibilidade específica

- `article`, um `h1`, `h2`/`h3` em ordem; landmarks com nome.
- `alt` descreve a foto no contexto da notícia; legenda e crédito
  separados do alt.
- Gráfico com título que é a pergunta, tabela de dados ou descrição longa.
- "Última hora" com `aria-live="polite"`, sem roubar foco.
- Vídeo com legenda; áudio/podcast com transcrição.

## 7. Performance e SEO

- SSR ou SSG com cache de borda; o template de artigo é o mais acessado,
  meça CWV nele.
- Espaço reservado para anúncios e embeds (CLS ≤ 0,1); terceiros depois do
  conteúdo.
- Dados estruturados `NewsArticle`/`Article` com autor e datas; Open Graph
  com imagem própria.

## 8. Governança editorial

O CMS exige título, linha fina, alt, crédito, editoria e autor; impede
pular nível de título; avisa imagem pesada; mostra prévia mobile.

## Evite → faça

| Evite | Faça |
|---|---|
| Foto de banco ou gerada na matéria | Imagem feita para a matéria, com crédito, ou nenhuma |
| Grade de cards iguais com sombra | Título forte, linha fina e metadados |
| "Tudo o que você precisa saber sobre..." | Título com o fato e o sujeito |
| Resumo automático como lide | Lide escrito por pessoa |
| A mesma sem serifa em tudo | Par editorial para leitura longa |

## Checklist de portal

- [ ] Home com hierarquia editorial, não grade uniforme
- [ ] Data, autor e editoria em toda matéria
- [ ] Coluna, corpo e entrelinha dentro dos limites
- [ ] Busca com filtros e "sem resultado" útil
- [ ] Publicidade rotulada e sem CLS
- [ ] Gráficos e vídeos com alternativa em texto
- [ ] CWV bons no template de matéria em mobile
