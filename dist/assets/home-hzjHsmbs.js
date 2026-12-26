const i = {
    rightNow: "Ora sull'isola",
    news: "Notizie e aggiornamenti"
  },
  e = {
    count_one: "{{count, number}} amico",
    count_many: "{{count, number}} amici",
    count_other: "{{count, number}} amici",
    playingNow: "in gioco ora"
  },
  a = {
    messages: {
      sunNotOut: "Direi di buon'ora, <highlight>{{username}}</highlight>, ma il sole non è ancora sorto.",
      wakeUpAndDropIn: "Svegliati e lanciati, <highlight>{{username}}</highlight>! Sovereign è pronto, e tu?",
      riseShineVictoryRoyale: "Sveglia, <highlight>{{username}}</highlight>, e vai a prenderti quella Vittoria Reale! Non si vince da sola, cazzo.",
      gameFirst: "Prima il gioco, la vita la sistemi dopo, <highlight>{{username}}</highlight>. La giornata è appena iniziata.",
      getOnAlready: "Entra e basta, coglione. La squadra aspetta te, <highlight>{{username}}</highlight>.",
      oneMoreMatch: "Un'altra partita non fa male, <highlight>{{username}}</highlight>. Giusto?",
      battleBusWaiting: "Il Bus della battaglia ti aspetta, <highlight>{{username}}</highlight>. Rendi leggendaria la tua mattinata!",
      startYourMorning: "Inizia la mattinata nel modo migliore, <highlight>{{username}}</highlight>.",
      goodMorning: "Buongiorno, <highlight>{{username}}</highlight>! Sovereign ti aspetta.",
      awake: "Già sveglio, <highlight>{{username}}</highlight>?",
      riseAndShine: "Sveglia, <highlight>{{username}}</highlight>!",
      beforeHectic: "Prima che la giornata si faccia frenetica, <highlight>{{username}}</highlight>, entra e basta.",
      sunHasRisen: "Il sole è sorto, <highlight>{{username}}</highlight>. Unisciti a noi!",
      dontHitSnooze: 'Niente pulsante "posticipa" stavolta, <highlight>{{username}}</highlight>.',
      sunIsUp: "Il sole è alto, e anche il Bus della battaglia, <highlight>{{username}}</highlight>.",
      workCanWait: "Il lavoro può aspettare, <highlight>{{username}}</highlight>. Entra, cazzo.",
      lunchBreak: "Pausa pranzo = pausa bottino, <highlight>{{username}}</highlight>. Ci vediamo sul Bus della battaglia!",
      friendsAreOn: "I tuoi amici sono online, <highlight>{{username}}</highlight>. Non perderti il divertimento!",
      whyWait: "Perché aspettare, <highlight>{{username}}</highlight>? Rendi la tua giornata indimenticabile.",
      perfectTime: "Momento perfetto per entrare, <highlight>{{username}}</highlight>. Il sole è al culmine.",
      goodAfternoon: "Buon pomeriggio, <highlight>{{username}}</highlight>! È il momento.",
      cureForBoredom: "La miglior cura per la noia, <highlight>{{username}}</highlight>? Una partita su Sovereign.",
      squadReadyToDrop: "La tua squadra è pronta al lancio, <highlight>{{username}}</highlight>. Facciamolo!",
      whoNeedsSleep: "Chi ha bisogno di dormire, <highlight>{{username}}</highlight>? Entra.",
      beforeBedtime: "Entra prima che sia ora di andare a letto, <highlight>{{username}}</highlight>.",
      forgetSleep: "Lascia perdere il sonno, <highlight>{{username}}</highlight>. Chi se ne frega?",
      dontLetNightEnd: "Non lasciare che la notte finisca, <highlight>{{username}}</highlight>. Un'altra partita.",
      oneMoreGame: "Ti basta solo un'altra partita, <highlight>{{username}}</highlight>. Solo un'altra.",
      squadReady: "La tua squadra è pronta, <highlight>{{username}}</highlight>. Giusto?",
      welcomeBack: "Bentornato, <highlight>{{username}}</highlight>.",
      lockIn: "<highlight>{{username}}</highlight>, concentrati, cazzo.",
      notOneGame: "<highlight>{{username}}</highlight>, lo sappiamo entrambi che non smetterai dopo una partita."
    },
    fallback: "Ciao, <highlight>{{username}}</highlight>! Speriamo che tu stia passando una bella giornata!"
  },
  t = {
    victories: "Vittorie totali",
    eliminations: "Eliminazioni totali",
    killDeathRatio: "{{ratio}} U/M",
    matches: "Partite giocate"
  },
  h = {
    forecast: "Previsioni",
    location: "Terreno Apollo",
    now: "Ora",
    forecastRegion: "Previsioni meteo per 24 ore. Scorri per vedere le ore successive.",
    conditions: {
      heatwave: "Ondata di caldo",
      sunny: "Soleggiato",
      warm: "Caldo",
      cool: "Fresco",
      chilly: "Freddo",
      lightSnow: "Neve leggera",
      heavySnow: "Neve intensa",
      blizzard: "Bufera di neve"
    },
    summary: {
      loading: "Caricamento delle previsioni...",
      changeToday: "Previsto: {{condition}} verso le {{time}}.",
      changeOnDay: "Previsto: {{condition}} verso le {{time}} di {{day}}.",
      steady: "{{condition}} per le prossime ore.",
      noChanges: "Nessun cambiamento previsto a breve."
    }
  },
  o = {
    ariaLabel: "Fai una donazione per supportare Sovereign",
    header: "Aiuta a supportare Sovereign",
    subheader: "Dona"
  },
  n = {
    categories: {
      update: "Aggiornamento",
      event: "Evento",
      patch: "Note della patch"
    },
    moreUpdates: "Altri aggiornamenti",
    readMore: "Leggi di più"
  },
  g = {
    sections: i,
    friendsOnline: e,
    greeting: a,
    stats: t,
    weather: h,
    donate: o,
    news: n
  };
export {
  g as
  default, o as donate, e as friendsOnline, a as greeting, n as news, i as sections, t as stats, h as weather
};
