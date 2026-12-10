/**
 * Every text the app shows. Nudge is Portuguese only: edit the strings here.
 *
 * Use `{{name}}` for values filled in by `t(key, { name })`. A key ending in `_other` is the
 * plural used when `count` is not 1 (e.g. `report.streakCount` / `report.streakCount_other`).
 */
export const pt = {
  taskCatalog: "Cartas",
  home: {
    whatCanYouHandle: "Como está sua energia?",
    firstTask: {
      title: "Montes vazios",
      subtitle: "Toque num monte pra começar."
    },
    allDone: {
      title: "Feito por hoje",
      next: "A próxima carta volta amanhã.",
      next_other: "A próxima carta volta em {{count}} dias.",
      noReturn: "Nenhuma carta volta sozinha."
    }
  },
  catalog: {
    back: "Voltar",
    empty: {
      quickImportBefore: "Ou ",
      quickImportLink: "vá para Configurações",
      quickImportAfter: " e importe um arquivo CSV para facilitar sua vida."
    }
  },
  recurrence: {
    every: {
      days: "A cada {{count}} dia",
      days_other: "A cada {{count}} dias",
      weeks: "A cada {{count}} semana",
      weeks_other: "A cada {{count}} semanas",
      months: "A cada {{count}} mês",
      months_other: "A cada {{count}} meses",
      years: "A cada {{count}} ano",
      years_other: "A cada {{count}} anos"
    }
  },
  form: {
    placeholder: "O que precisa ser feito?",
    cancel: "Cancelar",
    units: {
      none: "Uma vez",
      days: "Dias",
      weeks: "Semanas",
      months: "Meses",
      years: "Anos"
    },
    recurrenceInterval: "Intervalo de recorrência"
  },
  aria: {
    deck: "{{label}}, {{count}} carta",
    deck_other: "{{label}}, {{count}} cartas",
    emptyDeck: "{{label}}, {{status}}. Pôr uma carta",
    openReport: "Feitas hoje: {{count}}. Ver relatório",
    appNavigation: "Cartas e configurações",
    settings: "Configurações"
  },
  report: {
    title: "Relatório",
    noData: "Sem dados para relatar.",
    addTasks: "Ponha algumas cartas nos montes para ver o relatório.",
    streakCount: "{{count}} dia",
    streakCount_other: "{{count}} dias"
  },
  import: {
    example1: "Ler um livro",
    example2: "Sessão de trabalho profundo",
    tooLarge: "Arquivo muito grande. O tamanho máximo é 1MB.",
    parseError: "Erro de análise CSV: {{message}}",
    invalidFormat: "Formato CSV inválido. Cabeçalhos obrigatórios: title, effort, interval, unit",
    success: "{{count}} carta importada{{skippedMsg}}.",
    success_other: "{{count}} cartas importadas{{skippedMsg}}.",
    duplicatesSkipped: " ({{count}} repetidas ignoradas)",
    failed: "Falha na importação. Ocorreu um erro inesperado durante o processamento.",
    failedMessage: "Falha na importação: {{message}}",
    button: "Trazer cartas de um arquivo",
    description: "Lê um arquivo CSV no formato do exemplo.",
    template: "Baixar exemplo",
    templateDescription: "Um arquivo pronto pra preencher com suas cartas.",
    ariaLabel: "Importar arquivo CSV"
  },
  export: {
    success: "{{count}} carta exportada.",
    success_other: "{{count}} cartas exportadas.",
    failed: "Falha na exportação. Ocorreu um erro inesperado.",
    button: "Guardar uma cópia",
    description: "Salva todas as cartas num arquivo CSV.",
    empty: "Nenhuma carta para guardar.",
    ariaLabel: "Exportar cartas para CSV"
  },
  settings: {
    title: "Configurações",
    cards: "Suas cartas",
    about: "Sobre",
    version: "Nudge {{version}}",
    home: {
      title: "Tela inicial",
      both: "Montes e sugeridas",
      bothDescription: "Escolha pela energia ou pela lista do dia.",
      energy: "Só os montes de energia",
      energyDescription: "Sem as sugeridas do dia.",
      suggested: "Só as sugeridas do dia",
      suggestedDescription: "A lista do dia direto na tela inicial."
    },
    reset: {
      title: "Apagar tudo",
      description: "Tira todas as cartas e zera a sequência.",
      confirm: "{{count}} carta e a sequência saem deste aparelho. Não dá pra desfazer.",
      confirm_other: "{{count}} cartas e a sequência saem deste aparelho. Não dá pra desfazer.",
      yes: "Apagar tudo",
      no: "Cancelar",
      done: "Tudo apagado."
    },
    ways: {
      title: "Jeitos de usar",
      description: "Montes de exemplo para se inspirar."
    },
    picks: {
      title: "Achadinhos",
      description: "Coisas que eu uso e recomendo."
    },
    privacyLink: "Política de Privacidade"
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
  ways: {
    title: "Jeitos de usar",
    subtitle: "Montes de exemplo para se inspirar. Ponha um jeito inteiro ou só as cartas que servirem.",
    link: "Sem ideias? Ver jeitos de usar",
    pickHint: "Toque numa carta para tirar ou pôr de volta.",
    tip: "Dica",
    inDeck: "já está no baralho",
    add: "Pôr {{count}} carta nos montes",
    add_other: "Pôr {{count}} cartas nos montes",
    addNone: "Nenhuma carta escolhida",
    creator: "Como eu uso",
    items: {
      home: {
        title: "A casa em dia",
        description: "Tarefas que se repetem, cada uma no seu tempo.",
        tip: "Ponha a frequência real. A louça volta todo dia, a geladeira só uma vez por mês.",
        cards: {
          dishes: "Lavar a louça",
          trash: "Tirar o lixo",
          plants: "Regar as plantas",
          laundry: "Lavar roupa",
          groceries: "Fazer mercado",
          sheets: "Trocar a roupa de cama",
          bathroom: "Faxina no banheiro",
          fridge: "Limpar a geladeira",
          closet: "Organizar um armário"
        }
      },
      study: {
        title: "Estudos",
        description: "Do flashcard de 5 minutos ao trabalho grande.",
        tip: "Nos dias sem energia, uma carta da Baixa já mantém o ritmo.",
        cards: {
          flashcards: "Revisar os flashcards",
          material: "Separar o material da semana",
          notes: "Passar as anotações a limpo",
          lecture: "Ver uma aula gravada",
          chapter: "Ler um capítulo",
          exercises: "Fazer uma lista de exercícios",
          summary: "Fazer o resumo da matéria",
          essay: "Escrever o trabalho",
          exam: "Estudar para a prova"
        }
      },
      self: {
        title: "Cuidar de mim",
        description: "Remédio, corpo, consultas e gente querida.",
        tip: "Cuidar de si também é tarefa. Ponha aqui o que costuma ficar para depois.",
        cards: {
          medicine: "Tomar o remédio",
          stretch: "Alongar 5 minutos",
          message: "Mandar mensagem para alguém querido",
          walk: "Caminhar 20 minutos",
          cook: "Cozinhar uma refeição de verdade",
          haircut: "Cortar o cabelo",
          gym: "Ir à academia",
          mealPrep: "Preparar as marmitas da semana",
          checkup: "Marcar a consulta de rotina"
        }
      },
      steps: {
        title: "Em passos pequenos",
        description: "Uma tarefa grande quebrada pelos três montes.",
        tip: "É assim que eu uso o Nudge. Quando uma tarefa grande trava, quebro em partes e ponho cada uma no monte da energia que ela pede. Num dia ruim, ainda dá pra fazer a parte da Baixa.",
        cards: {
          sortLaundry: "Separar a roupa suja",
          window: "Abrir a janela",
          gatherPapers: "Juntar os papéis",
          washLaundry: "Pôr a roupa para lavar",
          desk: "Arrumar só a mesa",
          readPapers: "Ler os papéis",
          hangLaundry: "Estender e guardar a roupa",
          bedroom: "Arrumar o quarto",
          filePapers: "Pagar e arquivar os papéis"
        }
      }
    }
  },
  picks: {
    title: "Achadinhos",
    subtitle: "Coisas que eu uso e que facilitam a minha rotina.",
    shortDisclosure: "Se você comprar por esses links, eu ganho uma pequena comissão, sem custo pra você.",
    open: "Ver na {{store}}",
    openMasc: "Ver no {{store}}",
    opensInNewTab: "(abre em uma nova aba)",
    empty: "Nenhum achadinho por aqui ainda. Volte em breve!",
    exampleBadge: "Exemplo",
    disclosure: "Todos os links são de associado: se você comprar por eles, eu recebo uma pequena comissão, sem nenhum custo extra para você. Isso ajuda a manter o Nudge gratuito. O Nudge não rastreia esses cliques."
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
        title: "Links de afiliado",
        body: "A página Achadinhos deste site tem links de associado para lojas como a Amazon. Ao tocar em um deles, você sai do Nudge e passa a valer a política de privacidade da loja, que pode usar cookies para registrar que a compra veio do nosso link. O Nudge não registra esses cliques."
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
    contactBody: "Para dúvidas sobre privacidade."
  },
  deck: {
    level: {
      low: "Baixa",
      medium: "Média",
      high: "Alta"
    },
    chip: {
      low: "Energia baixa",
      medium: "Energia média",
      high: "Energia alta"
    },
    empty: "vazio",
    returns: "volta amanhã",
    returns_other: "volta em {{count}} dias",
    noReturn: "não volta sozinha",
    done: "Feito",
    other: "Outra",
    restart: "Recomeçar o monte",
    allSeen: "Você já viu as {{total}} cartas deste monte.",
    back: "Voltar",
    doneToday: "Feitas hoje: {{count}}",
    suggested: {
      title: "Sugeridas do dia",
      or: "ou",
      since: "há {{count}} dia",
      since_other: "há {{count}} dias",
      never: "nunca feita",
      swap: "Outra sugestão no lugar de {{title}}",
      queueEmpty: "Não há mais cartas na fila.",
      none: "Nenhuma sugestão por agora.",
      close: "Fechar"
    },
    catalog: {
      cards: "Cartas",
      newCard: "Nova carta",
      editCard: "Editar carta",
      search: "Buscar cartas",
      filterLabel: "Filtrar cartas",
      filter: {
        all: "Todas",
        deck: "No monte",
        done: "Feitas",
        today: "Hoje"
      },
      cardCount: "{{count}} carta",
      cardCount_other: "{{count}} cartas",
      addTo: "Pôr carta em {{deck}}",
      emptyDeck: "Nenhuma carta neste monte.",
      showMore: "Ver mais {{count}}",
      showLess: "Ver menos",
      noCards: "Nenhuma carta aqui.",
      noMatch: "Nenhuma carta com “{{query}}”.",
      create: "Criar “{{title}}”",
      outOfPlay: "fora do jogo",
      putBack: "Pôr de volta",
      putBackLabel: "Pôr de volta no monte: {{title}}",
      doneToday: "feita hoje",
      lastDone: "feita ontem",
      lastDone_other: "feita há {{count}} dias",
      doAgain: "Fiz de novo: {{title}}",
      complete: "Concluir: {{title}}",
      undo: "Desfazer: {{title}}"
    },
    composer: {
      deck: "Monte",
      returns: "Volta pro monte",
      once: "Uma vez",
      noReturn: "Não volta",
      daily: "Todo dia",
      weekly: "Toda semana",
      monthly: "Todo mês",
      yearly: "Todo ano",
      other: "Outro",
      every: "A cada",
      less: "Menos",
      more: "Mais",
      unit: "Unidade",
      add: "Pôr no monte",
      save: "Salvar carta",
      remove: "Tirar do baralho",
      titleRequired: "Escreva o que precisa ser feito.",
      title: "Título",
      titleCount: "{{count}} de {{max}} letras"
    },
    report: {
      today: "Hoje",
      ideal: "Ideal: {{count}} por dia",
      idealLabel: "Ideal: {{count}} carta por dia para manter os montes em dia",
      idealLabel_other: "Ideal: {{count}} cartas por dia para manter os montes em dia",
      allSet: "Tudo em dia",
      allSetLabel: "Tudo em dia por hoje",
      noneToday: "Nenhuma carta feita hoje.",
      cardsDone: "carta feita",
      cardsDone_other: "cartas feitas",
      streak: "Sequência",
      current: "Atual",
      best: "Melhor",
      gap: "Faltam {{count}} dia para igualar a melhor.",
      gap_other: "Faltam {{count}} dias para igualar a melhor.",
      atBest: "A sequência atual é a melhor.",
      decks: "Montes",
      deckSummary: "{{left}} no monte · {{done}} feita",
      deckSummary_other: "{{left}} no monte · {{done}} feitas",
      progress: "{{done}} de {{total}} feitas",
      days: "dia",
      days_other: "dias"
    }
  }
} as const;
