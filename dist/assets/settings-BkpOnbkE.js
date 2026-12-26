const e = {
    username: {
      title: "Nome de usuário",
      description: "Altere o nome de exibição que os outros jogadores veem",
      change: "Alterar nome de usuário",
      changing: "Alterando nome de usuário...",
      wait: {
        days_one: "Aguarde {{count}} dia",
        days_many: "Aguarde {{count}} dias",
        days_other: "Aguarde {{count}} dias",
        hours_one: "Aguarde {{count}} hora",
        hours_many: "Aguarde {{count}} horas",
        hours_other: "Aguarde {{count}} horas",
        minutes_one: "Aguarde {{count}} minuto",
        minutes_many: "Aguarde {{count}} minutos",
        minutes_other: "Aguarde {{count}} minutos",
        seconds_one: "Aguarde {{count}} segundo",
        seconds_many: "Aguarde {{count}} segundos",
        seconds_other: "Aguarde {{count}} segundos"
      },
      modal: {
        heading: "E aí, <highlight>{{username}},</highlight> pronto para<br/>mudar as coisas?",
        placeholder: "Novo nome de usuário",
        ruleLength: "Seu nome de usuário deve ter entre 3 e 17 caracteres",
        rulePersonalInfo: "Nunca inclua informações pessoais, como seu endereço ou telefone",
        nextChangeOn: "Você poderá mudar seu nome de usuário novamente em {{date, datetime}}.",
        agreeUntil: "Entendo que não poderei mudar meu nome de usuário novamente até {{date, datetime}}."
      },
      errors: {
        notAllowed: "Esse nome de usuário não é permitido. Use de 3 a 17 letras, números, espaços, - ou _.",
        changeFailed: "Não foi possível alterar seu nome de usuário. Talvez ele já esteja em uso."
      }
    },
    password: {
      title: "Senha",
      description: "Altere a senha que você usa para entrar",
      lastReset: "Senha redefinida pela última vez em {{date, datetime}}",
      neverChanged: "Você ainda não alterou sua senha.",
      currentPlaceholder: "Senha atual",
      newPlaceholder: "Nova senha",
      confirmPlaceholder: "Confirmar nova senha",
      hint: "Sua nova senha deve ter pelo menos 8 caracteres",
      change: "Alterar senha",
      changing: "Alterando senha...",
      errors: {
        mismatch: "As senhas não coincidem",
        sameAsCurrent: "Não pode ser igual à senha atual",
        changeFailed: "Não foi possível atualizar sua senha. Tente novamente."
      }
    },
    linked: {
      title: "Conta vinculada",
      description: "Veja o e-mail e o ID da conta vinculados à sua conta",
      show: "Mostrar",
      hide: "Ocultar",
      readOnly: "somente leitura",
      email: {
        label: "E-mail do Discord e Sovereign",
        show: "Mostrar e-mail do Discord e Sovereign",
        hide: "Ocultar e-mail do Discord e Sovereign"
      },
      accountId: {
        label: "ID da conta Sovereign",
        show: "Mostrar ID da conta Sovereign",
        hide: "Ocultar ID da conta Sovereign"
      }
    },
    roles: {
      member: "Membro"
    },
    logout: {
      title: "Sair",
      description: "Sair do Sovereign neste dispositivo",
      button: "Sair"
    },
    toast: {
      usernameUpdated: {
        title: "Nome de usuário atualizado",
        message: "Agora você é {{username}}."
      },
      passwordChanged: {
        title: "Senha alterada",
        message: "Use sua nova senha na próxima vez que entrar."
      }
    }
  },
  o = {
    fontStyle: {
      title: "Estilo da fonte",
      description: "Escolha como as letras maiúsculas aparecem no launcher",
      uppercase: "Texto em maiúsculas",
      normal: "Texto normal",
      lowercase: "Texto em minúsculas"
    },
    holidayLights: {
      title: "Luzes festivas",
      description: "Mostre luzes festivas no launcher"
    },
    scrollbars: {
      title: "Barras de rolagem",
      description: "Mostra as barras de rolagem para rolar sem a roda do mouse"
    },
    holdToPurchase: {
      title: "Segurar para comprar",
      description: "Segure o botão para comprar itens. Desativado: clique em Comprar e depois em Confirmar"
    },
    temperature: {
      title: "Unidade de temperatura",
      description: "Escolha como as temperaturas aparecem no widget de clima",
      celsius: "Celsius",
      fahrenheit: "Fahrenheit"
    },
    theme: {
      title: "Tema",
      description: "Escolha o tema de cores do launcher",
      label: "Tema {{name}}",
      names: {
        classic: "Clássico",
        hotChocolate: "Chocolate Quente",
        winterMorning: "Manhã de Inverno",
        evergreen: "Sempre-Verde",
        summerNight: "Noite de Verão",
        pumpkinSpice: "Abóbora com Especiarias"
      }
    },
    silverLocked: "Desbloqueie isso virando membro Silver"
  },
  a = {
    imageAlt: "Ícone do Fortnite"
  },
  s = {
    title: "Resgatar um código",
    description: "Insira um código para resgatá-lo na sua conta",
    redeem: "Resgatar",
    redeeming: "Resgatando...",
    giftButton: "Presentear um amigo com este item",
    errors: {
      invalidCode: "Digite um código válido que possa ser resgatado"
    },
    unclaimed: {
      title: "Presentes não resgatados",
      description: "Selecione um item para resgatá-lo ou enviá-lo como presente",
      loading: "Carregando presentes",
      empty: "Você não tem itens não resgatados",
      giftedOn: "Presenteado em {{date}}"
    },
    claimed: {
      title: "Resgatados recentemente",
      description: "Veja os itens que você resgatou recentemente",
      loading: "Carregando presentes",
      empty: "Você não tem itens resgatados recentemente",
      claimedOn: "Resgatado em {{date}}"
    }
  },
  t = {
    back: "Resgatar",
    title: "Presentear um item",
    friend: {
      title: "Escolha um amigo",
      description: "Selecione o amigo para quem você quer enviar este presente",
      searchPlaceholder: "Pesquisar amigos",
      friendsSince: "Amigos desde {{date, datetime}}",
      empty: "Nenhum amigo encontrado"
    },
    letter: {
      title: "Escreva uma mensagem",
      description_one: "Adicione uma mensagem pessoal de até {{count}} caractere",
      description_many: "Adicione uma mensagem pessoal de até {{count}} caracteres",
      description_other: "Adicione uma mensagem pessoal de até {{count}} caracteres",
      giftingTo: "Presente para: {{username}}",
      selectFriend: "Presente para: selecione um amigo",
      messagePlaceholder: "Digite sua mensagem aqui",
      giftedOn: "Presenteado em {{date, datetime}}",
      signaturePlaceholder: "Sua assinatura"
    },
    deliver: "Entregar presente",
    delivering: "Entregando...",
    errors: {
      invalidCode: "Digite um código válido que possa ser resgatado",
      notConfirmed: "Não foi possível confirmar o presente. Verifique seu histórico de resgates antes de tentar de novo."
    },
    toast: {
      sent: {
        title: "Presente enviado",
        message: "{{item}} está a caminho de {{username}}."
      }
    }
  },
  i = {
    subtitle: {
      offer: "Teste grátis de 3 dias",
      active: "Teste ativo",
      coupon: "Oferta exclusiva"
    },
    claim: "Resgatar teste grátis",
    claiming: "Resgatando…",
    expiring: "Expirando…",
    used: "Teste já usado",
    endedTitle: "Teste Gold encerrado",
    infoLabel: "Mais sobre esta oferta",
    info: {
      coupon: "Obrigado por experimentar o teste grátis! Como agradecimento, aqui está um código de desconto exclusivo de 20% no Sovereign Gold.",
      trial: "O teste não inclui V-Bucks nem troca de nome de usuário"
    },
    countdown: {
      days: "{{days}}d {{hours}}h restantes",
      hours: "{{hours}}h {{minutes}}m restantes",
      minutes: "{{minutes}}m restantes",
      seconds: "{{seconds}}s restantes"
    },
    coupon: {
      copy: "Copiar código do cupom",
      copied: "Código do cupom copiado",
      clickToCopy: "Clique para copiar",
      expires: "Expira: {{countdown}}"
    }
  },
  r = {
    code: {
      title: "Seu código de indicação",
      description: "Um amigo digita o código e joga {{minutes}} minutos. Vocês dois ganham {{vbucks}} V-Bucks.",
      copy: "Copiar convite",
      copied: "Copiado",
      invite: "Jogue Sovereign comigo! Digite meu código {{code}} ao criar sua conta e jogue {{minutes}} minutos. Nós dois ganhamos {{vbucks}} V-Bucks."
    },
    none: "Nenhum amigo indicado ainda",
    friends_one: "{{count}} amigo indicado",
    friends_many: "{{count}} de amigos indicados",
    friends_other: "{{count}} amigos indicados",
    next_one: "Falta {{count}} amigo para desbloquear {{reward}}.",
    next_many: "Faltam {{count}} de amigos para desbloquear {{reward}}.",
    next_other: "Faltam {{count}} amigos para desbloquear {{reward}}.",
    allDone: "Você desbloqueou todas as recompensas.",
    reward: {
      gold7d: "Gold por 7 dias",
      silver: "Silver para sempre",
      gold: "Gold para sempre"
    },
    length: {
      gold7d: "7 dias",
      silver: "Para sempre",
      gold: "Para sempre"
    },
    unlocked: "Desbloqueado",
    progress: "{{done}} de {{goal}} amigos",
    minutes: "{{minutes}} de {{goal}} min",
    completed: "Concluído",
    notCounted: "Não conta",
    referredBy: {
      title: "{{name}} indicou você",
      description: "{{minutes}} de {{goal}} minutos jogados. Depois, vocês dois ganham {{vbucks}} V-Bucks."
    },
    loadFailed: "Não foi possível carregar suas indicações."
  },
  n = {
    title: "Idioma",
    description: "Escolha o idioma do launcher"
  },
  d = {
    title: "Suporte",
    description: "Abra um ticket e fale com a equipe aqui. Você recebe uma notificação quando responderem.",
    newTicket: "Novo ticket",
    back: "Voltar",
    kind: {
      title: "Que tipo de problema?",
      gameplay: "Jogabilidade",
      graphics: "Gráficos",
      crash: "Crash ou travamento",
      lag: "Lag ou conexão",
      launcher: "Launcher",
      account: "Conta",
      player: "Denunciar um jogador",
      other: "Outro"
    },
    player: {
      title: "Qual jogador?",
      placeholder: "Nome do jogador"
    },
    what: {
      title: "O que aconteceu?",
      description: "O que você estava fazendo, o que viu e se acontece em toda partida.",
      placeholder: "ex.: O chão parece esticado e borrado nos morros, principalmente perto de Hollows. Começou hoje, acontece em toda partida."
    },
    shot: {
      title: "Imagem ou vídeo",
      optional: "(opcional)",
      description: "Sua captura de tela mais recente do Fortnite já foi adicionada. Remova se não for a certa.",
      add: "Adicionar",
      remove: "Remover"
    },
    video: {
      hint: "MP4, MOV, WebM ou MKV, até 90 MB"
    },
    ask: {
      title: "A equipe precisa disto",
      logs: "Logs",
      logsHint: "Coletados para você, é só clicar em Enviar",
      screenshot: "Imagem",
      screenshotHint: "Uma captura ou foto do problema",
      video: "Vídeo",
      choose: "Escolher",
      sent: "Enviado"
    },
    files: {
      title: "O que é enviado",
      description: "Códigos de login e seu nome de usuário do Windows são removidos dos logs antes de qualquer coisa sair do seu PC.",
      notFound: "Não encontrado neste PC",
      view: "Ver",
      specs: {
        name: "Specs do PC",
        description: "Placa de vídeo, driver, CPU, RAM, Windows"
      },
      game_logs: {
        name: "Logs do jogo",
        description: "Suas últimas 3 partidas"
      },
      launcher_log: {
        name: "Log do launcher",
        description: "Login, downloads, início do jogo"
      },
      errors: {
        name: "Erros",
        description: "Do seu último jogo, da última falha e do launcher"
      },
      settings: {
        name: "Configurações do jogo",
        description: "Qualidade, resolução, limite de FPS"
      },
      versions: {
        name: "Versão do jogo",
        description: "Quais arquivos do Sovereign você tem"
      }
    },
    footer: "Os tickets vão só para a equipe do Sovereign.",
    create: "Abrir ticket",
    send: "Enviar",
    sending: "Enviando...",
    status: {
      open: "Aguardando a equipe",
      answered: "Respondido",
      closed: "Fechado"
    },
    ticket: {
      team: "Suporte Sovereign",
      you: "Você",
      about: "Sobre {{name}}",
      uploading: "Enviando... não feche o launcher.",
      uploadFailed: "Os arquivos não chegaram.",
      retry: "Tentar de novo",
      close: "Fechar ticket",
      closedByTeam: "A equipe fechou este ticket",
      closedByYou: "Você fechou este ticket",
      reopened: "Ticket reaberto",
      placeholder: "Escreva uma resposta",
      closedHint: "Este ticket está fechado. Escreva aqui para abrir de novo.",
      ended: "Este ticket está fechado. Abra um novo se ainda precisar de ajuda.",
      addLogs: "Adicionar logs",
      addMedia: "Adicionar imagem ou vídeo"
    },
    errors: {
      invalid_token: "Entre de novo na sua conta.",
      rate_limited: "Foi muita coisa em pouco tempo. Tente mais tarde.",
      support_unavailable: "O suporte está desligado agora. Tente mais tarde.",
      too_many_open: "Você já tem 3 tickets abertos. Feche um ou escreva nele.",
      ticket_closed: "Este ticket está fechado. Abra um novo.",
      ticket_full: "Este ticket está cheio. Abra um novo.",
      ticket_not_found: "Este ticket não existe mais.",
      files_limited: "Você enviou muitos arquivos. A mensagem chegou, mas os arquivos não. Tente em uma hora.",
      network: "Sem conexão. Verifique sua internet e tente de novo.",
      generic: "Algo deu errado. Tente de novo.",
      bad_image: "Não foi possível abrir essa imagem. Escolha um PNG ou JPG.",
      bad_video: "Esse vídeo não pode ser usado. Escolha um MP4, MOV, WebM ou MKV de até 90 MB.",
      videos_limited: "Chega de vídeos por hoje. Tente amanhã ou envie uma imagem."
    }
  },
  c = {
    account: e,
    appearance: o,
    item: a,
    redeem: s,
    gift: t,
    freeTrial: i,
    referrals: r,
    language: n,
    support: d
  };
export {
  e as account, o as appearance, c as
  default, i as freeTrial, t as gift, a as item, n as language, s as redeem, r as referrals, d as support
};
