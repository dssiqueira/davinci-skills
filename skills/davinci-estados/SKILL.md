---
name: davinci-estados
description: Use ao criar ou revisar qualquer tela ou componente que carrega dados, envia algo ou depende de permissão. Garante os estados carregando, vazio (primeiro uso, sem resultado, limpo), erro, parcial, sucesso, offline e sem permissão, com texto acionável, skeleton sem CLS, anúncios para leitores de tela e foco correto.
---

# Estados DaVinci

Interface gerada costuma ter só o caminho feliz. Uma tela que carrega dados
tem pelo menos sete estados. Nenhum componente com dados é entregue sem
eles.

## 1. Faça o inventário

Para cada tela/componente com dados, monte a matriz:

| Componente | Carregando | Vazio | Erro | Parcial | Sucesso | Offline | Sem permissão |
|---|---|---|---|---|---|---|---|

Marque "n/a" só com motivo. O que faltar em fluxo principal é P1.

## 2. Carregando

- Até ~300 ms, não mostre nada (evita piscar). Depois, skeleton com a forma
  e o tamanho do conteúdo final (CLS zero). Uma vez visível, mantenha por
  pelo menos ~400 ms.
- Spinner só para ação curta e localizada (botão "Salvando…", mantendo o
  rótulo).
- Acima de ~10 s: progresso real, o que está acontecendo e se dá para sair
  da tela.
- Região com `aria-busy="true"`; ao terminar, anuncie o resultado se ele
  não for óbvio ("128 pedidos carregados") com `role="status"`.
- Carregamento otimista quando o sucesso é provável; desfaça com aviso se
  falhar.

## 3. Vazio (três tipos diferentes)

- **Primeiro uso:** explica o que vai aparecer aqui e a primeira ação
  ("Nenhum pedido ainda. Os pedidos aparecem quando um cliente compra.
  Criar pedido manual"). Pode ter ilustração própria, nunca genérica.
- **Sem resultado:** repete o termo/filtro, sugere corrigir, oferece limpar
  filtros ("Nada para 'notebok' em Eletrônicos. Você quis dizer
  'notebook'? Limpar filtros").
- **Limpo/concluído:** celebra discretamente e diz o que vem depois
  ("Caixa de entrada zerada").
"Nenhum dado encontrado" sem saída é sempre falha.

## 4. Erro

- O que falhou, se os dados do usuário foram preservados, e a ação
  (tentar de novo, contato, alternativa). Sem códigos crus; código técnico
  só em detalhe expansível para suporte.
- Erro de um bloco não derruba a página inteira (error boundary por área).
- Foco não é roubado por erro em segundo plano; erro de ação do usuário é
  anunciado (`role="alert"`) e recebe foco se bloqueia o fluxo.
- 404 e 500 desenhados: busca, atalhos, contato.

## 5. Parcial

Mostre o que chegou e avise o que falta ("2 de 3 contas sincronizadas.
Banco X indisponível desde 14:10. Tentar de novo"). Nunca esconda tudo
porque uma parte falhou.

## 6. Sucesso

Confirmação perto da ação, dizendo o que aconteceu e o que muda. Toast com
`role="status"`, tempo suficiente para ler (mínimo ~5 s, pausa no hover e
foco) e ação de desfazer alcançável por teclado. Ação importante pode ir
para página de sucesso com próximo passo.

## 7. Offline e lentidão

Detecte `navigator.onLine` e falhas de rede; avise sem bloquear leitura;
guarde rascunhos localmente; reenvie quando voltar.

## 8. Sem permissão

Mostre o que existe e por que não pode usar ("Só administradores aprovam
pagamentos. Pedir acesso"). Esconder sem explicar gera chamados de suporte.

## 9. Bordas de conteúdo

Teste com: nome de 80 caracteres, lista com 1 item e com 10.000, número
negativo, zero, valores nulos, texto em alemão (30 a 40% maior), imagem
quebrada, avatar sem foto. Use `overflow-wrap`, `min-width: 0` em flex,
truncamento com texto completo acessível.

## Saída

A matriz preenchida, com o texto real de cada estado e a marcação ARIA,
e a lista do que falta implementar com gravidade.
