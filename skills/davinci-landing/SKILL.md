---
name: davinci-landing
description: Use ao criar, refazer ou revisar uma landing page (página de campanha, produto, captação ou venda) no método DaVinci. Define a narrativa de seções a partir da promessa e das provas reais, regras de CTA, formulário, prova social, performance do hero e o checklist de entrega de LP. Use junto com davinci-direcao para o visual.
---

# Landing page DaVinci

Um público, uma oferta, uma ação. Tudo que não aproxima o visitante dessa
ação sai. Leia o DAVINCI.md; sem promessa específica e provas reais, pare e
volte para `davinci-contexto`.

## 1. Comece pela mensagem, não pelo layout

Escreva antes de desenhar:
- **Promessa** (título): resultado específico, para quem, em quanto tempo.
  Ela repete a promessa do anúncio ou e-mail que trouxe o clique.
- **Prova imediata**: o fato que torna a promessa crível logo abaixo
  (número com data e fonte, cliente nomeado, demonstração).
- **Objeções reais** de vendas e suporte (preço, prazo, risco, integração,
  contrato) e a resposta factual de cada uma.
- **Ação**: verbo + resultado + o que acontece depois ("Agendar
  demonstração de 20 min. Você recebe o convite na hora.").

## 2. Narrativa de seções

Ordem padrão (mude quando o conteúdo pedir, e diga por quê):
1. Promessa e prova juntas, com o CTA principal.
2. O problema, nas palavras que o visitante usaria.
3. Como funciona, em até 3 passos, cada um com imagem real do produto.
4. Casos com nome, empresa e resultado medido.
5. Objeções respondidas com fatos.
6. CTA de novo, com o mesmo texto e destino.

Seção que não tem conteúdo real não entra. "Missão", "valores" e grade de
6 benefícios com ícones raramente sobrevivem a essa regra.

## 3. A abertura

Proibido por omissão: título enorme centralizado + subtítulo cinza + dois
botões + mockup flutuando. Abra com a coisa mais característica do assunto:
o produto fazendo o trabalho, o dado que prova a promessa, a foto que só
este cliente tem, uma demonstração interativa curta.

## 4. Conversão sem truque

- Um CTA principal; os secundários pesam visualmente menos.
- Formulário com o mínimo que vendas usa de fato. Diga quanto tempo leva.
  Detalhes em `davinci-formularios`.
- Sem pop-up de saída, chat que abre sozinho, contador falso de urgência
  ou "restam 3 vagas" inventado.
- Cookies e chat não cobrem CTA nem o foco.
- No celular, CTA ao alcance do polegar; `tel:` e WhatsApp abrem direto.
- Preço: compare planos por limite real de uso; recomende com motivo, sem
  o "mais popular" brilhando por padrão.

## 5. Prova social

Nome completo, empresa, cargo real, contexto e resultado. Número com data e
fonte ("8.412 escritórios em nov/2026"). Logo de cliente só com permissão e,
idealmente, link para o caso. Nunca invente: marque `[FALTA: ...]`.

## 6. Acessibilidade e performance específicas

- O hero é o LCP: imagem com `fetchpriority="high"`, sem `loading="lazy"`,
  AVIF/WebP com `width` e `height`; fonte do título com preload e
  `font-display: swap`.
- Vídeo de fundo: sem som, com botão de pausa visível, desligado em
  reduced-motion, e texto sobre ele com 4,5:1 em qualquer quadro (use
  camada de contraste).
- Contador animado: o valor final já está no HTML.
- "Saiba mais" repetido ganha nome único.
- Pixels, chat e A/B depois da interação; A/B no servidor para não piscar.
  Página abaixo de 1 MB transferido no mobile.

## Evite → faça

| Evite | Faça |
|---|---|
| "Transforme seu negócio com IA" | "Reduza de 5 para 2 dias o fechamento da folha" |
| Mockup de notebook flutuando | Captura real recortada no detalhe que prova a promessa |
| Faixa "empresas que confiam" | 3 logos com resultado e link para o caso |
| 10.000+ clientes | Número exato com data e fonte |
| 6 benefícios com ícones | 2 ou 3 que decidem a compra, cada um com prova |

## Checklist de LP

- [ ] Promessa específica e mensurável, alinhada ao anúncio
- [ ] Um CTA principal com verbo e resultado, repetido no fim
- [ ] Toda prova com nome, número, data ou link
- [ ] Formulário mínimo e "o que acontece depois"
- [ ] Nada se mexe sozinho sem pausa
- [ ] Lighthouse mobile: A11y 100, Performance 90+
- [ ] Eventos de conversão medidos sem bloquear o carregamento
