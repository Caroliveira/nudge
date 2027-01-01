# AGENTS.md: como trabalhar neste projeto

Manual para agentes de IA (Claude Code e outros) que mexem no **site do Nudge**. Leia antes de qualquer tarefa.

## Leia também
- [ARQUITETURA.md](ARQUITETURA.md): stack, pastas, páginas, publicação, segurança e testes.
- [docs/PRODUTO.md](docs/PRODUTO.md): para quem é, diferenciais reais e regras de cada página.
- [docs/DESIGN.md](docs/DESIGN.md): marca, cores, componentes e acessibilidade.
- [README.md](README.md): visão geral para pessoas e comandos.

Se uma regra destes arquivos mudar durante o trabalho, **atualize o arquivo na mesma tarefa**.

## Contexto que não pode ser esquecido
- **O Nudge é um app Android** (repositório `nudge-android`). Este site é só a página de apresentação, a política de privacidade e duas pontes com a versão antiga do app. Não é mais o app.
- **Quem ainda tem a versão antiga** (o site dentro do app, TWA) abre este site e precisa ver o aviso para atualizar. Não remova `public/sw.js`, `public/.well-known/assetlinks.json` nem o aviso (`/?source=twa`) enquanto houver gente nessa versão.
- **As cartas da versão web ficam no `localStorage` do aparelho** (`nudge_tasks`). O site só lê, nunca escreve nem apaga.
- `/migrar` e "Trazer minhas cartas da versão anterior" são temporários. O app publicado (2.2.0) ainda abre essa página: ela só sai depois que uma versão sem o botão estiver na loja.
- **Sem dado de ninguém:** nada de login, banco, formulário próprio ou ferramenta de análise no código. As visitas são contadas pelo Web Analytics da Cloudflare, ligado na zona (não está no código). A única contagem no código é a de toques no botão da Play Store (`src/utils/storeTap.ts`): só o total por canal, sem cookie nem identificador.
- O repositório é **público**: pesquisa de mercado e preços planejados nunca entram nele (`docs/*-pesquisa-de-mercado.md` está no `.gitignore`).
- Converse com a Lina em **português do Brasil**, direto e sem jargão. Código e comentários em inglês; textos da interface em português, todos em `src/text/pt.ts`.

## Fluxo de trabalho
1. Mudança visual ou de texto: faça localmente (`npm run dev`), confira no navegador (computador e celular, 375 px) e mande print antes de propor publicar.
2. Escolhas de design: monte um comparativo lado a lado e dê uma recomendação.
3. Se a Lina disser "não altere" ou "vamos conversar", só proponha.
4. Toda mudança vem com teste, inclusive o caso que motivou a correção.
5. **Push na `main` publica sozinho** (Workers Builds da Cloudflare, ~90 s). Por isso o push só sai com o ok explícito da Lina, e vale para aquela mudança. Site estático: não tem staging.
6. Depois do push, o GitHub Actions roda os testes e o `smoke` no site no ar. Confira que passou.

## Definição de pronto
- `npm run check` (pacotes, estilo, tipos e testes unitários), `npm run test:coverage` (85% no mínimo) e `npm run test:e2e` (Playwright em 375 px e no computador, com axe WCAG 2.2 AA) passando.
- `npm run build` gera as páginas com o texto no HTML (`scripts/prerender.mjs`).
- Nenhuma violação de acessibilidade e contraste de pelo menos 4,5:1 em texto.
- Docs atualizadas se alguma regra mudou.

## Publicação (checklist)
1. Tudo em commit e os testes passando (o gancho `pre-push` roda estilo, tipos, testes e build).
2. `git push` na `main`, com o ok da Lina. A Cloudflare roda `npm run cf:build` (que roda `npm run check` antes e não publica se falhar) e `wrangler deploy`.
3. O job `smoke` do GitHub Actions espera a versão nova aparecer no site e confere páginas, 404, cabeçalhos e o redirecionamento para `https://`.
4. `npm run deploy` publica direto da máquina, só em emergência: recusa se houver mudança fora de commit e roda o `smoke` no fim.

## Regras de segurança para o agente
- **Nunca** digite senhas, códigos ou dados de pagamento. A Lina entra nas contas (Cloudflare, Play Console, GitHub).
- **Nunca** envie mensagens, e-mails ou posts em nome dela, nem ponha os dados dela em serviços externos.
- Mudança na conta da Cloudflare (zona, DNS, alertas) só com o ok da Lina, registrada em `central/cloudflare/README.md`.
- Ao mudar a CSP em `public/_headers`, rode o `npm run test:e2e`: ele falha se algo for bloqueado.

## Convenções de código
- Vite + React + TypeScript + Tailwind. Funções e componentes de função, sem classes (fora o `ErrorBoundary`).
- Textos só em `src/text/pt.ts`, lidos com `t()` e `tList()`.
- Título, descrição, prévia de link e dados estruturados de cada página só em `src/seo.ts`.
- Comentários curtos, só o porquê.
- Testes nunca com data fixa: calcule a partir de hoje.
