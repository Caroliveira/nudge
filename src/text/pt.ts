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
  guides: {
    stepsTitle: "Passo a passo",
    faqTitle: "Perguntas frequentes",
    download: "Baixar o Nudge na Google Play",
    free: "Grátis, sem anúncios e sem conta. Para Android.",
    related: "Outros guias",
    home: "Início",
    casa: {
      seoTitle: "Como organizar as tarefas de casa sem cronograma | Nudge",
      description: "Um jeito de manter a casa em dia sem planilha: cada tarefa vira uma carta que volta sozinha no dia dela, e você faz uma por vez.",
      title: "Como organizar as tarefas de casa sem cronograma de limpeza",
      link: "Tarefas de casa",
      answer: "Em vez de um cronograma de limpeza fixo, anote cada tarefa uma vez e diga de quanto em quanto tempo ela volta: a louça todo dia, a roupa de cama toda semana, a geladeira todo mês. No Nudge, cada tarefa vira uma carta que volta sozinha para o monte no dia dela, e você só faz a que aparece.",
      steps: [
        "Liste o que precisa ser feito na casa, sem pensar em dia da semana: lavar a louça, regar as plantas, trocar a roupa de cama, limpar a geladeira.",
        "Para cada tarefa, escolha quando ela volta: todo dia, toda semana, todo mês ou a cada tantos dias.",
        "Separe pela energia que cada uma pede: baixa (regar as plantas), média (pôr a roupa para lavar) ou alta (faxina no banheiro).",
        "Na hora de fazer, toque no monte que combina com o seu momento. Aparece uma carta só. Fez? Ela sai do monte até o dia de voltar.",
        "Ficou alguma para trás? As Sugeridas do dia mostram as cartas que mais pedem atenção hoje."
      ],
      faq: [
        {
          question: "Preciso de um cronograma de limpeza semanal?",
          answer: "Não. O cronograma fixo desanda na primeira semana corrida. Com cartas que voltam sozinhas, o que ficou para trás continua no monte, e você retoma de onde parou, sem refazer a planilha."
        },
        {
          question: "Por onde começo se não sei o que pôr?",
          answer: "O app tem montes de exemplo em “Jeitos de usar”. O “A casa em dia” já traz tarefas da casa separadas por energia: é só escolher as que servem para você."
        },
        {
          question: "Dá para dividir as tarefas com quem mora comigo?",
          answer: "Ainda não. O Nudge funciona num aparelho só, sem conta e sem sincronizar. Cada pessoa pode ter as próprias cartas no celular dela."
        },
        {
          question: "Funciona no iPhone?",
          answer: "Ainda não: por enquanto, só Android."
        }
      ]
    },
    diarias: {
      seoTitle: "App de tarefas diárias grátis e sem cadastro | Nudge",
      description: "Organize as tarefas e os hábitos do dia sem criar conta: grátis, sem anúncios e tudo guardado no seu celular. Uma tarefa por vez.",
      title: "App de tarefas diárias grátis, sem cadastro",
      link: "Tarefas diárias",
      answer: "O Nudge é um app de tarefas diárias e hábitos para Android, grátis, sem anúncios e sem cadastro: você abre e já usa, e as cartas ficam só no seu celular. Em vez de uma lista comprida, ele mostra uma tarefa por vez, do monte de energia que você escolher.",
      steps: [
        "Instale o Nudge pela Google Play e abra. Não tem cadastro nem login.",
        "Crie as cartas do seu dia: tomar o remédio, ler 10 páginas, alongar. Cada uma pode voltar todo dia, toda semana, todo mês ou a cada tantos dias.",
        "Toque no monte da sua energia e faça a carta que aparecer. Não é a hora dela? Peça outra.",
        "Veja no Relatório as cartas feitas hoje e a sua sequência de dias.",
        "Se quiser, ligue um lembrete diário e ponha os widgets na tela inicial do celular."
      ],
      faq: [
        {
          question: "Precisa criar conta?",
          answer: "Não. O Nudge não tem conta nem login. Tudo fica no seu aparelho, e dá para guardar uma cópia das cartas num arquivo quando quiser."
        },
        {
          question: "Serve como app de hábitos?",
          answer: "Serve. Um hábito é uma carta que volta todo dia, ou no intervalo que você escolher, e o Relatório mostra quantos dias seguidos você fez alguma carta."
        },
        {
          question: "Tem anúncio?",
          answer: "Não. O Nudge é grátis e sem anúncios."
        },
        {
          question: "Precisa de internet?",
          answer: "Não. O app funciona sem internet e não manda suas cartas para lugar nenhum."
        }
      ]
    },
    tdah: {
      seoTitle: "App de tarefas para TDAH: uma tarefa por vez | Nudge",
      description: "Para quem trava diante de uma lista enorme: o Nudge mostra uma tarefa só, do tamanho da energia que você tem agora. Grátis e sem conta.",
      title: "App de tarefas para TDAH e dias de pouca energia",
      link: "TDAH e pouca energia",
      answer: "Lista comprida paralisa quem tem TDAH ou está sem energia: tudo parece urgente e nada começa. O Nudge esconde a lista e mostra uma tarefa só, do monte de energia que você escolher (baixa, média ou alta), para o próximo passo ser pequeno o bastante para começar.",
      steps: [
        "Ponha no app as tarefas que costumam travar, uma por carta.",
        "Separe pela energia que cada uma pede. Na dúvida, energia baixa: dá para mudar depois.",
        "Num dia ruim, toque no monte da energia baixa. Uma carta pequena feita já conta para a sequência de dias.",
        "Não dá para fazer essa? Toque em Outra. Nenhuma carta fica vermelha nem vira cobrança: a carta esquecida só envelhece, amarela e ganha uma marca de caneca.",
        "Se ajudar, deixe o widget do Baralho na tela inicial: ele já abre uma carta da energia que você tocar."
      ],
      faq: [
        {
          question: "O Nudge trata TDAH?",
          answer: "Não. O Nudge é um app de tarefas, não um tratamento. Ele só tira da frente a lista inteira, que é o que costuma travar. Para o TDAH, procure um profissional de saúde."
        },
        {
          question: "E se eu passar dias sem abrir o app?",
          answer: "Nada some e ninguém dá bronca. As cartas continuam no monte, e as Sugeridas do dia mostram por onde recomeçar."
        },
        {
          question: "Por que escolher pela energia, e não pela prioridade?",
          answer: "Porque, num dia de pouca energia, a tarefa mais importante costuma ser justamente a que não sai. Escolher pela energia ajuda a fazer alguma coisa em vez de nada."
        },
        {
          question: "É grátis?",
          answer: "Sim: grátis, sem anúncios e sem conta. Para Android."
        }
      ]
    }
  },
  footer: {
    privacy: "Política de Privacidade",
    guides: "Guias"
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
    updated: "Última atualização: 1º de janeiro de 2027",
    summary: "O Nudge não coleta, não vende e não compartilha seus dados pessoais. Não existe conta nem login: tudo o que você cria fica só no seu aparelho. Esta política vale para o app Nudge para Android e para este site.",
    sections: [
      {
        title: "Seus dados ficam no seu aparelho",
        body: "Suas cartas e sua sequência são salvas apenas no armazenamento do app, no seu próprio aparelho. Elas nunca são enviadas para servidores nossos. Se você guardar uma cópia em CSV, o arquivo é criado no seu aparelho e só vai para onde você escolher."
      },
      {
        title: "Sem rastreamento",
        body: "O app para Android não usa ferramentas de análise, não exibe anúncios e nem pede acesso à internet. Não sabemos quem você é nem o que você faz no app. Para saber se há uma versão nova, ele pergunta à Play Store do próprio aparelho. O site também não exibe anúncios e não usa cookies."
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
        body: "Quem usava a versão anterior pode trazer as cartas para o app. A página abre no navegador do seu aparelho, lê as cartas que a versão anterior guardou ali e entrega direto ao app. Nada é enviado para servidores nossos."
      },
      {
        title: "Hospedagem do site",
        body: "Este site é servido pela Cloudflare. Como acontece com qualquer site, o provedor de hospedagem pode registrar dados técnicos de acesso, como endereço IP e tipo de navegador, para segurança e funcionamento do serviço. Para saber quantas pessoas visitam o site, usamos o Web Analytics da Cloudflare, que conta as visitas sem cookies e sem identificar quem visita. Também contamos quantas vezes o botão da Play Store é tocado e por qual link a visita chegou, só o total, sem saber quem tocou. Não usamos esses dados para identificar você."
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
