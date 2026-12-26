const a = {
    rightNow: "Agora na Ilha",
    news: "Notícias e atualizações"
  },
  e = {
    count_one: "{{count, number}} amigo",
    count_many: "{{count, number}} amigos",
    count_other: "{{count, number}} amigos",
    playingNow: "jogando agora"
  },
  i = {
    messages: {
      sunNotOut: "Eu diria bom dia, <highlight>{{username}}</highlight>, mas o sol nem nasceu ainda.",
      wakeUpAndDropIn: "Acorda e salta, <highlight>{{username}}</highlight>! O Sovereign tá pronto, e você?",
      riseShineVictoryRoyale: "Acorda, <highlight>{{username}}</highlight>, e vai buscar essa Vitória Royale! Ela não vai cair do céu, porra.",
      gameFirst: "Primeiro o jogo, depois você arruma a vida, <highlight>{{username}}</highlight>. O dia só começou.",
      getOnAlready: "Entra logo, seu otário. O esquadrão tá te esperando, <highlight>{{username}}</highlight>.",
      oneMoreMatch: "Mais uma partida não faz mal, <highlight>{{username}}</highlight>. Né?",
      battleBusWaiting: "O Ônibus de Batalha tá te esperando, <highlight>{{username}}</highlight>. Faça sua manhã ser lendária!",
      startYourMorning: "Comece a manhã do melhor jeito, <highlight>{{username}}</highlight>.",
      goodMorning: "Bom dia, <highlight>{{username}}</highlight>! O Sovereign te espera.",
      awake: "Já acordou, <highlight>{{username}}</highlight>?",
      riseAndShine: "Bom dia, flor do dia, <highlight>{{username}}</highlight>.",
      beforeHectic: "Antes que o dia fique corrido, <highlight>{{username}}</highlight>, só entra.",
      sunHasRisen: "O sol nasceu, <highlight>{{username}}</highlight>. Vem com a gente!",
      dontHitSnooze: "Nada de soneca agora, <highlight>{{username}}</highlight>.",
      sunIsUp: "O sol já subiu, e o Ônibus de Batalha também, <highlight>{{username}}</highlight>.",
      workCanWait: "O trabalho pode esperar, <highlight>{{username}}</highlight>. Entra logo, caralho.",
      lunchBreak: "Hora do almoço = hora do saque, <highlight>{{username}}</highlight>. Te vejo no Ônibus de Batalha!",
      friendsAreOn: "Seus amigos estão on, <highlight>{{username}}</highlight>. Não fica de fora!",
      whyWait: "Por que esperar, <highlight>{{username}}</highlight>? Faça seu dia ser inesquecível.",
      perfectTime: "Hora perfeita pra entrar, <highlight>{{username}}</highlight>. O sol tá no auge.",
      goodAfternoon: "Boa tarde, <highlight>{{username}}</highlight>! Chegou a hora.",
      cureForBoredom: "A melhor cura pro tédio, <highlight>{{username}}</highlight>? Uma partida no Sovereign.",
      squadReadyToDrop: "Seu esquadrão está pronto pra saltar, <highlight>{{username}}</highlight>. Bora!",
      whoNeedsSleep: "Quem precisa dormir, <highlight>{{username}}</highlight>? Entra aí.",
      beforeBedtime: "Entra antes da hora de dormir, <highlight>{{username}}</highlight>.",
      forgetSleep: "Esquece o sono, <highlight>{{username}}</highlight>. Quem liga?",
      dontLetNightEnd: "Não deixa a noite acabar, <highlight>{{username}}</highlight>. Mais uma partida.",
      oneMoreGame: "Você só precisa de mais uma partida, <highlight>{{username}}</highlight>. Só mais uma.",
      squadReady: "Seu esquadrão está pronto, <highlight>{{username}}</highlight>. Né?",
      welcomeBack: "Bem-vindo de volta, <highlight>{{username}}</highlight>.",
      lockIn: "<highlight>{{username}}</highlight>, foca nessa porra.",
      notOneGame: "<highlight>{{username}}</highlight>, nós dois sabemos que você não vai parar depois de uma partida."
    },
    fallback: "Olá, <highlight>{{username}}</highlight>! Esperamos que você esteja tendo um ótimo dia!"
  },
  h = {
    victories: "Vitórias totais",
    eliminations: "Eliminações totais",
    killDeathRatio: "{{ratio}} K/D",
    matches: "Partidas jogadas"
  },
  o = {
    forecast: "Previsão",
    location: "Terreno Apollo",
    now: "Agora",
    forecastRegion: "Previsão do tempo para 24 horas. Role para ver as próximas horas.",
    conditions: {
      heatwave: "Onda de calor",
      sunny: "Ensolarado",
      warm: "Quente",
      cool: "Fresco",
      chilly: "Frio",
      lightSnow: "Neve fraca",
      heavySnow: "Neve forte",
      blizzard: "Nevasca"
    },
    summary: {
      loading: "Carregando a previsão...",
      changeToday: "Previsão: {{condition}} por volta de {{time}}.",
      changeOnDay: "Previsão: {{condition}} por volta de {{time}} de {{day}}.",
      steady: "{{condition}} nas próximas horas.",
      noChanges: "Nenhuma mudança prevista tão cedo."
    }
  },
  r = {
    ariaLabel: "Doe para apoiar o Sovereign",
    header: "Ajude a apoiar o Sovereign",
    subheader: "Doar"
  },
  t = {
    categories: {
      update: "Atualização",
      event: "Evento",
      patch: "Notas de atualização"
    },
    moreUpdates: "Mais atualizações",
    readMore: "Leia mais"
  },
  g = {
    sections: a,
    friendsOnline: e,
    greeting: i,
    stats: h,
    weather: o,
    donate: r,
    news: t
  };
export {
  g as
  default, r as donate, e as friendsOnline, i as greeting, t as news, a as sections, h as stats, o as weather
};
