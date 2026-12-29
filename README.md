# Nudge (site)

Site do **Nudge**, o app Android que organiza afazeres e hábitos em três
montes de cartas, um para cada nível de energia. O app nativo fica em outro
repositório (`nudge-android`).

Até dezembro de 2026 este repositório era o próprio app (PWA, e na Play Store
via TWA). Agora o site tem só:

| Endereço | O que é |
|---|---|
| `/` | Landing page. Aberta pelo app antigo (TWA), vira o aviso para atualizar na Play Store |
| `/privacy` | Política de privacidade |
| `/migrar` | Entrega ao app nativo as cartas da versão anterior (enquanto o app publicado tiver "Trazer minhas cartas da versão anterior") |

Como funciona e como publicar: [ARQUITETURA.md](ARQUITETURA.md). Regras para agentes: [AGENTS.md](AGENTS.md).

## O que não pode sair por enquanto

-   `public/sw.js`: substitui o service worker da versão web, que servia o app
    antigo do cache. Sem ele, quem usava a versão antiga não vê o aviso.
-   `public/.well-known/assetlinks.json`: liga o site ao app na Play Store.
-   As cartas no `localStorage` (`nudge_tasks`): o site só lê, nunca escreve.

## Rodar

``` bash
npm install
npm run dev          # http://localhost:3000
npm test             # testes unitários
npm run build        # gera dist/, com o texto de cada página no HTML
npm run test:e2e     # testes no navegador (rode o build antes)
npm run smoke        # confere o site no ar
```

Push na `main` publica sozinho na Cloudflare. Precisa do Node 22.19 ou mais novo.

Para ver o aviso do app antigo, abra `/?source=twa`. O aviso vale até fechar a aba.

## Licença

© 2026 Carolina Oliveira. Todos os direitos reservados.

O código está disponível para visualização, mas não é permitido uso ou redistribuição sem autorização.
