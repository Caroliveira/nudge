# Arquitetura

## Visão geral
Site estático na Cloudflare (Workers static assets, sem código no servidor, sem banco e sem API) em **https://nudge.linaoliveira.dev**. Feito com Vite 8, React 19, TypeScript 6 e Tailwind 4. O app de verdade é o `nudge-android` (Kotlin + Compose), que não usa a internet.

## Páginas
| Endereço | Arquivo servido | O que é |
|---|---|---|
| `/` | `index.html` | Página de apresentação, com a prévia do baralho. Aberta pela versão antiga do app (`/?source=twa` ou o referrer do app), vira o aviso para atualizar |
| `/privacy` | `privacy.html` | Política de privacidade (o app e o site) |
| `/organizar-tarefas-de-casa`, `/app-de-tarefas-diarias-gratis`, `/app-de-tarefas-para-tdah` | `<endereço>.html` | Guias, um por busca real (`src/guides.ts`, textos em `guides.*` no `pt.ts`), com `FAQPage` e `BreadcrumbList` no JSON-LD |
| `/migrar` | `migrar.html` | Entrega ao app nativo as cartas da versão web (só durante o teste). Renderizada só no navegador |
| qualquer outro | `404.html`, com status 404 | Página não encontrada |

Cada página é um arquivo próprio, com o `<head>` dela e o texto já no HTML, para o Google e as IAs lerem sem JavaScript. No navegador, o `main.tsx` desenha a página por cima (`createRoot`, não `hydrate`, porque a versão antiga do app vê outra tela no mesmo endereço).

## Build (`npm run build`)
1. `vite build`: o app em `dist/`, com hash no nome dos arquivos.
2. `vite build --ssr src/entry-server.tsx`: a versão para gerar HTML no build.
3. `node scripts/prerender.mjs`: grava `index.html`, `privacy.html`, um arquivo por guia, `404.html` e `migrar.html`, cada um com seu `<head>` e seu texto, e o `sitemap.xml` (só as páginas de busca).

## Pastas
- `src/pages/`: uma página por arquivo. `src/components/`: o que é compartilhado; `preview/` é a prévia do baralho da página inicial.
- `src/text/pt.ts`: todos os textos. `src/seo.ts`: título, descrição, prévia de link, JSON-LD e sitemap.
- `src/utils/platform.ts`: reconhece a versão antiga do app. `src/utils/migration.ts`: a passagem das cartas. `src/utils/channel.ts`: o canal do `?ref=` que vai no botão da loja. `src/utils/storeTap.ts`: conta os toques nesse botão.
- `public/`: arquivos servidos como estão. `taps/` tem um arquivo por canal: cada toque no botão da loja busca um, e a central lê quantas vezes ele foi pedido na contagem da Cloudflare (`httpRequestsAdaptiveGroups`, por endereço). Canal novo na contagem: arquivo novo ali e o nome em `TAP_SOURCES`. `_headers` (cabeçalhos de segurança e cache), `sw.js` (aposenta o service worker da versão web), `.well-known/assetlinks.json` (liga o site ao app), `og-image.png` (prévia de link, a mesma arte da Play Store), `robots.txt`.
- `e2e/`: testes no navegador. `scripts/`: build, `smoke` e o guarda da publicação.

## Publicação
- **Push na `main` publica sozinho** pelo Workers Builds da Cloudflare: comando de build `npm run cf:build` (roda `npm run check` e depois `npm run build`) e `npx wrangler deploy`. A configuração do build fica no painel da Cloudflare (Workers → nudge → Settings → Build).
- `wrangler.jsonc`: só arquivos estáticos (`dist/`), `not_found_handling: "404-page"`, logs ligados (`observability`).
- O GitHub Actions (`.github/workflows/ci.yml`) roda em todo push e pull request, só em Linux: `npm audit`, estilo, tipos, testes com cobertura, build e Playwright. Depois do push na `main`, o job `smoke` espera a Cloudflare servir o mesmo build e confere o site no ar.
- Dependabot (`.github/dependabot.yml`): pacotes toda semana e as ações do GitHub todo mês.
- Node 22.19 ou mais novo (`.nvmrc`): o wrangler não roda em versões mais antigas.

## Segurança e privacidade
- `public/_headers`: HSTS, CSP (só scripts do próprio site e o do Web Analytics da Cloudflare; fontes do Google), `nosniff`, `X-Frame-Options`, `Referrer-Policy` e `Permissions-Policy`. Conferidos pelo `e2e/headers.spec.ts` e pelo `smoke`.
- Nenhum segredo: o site não tem chave, banco nem formulário. O formulário de sugestões é do Google Formulários e abre fora do site.
- O redirecionamento de `http://` para `https://` é da zona `linaoliveira.dev` ("Always Use HTTPS"), não deste código.
- Observabilidade: o UptimeRobot confere o site a cada 5 minutos, e o `smoke` roda depois de cada publicação. Sem alerta de erro nem `/api/erro`: não há código rodando no servidor.

## Testes
- **Unidade (Vitest + Testing Library, jsdom):** `npm test`; `npm run test:coverage` exige 85%.
- **Navegador (Playwright + axe):** `npm run test:e2e`. Serve o `dist/` com o `wrangler dev` (os mesmos `_headers` e a mesma página 404 da Cloudflare) na porta 4318, num celular de 375 px e num computador. Confere a prévia até o botão da Play Store, WCAG 2.2 AA em todas as páginas, o texto no HTML sem JavaScript, título, descrição, JSON-LD e sitemap, cabeçalhos, cache e a página 404. Rode `npm run build` antes.
- **Smoke:** `npm run smoke` (produção) ou `SMOKE_URL=http://127.0.0.1:4318 npm run smoke`.
