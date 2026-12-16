---
name: davinci-formularios
description: Use ao criar ou revisar formulários e fluxos de entrada de dados (contato, cadastro, login, checkout, filtros, configurações, formulários longos de painel). Cobre campos e rótulos, autocomplete, máscaras, validação e mensagens de erro, resumo de erros, login acessível (WCAG 3.3.8), entrada redundante (3.3.7), envio, rascunho e estados, com marcação acessível.
---

# Formulários DaVinci

Formulário é onde a interface pede algo ao usuário. Cada campo precisa
justificar a existência. Leia o DAVINCI.md antes.

## 1. Corte antes de desenhar

Para cada campo: quem usa este dado e para quê? Se ninguém usa, sai.
Opcional que quase ninguém preenche, sai ou vai para depois. Diga no topo
quanto tempo leva e o que acontece depois do envio.

## 2. Campos

- `<label>` visível e ligado (`for`/`id`) em todo campo. Placeholder não é
  rótulo e some ao digitar.
- Obrigatório indicado em texto ("obrigatório") ou marque os opcionais, se
  forem minoria. Asterisco colorido sozinho não basta.
- Tipo certo: `type="email"`, `tel`, `url`, `inputmode="numeric"` para
  CPF, CEP e cartão (não `type="number"`).
- `autocomplete` correto (`name`, `email`, `tel`, `postal-code`,
  `street-address`, `cc-number`, `one-time-code`, `current-password`,
  `new-password`).
- Fonte do campo com 16 px ou mais no mobile (evita zoom no iOS).
- Largura do campo sugere o tamanho da resposta (CEP curto, endereço longo).
- Máscara que aceita colar com ou sem pontuação; nunca bloqueie colar.
- Campos relacionados em `<fieldset>` com `<legend>` (endereço, rádios).
- Hint persistente ligado por `aria-describedby` ("Use 8 ou mais
  caracteres").

## 3. Validação

- Valide ao sair do campo e ao enviar; nunca a cada tecla (exceto força de
  senha e limites de caracteres, de forma não intrusiva).
- Erro some assim que corrigido; o valor digitado nunca é apagado.
- Mensagem: o que está errado + como corrigir, ao lado do campo, ligada por
  `aria-describedby`, com `aria-invalid="true"`, ícone além da cor.
- No envio com erros: foco vai para um resumo no topo
  (`role="alert"` ou foco no título do resumo) com links para cada campo.
  Em formulário curto, foco direto no primeiro campo com erro.
- Validação de servidor volta com a mesma qualidade da de cliente.

## 4. WCAG 2.2: os dois critérios novos de formulário

- **3.3.7 Entrada redundante:** dado já informado no fluxo vem preenchido
  ou selecionável ("Endereço de cobrança igual ao de entrega").
- **3.3.8 Autenticação acessível:** sem teste cognitivo obrigatório. Permita
  colar senha e código, gerenciador de senhas, passkeys ou link mágico.
  CAPTCHA de quebra-cabeça precisa de alternativa. Código de verificação
  com `autocomplete="one-time-code"`.

## 5. Envio

- Botão diz a ação ("Criar conta", "Pagar R$ 120,00"); não desabilite o
  botão antes do envio (impede descobrir o erro); mostre erros ao clicar.
- Durante o envio: botão com indicador e texto "Enviando…", sem perder o
  rótulo; bloqueie duplo envio.
- Sucesso: confirmação perto da ação ou página de sucesso com o que
  acontece depois e próximo passo; anunciado (`role="status"`).
- Falha: mensagem acionável, dados preservados, tentar de novo.

## 6. Formulários longos (painel, cadastro)

Seções com título; progresso em passos só se a ordem importar; rascunho
automático com "Salvo às 14:32"; aviso ao sair com alterações; revisar
antes de enviar; tempo de sessão avisado e estendível.

## 7. Controles

Rádio para até 5 opções mutuamente exclusivas, select acima disso,
combobox com busca acima de ~15. Checkbox para sim/não independente;
switch só para efeito imediato. Data: campo de texto com formato claro ou
date picker acessível; nunca só calendário.

## Saída

Lista de problemas por campo (Antes / Depois / Por quê) e, se pedido, o
markup corrigido de um campo completo com rótulo, hint, erro e ARIA.
