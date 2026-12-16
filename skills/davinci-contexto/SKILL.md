---
name: davinci-contexto
description: Use antes de desenhar ou codar qualquer interface nova, ou quando o projeto ainda não tem DAVINCI.md. Conduz o briefing DaVinci (público, tarefa, promessa, personalidade, conteúdo real, referências, restrições) e grava tudo em DAVINCI.md, o arquivo de contexto que todas as outras skills DaVinci leem. Substitui a antiga davinci-briefing.
---

# Contexto DaVinci

A cara de IA nasce quando o trabalho começa pela tela. Esta skill garante
que ele comece pelo assunto. Não proponha layout, componente, cor ou código
enquanto o DAVINCI.md não existir.

## Passo 0. Leia antes de perguntar

Pergunte só o que não dá para descobrir. Antes, leia:
- README, package.json, rotas e páginas existentes (o que o produto faz);
- textos, imagens e dados já no repositório (conteúdo real disponível);
- CSS, tema, tokens ou Tailwind config (sistema visual que já existe);
- analytics, tickets de suporte ou FAQ, se houver (tarefas reais).

Resuma o que inferiu e peça confirmação. Ex.: "Pelo código, é um painel de
faturamento para escritórios contábeis, em Next.js com Tailwind. Confere?"

## Passo 1. Tipo de projeto

Landing page, institucional, portal de conteúdo ou painel. Se misto,
liste as áreas e o tipo de cada uma.

## Passo 2. Brief em uma frase

Formato: *[público] precisa [tarefa]; prometemos [resultado verificável].*
- Bom: "Contadores de escritórios pequenos precisam fechar a folha sem
  retrabalho; prometemos fechamento em 2 dias úteis."
- Ruim: "Uma plataforma inovadora para empresas modernas."
Se a promessa não tem número, prazo, nome ou fato, volte e peça.

## Passo 3. Três palavras de personalidade com seus opostos

"Preciso, não frio." "Próximo, não informal." "Calmo, não lento."
O oposto impede a leitura preguiçosa da palavra. Tipo, cor, movimento e
texto serão testados contra estas palavras na crítica.

## Passo 4. Inventário de conteúdo real

Monte uma tabela: item, existe?, fonte, observação. Itens mínimos por tipo:
- LP: promessa, 3 provas (caso, número, avaliação com fonte), objeções,
  oferta e preço, CTA e o que acontece depois.
- Institucional: 10 tarefas mais comuns do visitante, contatos, endereço,
  documentos, fotos próprias.
- Portal: editorias, templates, volume diário, política de imagem e
  publicidade.
- Painel: objetos do negócio, papéis e permissões, volume de registros,
  tarefas diárias e as raras porém críticas.
Lacuna vira `[FALTA: ...]`. Nunca invente depoimento, número ou logo de
cliente.

## Passo 5. Referências fora do segmento

Peça ou proponha 3 referências de fora do mercado do cliente (editorial,
sinalização, embalagem, arquitetura, cartografia, manuais técnicos). Para
cada uma, anote o que será aproveitado ("a régua de medidas das plantas",
não "o estilo"). Olhar só concorrentes produz a cara dos concorrentes.

## Passo 6. Restrições

Marca existente, stack, CMS, idiomas, prazos, legislação (LGPD, eMAG para
órgão público, Lei 13.146/2015), metas de performance e acessibilidade
(padrão DaVinci: WCAG 2.2 AA, Lighthouse A11y 100, Performance 90+ mobile).

## Saída: DAVINCI.md

Escreva o arquivo com estas seções, nesta ordem, curtas:

```markdown
# DAVINCI.md
## Projeto
Tipo: ... | Stack: ... | Idiomas: ...
## Brief
[uma frase]
## Personalidade
- preciso, não frio
- ...
## Conteúdo
| Item | Existe? | Fonte | Observação |
## Referências
- [ref] → o que aproveitar
## Restrições e metas
## Direção        (preenchida por davinci-direcao)
## Tokens         (preenchida por davinci-sistema)
## Decisões
- 2026-12-16: [decisão] porque [motivo]
## Já tentado e descartado
```

Termine com o **teste do logo trocado**: o que, neste contexto, impediria a
página de servir para outra marca? Se a resposta for "nada", falta conteúdo
real ou promessa específica; diga isso ao usuário antes de seguir.

Próximo passo: `davinci-direcao`.
