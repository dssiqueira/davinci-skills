---
name: davinci-texto
description: Use para escrever ou revisar o texto de uma interface (títulos, CTAs, botões, rótulos, mensagens de erro, estados vazios, confirmações, toasts, onboarding, textos de marketing) no método DaVinci. Troca frases vagas de IA por fatos específicos, mantém o vocabulário do usuário e a consistência de ações, e deixa o texto pronto para i18n em português do Brasil.
---

# Texto de interface DaVinci

Texto genérico denuncia a IA tanto quanto o gradiente roxo. Palavras numa
interface existem para facilitar entender e usar. Leia o DAVINCI.md
(público, personalidade) antes.

## 1. Detecte o texto de IA

Troque sempre que aparecer:
- Verbos de palco: "Eleve", "Transforme", "Desbloqueie", "Potencialize",
  "Revolucione", "Descubra o poder de".
- Adjetivos sem prova: inovador, robusto, seamless, de ponta, completo,
  intuitivo, poderoso, all-in-one.
- Estruturas: "Não é só X, é Y"; "X que você precisa"; tríades de
  adjetivos; perguntas retóricas em série; "Pronto para...?" em todo CTA.
- Emojis como marcadores; ✨ em títulos; exclamações em mensagem de sistema.
A correção é sempre um fato: número, prazo, nome, lugar, mecanismo.
"Soluções inovadoras para sua empresa" → "Folha fechada em 2 dias úteis,
com conferência automática do eSocial".

## 2. Regras de microcopy

- **Botão diz o que acontece**: "Enviar proposta", "Salvar alterações",
  "Excluir 3 arquivos". Nunca "Enviar", "OK", "Sim", "Clique aqui".
- **A ação mantém o nome no fluxo**: botão "Publicar" → toast "Publicado"
  → histórico "Publicado por Ana às 14:32".
- **Termos do usuário**, não do sistema: "notificações", não "webhooks";
  "cliente", não "entidade".
- **Voz ativa, frases curtas**, caixa de sentença (só a primeira letra
  maiúscula) em títulos e botões.
- **Reticências** em itens que pedem mais entrada ("Renomear…") e em
  processos ("Salvando…").
- **Links com destino no texto**: "Ver política de reembolso", não
  "Saiba mais" repetido.

## 3. Erros

Formato: o que aconteceu + o que fazer, na voz da interface, sem pedir
desculpas e sem culpar o usuário.
- "Algo deu errado" → "Não conseguimos salvar porque a conexão caiu. Suas
  alterações estão guardadas neste navegador. Tentar de novo".
- "Campo inválido" → "Informe o CPF com 11 números".
- "Erro 403" → "Você não tem permissão para aprovar pagamentos. Peça
  acesso a um administrador da conta".

## 4. Vazios, sucesso e confirmação

- Vazio diz por que está vazio e qual a próxima ação: "Nenhum pedido ainda.
  Os pedidos aparecem aqui quando um cliente compra. Criar pedido manual".
- Sucesso confirma o que aconteceu e o que muda: "Convite enviado para
  ana@exemplo.com. Ela tem 7 dias para aceitar".
- Confirmação destrutiva nomeia objeto e consequência no título e no botão.

## 5. Marketing (LP e institucional)

Título = promessa específica. Subtítulo = como, para quem. Prova logo em
seguida. Sem "Bem-vindo ao...". Cada frase sobrevive à pergunta "e daí?".

## 6. Pronto para i18n

- Nenhum texto fixo no componente, inclusive `alt`, `aria-label`, erros e
  títulos de página.
- Mensagens com variáveis inteiras (ICU), não frases montadas por
  concatenação. Plural com ICU (`{n, plural, one {# pedido} other {# pedidos}}`).
- Datas, números e moeda com `Intl` (16/12/2026, 1.234,56, R$ 10,00).
- Layout aguenta texto 30 a 40% maior.

## Saída

Tabela **Antes / Depois / Por quê**, uma linha por texto, agrupada por
tela. Se faltar informação para ser específico, marque `[FALTA: prazo real
de entrega]` em vez de inventar.
