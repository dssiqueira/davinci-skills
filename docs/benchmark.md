# Benchmark: skills e prompts públicos de design, frontend, UX e acessibilidade

Feito em dezembro de 2026 para redesenhar as skills DaVinci. As três skills
originais (briefing, revisão, entrega) cobriam o fluxo, mas eram rasas: sem
arquivo de contexto, sem direção visual, sem sistema de tokens, sem regras
por tipo de projeto e sem profundidade por disciplina.

## O que foi analisado

| Fonte | O que é | O que adotamos | O que deixamos de fora |
|---|---|---|---|
| [Anthropic `frontend-design`](https://github.com/anthropics/skills/tree/main/skills/frontend-design) | Skill oficial de direção visual para interfaces novas | Ancorar o design no assunto do cliente; plano de tokens antes do código; revisar o plano contra "o que eu faria para qualquer pedido parecido"; a calibração atual dos defaults (creme + terracota, preto + acento ácido, jornal falso, kit SaaS, cromo de template); ousadia em um lugar só; texto como design | Nada relevante; virou a base da `davinci-direcao` |
| [Impeccable](https://github.com/pbakaus/impeccable) (Paul Bakaus) | Pacote com 24 comandos de design, crítica, auditoria e detector determinístico de "slop" | Arquivo de contexto lido por todas as skills (lá `PRODUCT.md`/`DESIGN.md`, aqui `DAVINCI.md`); separar crítica (UX) de auditoria (técnica); gravidade P0 a P3; alvo estreito rende mais que a página toda; detector no portão de entrega | Os 24 verbos (`bolder`, `quieter`...). Preferimos menos skills, organizadas por etapa, tipo e disciplina |
| [Vercel Web Interface Guidelines](https://github.com/vercel-labs/web-interface-guidelines) e [`web-design-guidelines`](https://github.com/vercel-labs/agent-skills) | Lista viva de 100+ regras concretas de interação, animação, layout, conteúdo, formulários e performance | Regras verificáveis: alvo 24/44 px, input 16 px no mobile, não bloquear colar, estado na URL, atraso mínimo de skeleton, reticências em "Salvando…", confirmar destrutivo ou desfazer, `tabular-nums` | Regras específicas de Next.js/React fora do escopo de design |
| [Web Quality Skills](https://github.com/addyosmani/web-quality-skills) (Addy Osmani) | Skills de performance, Core Web Vitals, acessibilidade, SEO e boas práticas, guiadas por medição | Evidência primeiro, com os quatro tipos (campo CrUX, RUM, laboratório, código) explícitos; WCAG 2.2 organizado por POUR com os critérios novos; a base da `davinci-performance` | SEO e segurança, que não são foco do DaVinci |
| [AccessLint skills](https://github.com/AccessLint/skills) | Scan, inspeção, auditoria WCAG-EM, correção e diff de acessibilidade | Amostra declarada (WCAG-EM); dizer o que precisa de revisão humana; listar o que não foi testado | Dependência de MCP próprio |
| [Emil Kowalski `emil-design-eng`](https://emilkowal.ski/skill) | Filosofia de design engineering: animação, polimento, detalhes | Roteiro de decisão de animação (frequência, propósito, curva, duração); não animar ação de teclado; nada nasce de `scale(0)`; popover cresce do gatilho; formato Antes / Depois / Por quê | Técnicas avançadas de `clip-path` e gestos, detalhadas demais para o escopo |
| [interface-design](https://github.com/Dammyjay93/interface-design) | Skill para produto e painéis com memória de decisões | Memória de decisões entre sessões; densidade como decisão em px; nativo → primitiva → feito à mão; "onde os defaults se escondem" | Foco exclusivo em produto; o DaVinci cobre também sites |
| [UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | Base de dados com 80 estilos, 194 paletas e regras por setor | Lista de anti-padrões e checklist pré-entrega | Escolher estilo por catálogo (glassmorphism, bento, neumorphism por setor). É exatamente o caminho que produz cara de IA |
| [anti-ui-slop (UIZZE)](https://github.com/github/awesome-copilot/tree/main/skills/anti-ui-slop) | Skill com playbooks por modo e portão final | Carregar um playbook por pedido (aqui: uma skill de tipo e no máximo duas disciplinas); renderizar e inspecionar antes de entregar | Dependência de MCP pago |
| [Taste Skill](https://github.com/Leonxlnx/taste-skill) | Skill para sites de empresa com verificador no navegador | Portão de entrega verificado em navegador real | Regras fixas de estética ("uma seção por tela") que viram outro template |
| [21st MCP](https://21st.dev/mcp) e [React Bits](https://reactbits.dev/) | Catálogos de componentes e efeitos | Usar como matéria-prima com crivo: trocar pelo sistema de tokens, a11y, reduced-motion, um efeito por página | Copiar o visual padrão |
| [Material 3](https://m3.material.io/), [Android 16](https://android-developers.googleblog.com/2025/06/android-16-is-here.html) e documentação de acessibilidade do Android | Diretrizes oficiais de app Android | Window size classes, edge-to-edge e voltar preditivo obrigatórios com alvo API 36, apps que ignoram trava de orientação em telas ≥ 600 dp, 48 dp, texto em sp, TalkBack, `announceForAccessibility` descontinuado | Usar o kit Material sem marca (FAB em toda tela, cards iguais) |
| [Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines/) e [rótulos de acessibilidade da App Store](https://developer.apple.com/help/app-store-connect/manage-app-accessibility/overview-of-accessibility-nutrition-labels) | Diretrizes oficiais da Apple | Navegação nativa, Liquid Glass só na camada de controle, Dynamic Type até AX5, 44 pt, VoiceOver, preferências de acessibilidade, declarar só o que foi testado | Imitar o vidro com blur próprio |
| [Awesome Cursor Rules](https://github.com/PatrickJS/awesome-cursorrules) e regras `.mdc` | Coleção de regras por stack | Regras escopadas por tipo de arquivo; tom imperativo e curto | A maioria trata de convenção de framework, não de design |

## Padrões que se repetem nas melhores

1. **Contexto antes de tela.** Todas as que funcionam começam lendo o projeto
   e escrevendo um arquivo de contexto.
2. **Plano, revisão do plano, construção, crítica.** Duas passadas, com a
   pergunta "isso é um default?" no meio.
3. **Regras verificáveis, não adjetivos.** "24x24 px", "4,5:1",
   "≤ 200 ms", não "acessível" e "rápido".
4. **Evidência e gravidade.** Achados com local exato, ferramenta que
   confirmou e prioridade.
5. **Uma coisa por vez.** Um playbook, um alvo estreito, um efeito-assinatura.
6. **Olhar o resultado.** Renderizar e inspecionar antes de dizer pronto.

## Como isso virou o DaVinci 2

| Eixo | Skills |
|---|---|
| Roteador | `davinci` |
| Etapas | `davinci-contexto`, `davinci-direcao`, `davinci-sistema`, `davinci-critica`, `davinci-entrega` |
| Tipos de projeto | `davinci-landing`, `davinci-institucional`, `davinci-portal`, `davinci-painel` |
| Mobile e plataformas | `davinci-responsivo`, `davinci-android`, `davinci-ios` |
| Disciplinas | `davinci-acessibilidade`, `davinci-texto`, `davinci-movimento`, `davinci-formularios`, `davinci-estados`, `davinci-performance` |

O que o DaVinci tem que as outras não juntam: português do Brasil e
contexto brasileiro (eMAG, LBI 13.146/2015, LGPD, formatos de data, moeda,
CPF e CEP), WCAG 2.2 AA como piso em todas as skills, regras por tipo de
projeto e o portão de entrega com relatório obrigatório.
