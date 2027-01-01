# Produto: para quem é e o que o site faz

## Para quem e por quê
O Nudge é para quem se perde em listas de tarefas longas e quer algo que respeite o dia de pouca energia. Afazeres e hábitos viram cartas em três montes (energia baixa, média e alta): a pessoa escolhe o monte do momento e o app vira uma carta por vez.

O site existe para a pessoa entender isso em 5 segundos e baixar o app na Play Store. A ação principal do site é o toque em "Baixar na Google Play".

## Diferenciais reais (os únicos que a divulgação pode usar)
- **Escolha pela energia:** três montes, uma carta por vez. Não é a hora dela? Peça outra.
- **As cartas voltam sozinhas:** cada carta pode voltar todo dia, toda semana ou todo mês, no intervalo que a pessoa escolher.
- **Tudo fica no aparelho:** sem conta, sem login, sem rastreamento e sem acesso à internet no app. Dá para guardar uma cópia das cartas (CSV).
- **Grátis e sem anúncios**, só para Android.
- Widgets na tela inicial e lembretes opcionais, agendados no próprio aparelho.

Não prometer o que o app não faz: não tem iPhone, não sincroniza entre aparelhos, não tem casa compartilhada.

## Páginas
### Início (`/`)
- Título, frase, botão da Play Store e "Grátis, sem anúncios e sem conta. Para Android."
- Prévia do baralho que dá para tocar (três montes, "Feito", "Outra", "Voltar aos montes"). Não grava nada.
- Três cartões com os diferenciais e o rodapé (privacidade e e-mail).
- Quem tinha a versão web e ainda tem cartas no aparelho vê, só no celular, quantas cartas continuam ali e como levá-las ao app.
- Aberta pela versão antiga do app: vira o aviso "O Nudge tem uma versão nova", com o botão para atualizar.

### Política de privacidade (`/privacy`)
Resumo num cartão e uma seção por assunto. Vale para o app e para o site. Data da última atualização no fim, e o rodapé com os guias.

### Guias (uma página por busca real)
Escolhidos pelas sugestões do Google em 12/12/2026. Cada um: a resposta em 2 ou 3 frases no topo, o passo a passo, perguntas frequentes, o botão da Play Store (com `utm_campaign=<guia>`, para a Play Console mostrar qual guia trouxe a instalação), os outros guias e o rodapé. Só os diferenciais reais acima; nada de prometer o que o app não faz.
| Endereço | Buscas que responde |
|---|---|
| `/organizar-tarefas-de-casa` | "app para organizar tarefas de casa", "como organizar tarefas domésticas", "cronograma de limpeza da casa" |
| `/app-de-tarefas-diarias-gratis` | "app para organizar tarefas diárias gratuito", "app de hábitos diários gratuito" |
| `/app-de-tarefas-para-tdah` | "app de tarefas para tdah", "sem energia para fazer as coisas". Diz que o Nudge não é tratamento |

Todas as páginas abertas (início, privacidade, guias) levam aos guias pelo rodapé. Passando de 5 guias, o rodapé troca a lista por um link só, "Guias", para uma página com todos. Guia não tem data: é texto que vale o ano inteiro.

### Passagem das cartas (`/migrar`)
Aberta pelo app nativo, em "Trazer minhas cartas da versão anterior", com um código no endereço. Mostra quantas cartas o aparelho guarda e as entrega ao app num toque. Sem o código, pede para abrir pelo app. A página fica enquanto a versão do app na loja tiver esse botão.

### Página não encontrada
Qualquer outro endereço: "Página não encontrada", com o link para o início. Responde 404.

## Busca (Google e IAs)
- Hoje só a página inicial e a privacidade estão no `sitemap.xml`. Próximo passo, quando a divulgação começar: uma página por busca real (ver as buscas que já aparecem no Search Console), no formato da casa (resposta no topo, passo a passo, perguntas frequentes) e terminando no botão da Play Store.
- JSON-LD na página inicial: `Organization`, `WebSite` e `MobileApplication`.

## Medição
O app não coleta nada, por escolha. As visitas do site vêm do Web Analytics da Cloudflare; instalações, aparelhos ativos e travamentos vêm da Play Console. Os toques no botão da Play Store são contados por canal, só o total (`src/utils/storeTap.ts`); o aviso de atualização da versão antiga conta à parte (`update`).

## Divulgação e origem das instalações
- Cada lugar de divulgação tem o seu link do site: `https://nudge.linaoliveira.dev/?ref=<canal>` (minúsculas, números e hífen, até 30 caracteres). A lista fica em `central/nudge/marketing/README.md`.
- O site guarda o canal durante a visita (`sessionStorage`, só naquela aba) e o botão da loja manda para a Play Store como `utm_source`; num guia, o guia vai como `utm_campaign`. Sem canal, a origem é `site`. Fora isso, o canal só escolhe em qual contagem de toques entra (`src/utils/channel.ts`).
- A Play Console mostra as instalações por origem (Aquisição de usuários, por campanha UTM), mas só a partir da publicação: o link de teste não leva origem.
