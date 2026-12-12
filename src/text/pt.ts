/**
 * Every text the site shows. Nudge is Portuguese only: edit the strings here.
 *
 * Use `{{name}}` for values filled in by `t(key, { name })`. A key ending in `_other` is the
 * plural used when `count` is not 1 (e.g. `migrate.found` / `migrate.found_other`).
 */
export const pt = {
  back: "Voltar",
  seo: {
    home: {
      title: "Nudge: uma carta por vez, no ritmo da sua energia",
      description: "Seus afazeres e hábitos viram cartas em três montes, um para cada nível de energia. Você escolhe o monte do momento e o Nudge vira uma carta por vez."
    },
    privacy: {
      title: "Política de Privacidade | Nudge",
      description: "O Nudge não coleta, não vende e não compartilha seus dados. Sem conta e sem login: suas cartas ficam só no seu aparelho."
    },
    notFound: { title: "Página não encontrada | Nudge" },
    migrate: { title: "Suas cartas da versão anterior | Nudge" },
    imageAlt: "Nudge: três cartas em leque e a frase “Uma carta por vez, do tamanho da sua energia”."
  },
  landing: {
    title: "Uma carta por vez, no ritmo da sua energia",
    subtitle: "Seus afazeres e hábitos viram cartas em três montes: energia baixa, média e alta. Você escolhe o monte do momento e o Nudge vira uma carta.",
    download: "Baixar na Google Play",
    free: "Grátis, sem anúncios e sem conta. Para Android.",
    features: [
      {
        title: "Escolha pela energia",
        body: "Sem lista enorme. Você toca num monte e aparece uma tarefa só. Não é a hora dela? Peça outra."
      },
      {
        title: "As cartas voltam sozinhas",
        body: "A louça volta todo dia, a roupa de cama toda semana, a geladeira todo mês. Você define o intervalo."
      },
      {
        title: "Tudo fica no seu aparelho",
        body: "Sem login, sem rastreamento e sem acesso à internet. Dá pra guardar uma cópia das cartas quando quiser."
      }
    ]
  },
  preview: {
    label: "Prévia do app",
    hint: "Toque num monte para experimentar.",
    title: "Como está sua energia?",
    allDone: "Feito por hoje",
    restart: "Recomeçar a prévia",
    deck: "{{label}}, {{count}} carta",
    deck_other: "{{label}}, {{count}} cartas",
    level: { low: "Baixa", medium: "Média", high: "Alta" },
    energy: { low: "Energia baixa", medium: "Energia média", high: "Energia alta" },
    returns: "volta amanhã",
    done: "Feito",
    other: "Outra",
    back: "Voltar aos montes",
    doneToday: "Feitas hoje: {{count}}",
    cards: {
      low: ["Regar as plantas", "Tirar o lixo", "Alongar 5 minutos"],
      medium: ["Lavar a louça", "Cozinhar o jantar", "Arrumar a mesa de trabalho"],
      high: ["Faxina no banheiro", "Ir à academia", "Organizar um armário"]
    }
  },
  update: {
    title: "O Nudge tem uma versão nova",
    body: "Esta versão não funciona mais. Atualize na Play Store para continuar usando.",
    button: "Atualizar na Play Store"
  },
  savedCards: {
    title: "Sua carta continua neste aparelho",
    title_other: "Suas {{count}} cartas continuam neste aparelho",
    body: "No app atualizado, abra Configurações e toque em “Trazer minhas cartas da versão anterior”. Até lá, não limpe os dados do Chrome."
  },
  footer: {
    privacy: "Política de Privacidade"
  },
  migrate: {
    title: "Suas cartas da versão anterior",
    found: "Encontramos {{count}} carta neste aparelho.",
    found_other: "Encontramos {{count}} cartas neste aparelho.",
    bring: "Levar {{count}} carta para o app",
    bring_other: "Levar {{count}} cartas para o app",
    nothing: "Nenhuma carta da versão anterior neste aparelho.",
    closeTab: "Pode fechar esta aba e começar pelo app.",
    openFromApp: "Abra esta página pelo app Nudge, em “Trazer minhas cartas da versão anterior”."
  },
  notFound: {
    title: "Página não encontrada",
    subtitle: "O caminho que você buscou não existe ou foi movido.",
    backHome: "Voltar ao início"
  },
  error: {
    label: "Erro",
    title: "Algo inesperado aconteceu",
    subtitle: "Um erro momentâneo ocorreu ao carregar a página. Você pode tentar novamente ou retornar ao início.",
    retry: "Tentar novamente",
    backHome: "Início"
  },
  privacy: {
    title: "Política de Privacidade",
    updated: "Última atualização: 10 de dezembro de 2026",
    summary: "O Nudge não coleta, não vende e não compartilha seus dados pessoais. Não existe conta nem login: tudo o que você cria fica só no seu aparelho. Esta política vale para o app Nudge para Android e para este site.",
    sections: [
      {
        title: "Seus dados ficam no seu aparelho",
        body: "Suas cartas e sua sequência são salvas apenas no armazenamento do app, no seu próprio aparelho. Elas nunca são enviadas para servidores nossos. Se você guardar uma cópia em CSV, o arquivo é criado no seu aparelho e só vai para onde você escolher."
      },
      {
        title: "Sem rastreamento",
        body: "O Nudge não usa ferramentas de análise, não exibe anúncios e não usa cookies de rastreamento. O app para Android nem pede acesso à internet. Não sabemos quem você é nem o que você faz no app. Para saber se há uma versão nova, o app para Android pergunta à Play Store do próprio aparelho."
      },
      {
        title: "Lembretes e widgets",
        body: "Os lembretes são opcionais e ficam desligados até você ligar. Eles são agendados no próprio aparelho, sem passar por nenhum servidor. Os widgets mostram suas cartas na tela inicial lendo os mesmos dados locais do app."
      },
      {
        title: "Formulário de sugestões",
        body: "É opcional e abre no navegador, no Google Formulários. Só recebemos o que você escrever lá. Não pedimos seu nome nem seu e-mail, e nada das suas cartas vai junto."
      },
      {
        title: "Trazer cartas da versão anterior",
        body: "Enquanto o app estiver em teste, quem usava a versão anterior pode trazer as cartas para o app. A página abre no navegador do seu aparelho, lê as cartas que a versão anterior guardou ali e entrega direto ao app. Nada é enviado para servidores nossos."
      },
      {
        title: "Hospedagem do site",
        body: "Este site é servido pela Cloudflare. Como acontece com qualquer site, o provedor de hospedagem pode registrar dados técnicos de acesso, como endereço IP e tipo de navegador, para segurança e funcionamento do serviço. Não usamos esses dados para identificar você."
      },
      {
        title: "Como apagar seus dados",
        body: "Em Configurações, “Apagar tudo” tira todas as cartas e zera a sequência na hora. Você também pode limpar os dados do app nas configurações do sistema ou desinstalá-lo. Como os dados ficam só no seu aparelho, não há nenhuma cópia em outro lugar."
      },
      {
        title: "Crianças",
        body: "O Nudge não é direcionado a crianças menores de 13 anos e não coleta dados de ninguém, incluindo crianças."
      },
      {
        title: "Mudanças nesta política",
        body: "Se esta política mudar, a nova versão será publicada nesta página com a data de atualização."
      }
    ],
    contactTitle: "Contato",
    contactBody: "Para dúvidas sobre privacidade, escreva para"
  }
} as const;
