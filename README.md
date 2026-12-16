<div align="center">

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="assets/fluxo.png">
  <img src="assets/fluxo.gif" width="800" alt="Animação em estilo planta técnica: uma folha percorre seis estações em arco (contexto, direção, sistema, construção, crítica e entrega), ganhando conteúdo, cor, grade e blocos; na crítica uma lupa marca e corrige um problema e na entrega a folha recebe o carimbo aprovado e os selos axe, Lighthouse e teclado.">
</picture>

# DaVinci skills

**Skills para o Claude (e outros agentes) criarem interfaces sem cara de IA,<br>na web, no Android e no iOS, com WCAG 2.2 AA, heurísticas de Nielsen e entrega medida.**

[Instalar](#instalar) · [As 19 skills](#as-19-skills) · [Como usar](#como-usar) · [Benchmark](docs/benchmark.md) · [Animações ao vivo](https://dssiqueira.github.io/davinci-skills/demo/)

</div>

---

Peça uma landing page a qualquer modelo, sem mais contexto, e ela volta
parecida: gradiente roxo-azul, título enorme centralizado, dois botões,
seis cards iguais com ícone de foguete e "Eleve seu negócio". Não é falta de
capacidade do modelo. É falta de **contexto, de intenção e de um portão de
qualidade**.

O DaVinci é um método em forma de skills. Ele faz o agente começar pelo
assunto do cliente, decidir uma direção visual que só serve àquele brief,
montar um sistema de tokens com contraste verificado, construir com as
regras do tipo de projeto e só entregar depois de passar por axe,
Lighthouse, teclado e leitor de tela, com relatório.

## De padrão a intenção

<div align="center">
<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="assets/transformacao.png">
  <img src="assets/transformacao.gif" width="800" alt="Uma página genérica com gradiente roxo-azul, título centralizado, dois botões em pílula e seis cards iguais se desmonta no espaço e se remonta em outra página: fundo azul de planta, título alinhado à esquerda, um bloco de imagem em destaque, chamada para ação com cantos retos, lista e cotas de construção.">
</picture>
</div>

Antes de construir, a `davinci-direcao` gera 2 ou 3 direções e testa cada
uma contra os **defaults atuais de modelos**: gradiente roxo-azul; creme com
serifa e terracota; preto com um acento verde-ácido; jornal falso com
filetes; kit SaaS de cards iguais; rótulo em caixa alta acima de todo
título; "A · B · C"; "→" em todo botão; uma palavra do título em itálico;
01 / 02 / 03 em conteúdo que não é sequência. Qualquer um deles pode ser a
escolha certa, se o brief pedir. O que não pode é aparecer por omissão.

## Três eixos, um roteador

<div align="center">
<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="assets/eixos.png">
  <img src="assets/eixos.gif" width="800" alt="Esfera armilar com o núcleo davinci, um anel interno de plataformas (responsivo, android, ios) e três anéis: etapas, tipos de projeto e disciplinas. Para o pedido refaça a landing do escritório, um pulso acende em ordem davinci, contexto, direção, landing, responsivo, texto, crítica e entrega, enquanto a lista dos passos aparece à esquerda.">
</picture>
</div>

As skills se organizam em três eixos, mais a plataforma. A skill `davinci`
lê o pedido e combina **uma etapa**, **um tipo de projeto** (ou a
plataforma, no app nativo) e **no máximo duas disciplinas**. Todo projeto
web passa também pela `davinci-responsivo`. Carregar tudo de uma vez vira
lista de checagem sem foco.

## As 19 skills

### Roteador

| Skill | Use quando |
|---|---|
| [`davinci`](skills/davinci/SKILL.md) | Não está claro por onde começar. Lê o `DAVINCI.md`, descobre a etapa e chama as skills certas. |

### Etapas

| Skill | Use quando | Entrega |
|---|---|---|
| [`davinci-contexto`](skills/davinci-contexto/SKILL.md) | Antes de qualquer tela nova | `DAVINCI.md` com brief em uma frase, personalidade com opostos, inventário de conteúdo real, referências e restrições |
| [`davinci-direcao`](skills/davinci-direcao/SKILL.md) | Definir a cara do projeto, ou quando "parece IA" | 2 ou 3 direções com paleta, tipo, wireframe ASCII e elemento-assinatura, testadas contra os defaults |
| [`davinci-sistema`](skills/davinci-sistema/SKILL.md) | Transformar a direção em tokens | Tokens semânticos, tabela de contraste, escala tipográfica e de espaço, regras de componente |
| [`davinci-critica`](skills/davinci-critica/SKILL.md) | Revisar uma tela, código ou URL | Placar, sinais de IA, 10 heurísticas, estados, problemas P0 a P3 com Antes / Depois / Por quê |
| [`davinci-entrega`](skills/davinci-entrega/SKILL.md) | Fechar e liberar | axe, Lighthouse, checagem manual, checklist, portão e relatório |

### Tipos de projeto

| Skill | Para |
|---|---|
| [`davinci-landing`](skills/davinci-landing/SKILL.md) | Páginas de campanha, produto e captação: narrativa de seções, CTA, prova social, hero como LCP |
| [`davinci-institucional`](skills/davinci-institucional/SKILL.md) | Empresas, órgãos públicos, ONGs: tarefas do visitante, arquitetura de informação, eMAG, governança |
| [`davinci-portal`](skills/davinci-portal/SKILL.md) | Notícias, blogs, documentação: templates, hierarquia editorial, leitura longa, busca, publicidade sem CLS |
| [`davinci-painel`](skills/davinci-painel/SKILL.md) | Painéis e SaaS logado: objetos, densidade, tabelas acessíveis, ações destrutivas, gráficos, INP |

### Mobile e plataformas

| Skill | Para |
|---|---|
| [`davinci-responsivo`](skills/davinci-responsivo/SKILL.md) | Web no celular e no tablet: mobile-first, container queries, `dvh` e safe areas, toque, teclado virtual, tabelas e teste em aparelho real |
| [`davinci-android`](skills/davinci-android/SKILL.md) | Apps Android: Material 3 com a marca, window size classes, edge-to-edge e voltar preditivo do Android 16, 48 dp, TalkBack |
| [`davinci-ios`](skills/davinci-ios/SKILL.md) | Apps iOS e iPadOS: HIG, navegação nativa, Liquid Glass com legibilidade, Dynamic Type até AX5, 44 pt, VoiceOver, rótulos da App Store |

### Disciplinas

| Skill | Cuida de |
|---|---|
| [`davinci-acessibilidade`](skills/davinci-acessibilidade/SKILL.md) | Auditoria WCAG 2.2 AA com amostra declarada, critérios novos da 2.2 e padrões APG |
| [`davinci-texto`](skills/davinci-texto/SKILL.md) | Microcopy, erros, vazios, CTAs e texto de marketing sem frases de IA; pronto para i18n |
| [`davinci-movimento`](skills/davinci-movimento/SKILL.md) | Decidir se, por que, como e quanto anima; reduced-motion; só `transform` e `opacity` |
| [`davinci-formularios`](skills/davinci-formularios/SKILL.md) | Campos, validação, erros, login acessível (3.3.8), entrada redundante (3.3.7) |
| [`davinci-estados`](skills/davinci-estados/SKILL.md) | Carregando, vazio (3 tipos), erro, parcial, sucesso, offline e sem permissão |
| [`davinci-performance`](skills/davinci-performance/SKILL.md) | LCP, INP e CLS com evidência de campo e laboratório, peso e terceiros |

## Instalar

### Claude Code (plugin)

```text
/plugin marketplace add dssiqueira/davinci-skills
/plugin install davinci-skills@davinci
```

### Claude Code (manual)

```bash
git clone https://github.com/dssiqueira/davinci-skills
cp -r davinci-skills/skills/* ~/.claude/skills/
```

Para um projeto só, copie para `.claude/skills/` na raiz do repositório.

### Claude.ai e app do Claude

Gere um `.zip` por skill e envie em **Personalizar → Skills → + → Criar
skill → Enviar uma skill** (ou em **Plugins → Adicionar**, onde já aparece
essa opção). A pasta dentro do zip precisa ter o mesmo nome da skill.

```bash
./scripts/empacotar.sh   # cria dist/davinci-*.zip
```

### Outros agentes (Cursor, Codex, Gemini CLI, Copilot)

```bash
npx skills add dssiqueira/davinci-skills
```

As skills seguem o formato aberto [Agent Skills](https://agentskills.io/):
uma pasta com um `SKILL.md` e cabeçalho `name` e `description`.

## Como usar

Fale normalmente; as skills são escolhidas pela descrição. Ou chame pelo nome.

```text
Vamos refazer a landing do escritório de contabilidade.
→ davinci → davinci-contexto → davinci-direcao → davinci-landing + davinci-texto

Revisa a tela de checkout do app no iPhone?
→ davinci-critica + davinci-ios + davinci-formularios

No celular o menu cobre o botão de comprar e o teclado esconde o campo.
→ davinci-responsivo

Essa tela de pedidos está com cara de template. Critica?
→ davinci-critica + davinci-painel

Os erros do cadastro estão confusos e o leitor de tela não anuncia nada.
→ davinci-formularios + davinci-acessibilidade

Está pronto para entregar?
→ davinci-entrega
```

### O arquivo `DAVINCI.md`

Todas as skills leem e atualizam um arquivo na raiz do projeto. É a memória
que impede a próxima sessão de desfazer o que foi decidido.

```markdown
# DAVINCI.md
## Projeto
Tipo: landing page | Stack: Astro + CSS | Idiomas: pt-BR
## Brief
Contadores de escritórios pequenos precisam fechar a folha sem retrabalho;
prometemos fechamento em 2 dias úteis.
## Personalidade
- preciso, não frio
- próximo, não informal
- calmo, não lento
## Conteúdo
| Item | Existe? | Fonte | Observação |
| Caso com resultado | Sim | Escritório Lima, 2025 | 5 → 2 dias |
| Depoimento com nome | Não | | [FALTA] |
## Direção
Prancheta: a página se comporta como uma folha técnica com cotas e carimbo.
## Tokens
Raio 0 em superfícies; sombra só em menu e modal; ação #C2410C (5,1:1 no branco).
## Decisões
- 2026-12-16: sem vídeo no hero porque o LCP mobile passou de 3 s.
## Já tentado e descartado
- Fundo creme com serifa: lembrava outros escritórios.
```

## Regras que valem em todas as skills

- **Conteúdo real primeiro.** Sem lorem ipsum. Lacuna vira `[FALTA: ...]`;
  depoimento, número e logo de cliente nunca são inventados.
- **Evidência.** Todo problema aponta arquivo e linha, seletor, texto exato
  ou captura, e diz se foi *verificado* ou *inferido*.
- **Gravidade única:** P0 bloqueia, P1 grave, P2 moderado, P3 polimento.
- **Correção em Antes / Depois / Por quê.**
- **Olhar o resultado** em 375, 768 e 1440 px antes de dizer que terminou.

### Metas padrão

| Item | Meta |
|---|---|
| Acessibilidade | WCAG 2.2 AA; axe sem violações sérias ou críticas; Lighthouse Acessibilidade 100 |
| Performance (p75, mobile) | LCP ≤ 2,5 s · INP ≤ 200 ms · CLS ≤ 0,1 · Lighthouse 90+ |
| Toque | Web: 24x24 px mínimo e 44x44 px nas ações principais no mobile · Android: 48 dp · iOS: 44 pt |
| Identidade | No máximo um sinal de cara de IA por tela, e com justificativa |

## De onde veio

Antes de escrever, analisamos as skills e regras públicas mais usadas de
design e frontend: a `frontend-design` da Anthropic, Impeccable, as Web
Interface Guidelines da Vercel, as Web Quality Skills do Addy Osmani,
AccessLint, a skill de design engineering do Emil Kowalski,
interface-design, UI UX Pro Max, anti-ui-slop, Taste Skill, 21st MCP e
coleções de regras do Cursor. Para mobile, as diretrizes oficiais do
Material 3, da documentação do Android e das Human Interface Guidelines da Apple. O que adotamos de cada uma, e o que deixamos
de fora, está em [docs/benchmark.md](docs/benchmark.md).

## As animações

As três animações deste README são cenas em [Three.js](https://threejs.org/)
desenhadas como planta técnica, em [`demo/cenas.js`](demo/cenas.js). Elas
são determinísticas (cada quadro é função do tempo), o que permite rodar ao
vivo em [`demo/`](https://dssiqueira.github.io/davinci-skills/demo/) e
exportar os GIFs quadro a quadro. Quem usa *reduzir movimento* no sistema
vê um quadro parado aqui e na página ao vivo, que também tem botão de pausa.

## Contribuir

Abra uma issue com o caso: o pedido, o que a skill fez e o que deveria ter
feito. Regras novas entram só se forem verificáveis (um número, um critério,
um exemplo de Antes / Depois).

## Licença

[MIT](LICENSE). As fontes Barlow em `demo/fontes/` são da
[Tribe Type](https://github.com/jpt/barlow), sob a SIL Open Font License.
