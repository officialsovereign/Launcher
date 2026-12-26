const e = {
    rightNow: "En ce moment sur l'île",
    news: "Actus et mises à jour"
  },
  i = {
    count_one: "{{count, number}} ami",
    count_many: "{{count, number}} amis",
    count_other: "{{count, number}} amis",
    playingNow: "en jeu"
  },
  t = {
    messages: {
      sunNotOut: "J'aurais bien dit « debout de bonne heure », <highlight>{{username}}</highlight>, mais le soleil n'est même pas encore levé.",
      wakeUpAndDropIn: "Debout, et on saute, <highlight>{{username}}</highlight> ! Sovereign est prêt, et toi ?",
      riseShineVictoryRoyale: "Debout, et va chercher cette Victoire royale, <highlight>{{username}}</highlight> ! Elle va pas venir toute seule, putain.",
      gameFirst: "Le jeu d'abord, ta vie après, <highlight>{{username}}</highlight>. La journée ne fait que commencer.",
      getOnAlready: "Connecte-toi, abruti. L'escouade t'attend, <highlight>{{username}}</highlight>.",
      oneMoreMatch: "Une partie de plus, ça ne peut pas faire de mal, <highlight>{{username}}</highlight>. Pas vrai ?",
      battleBusWaiting: "Le Bus de combat t'attend, <highlight>{{username}}</highlight>. Rends ta matinée légendaire !",
      startYourMorning: "Commence ta matinée de la meilleure des façons, <highlight>{{username}}</highlight>.",
      goodMorning: "Bonjour, <highlight>{{username}}</highlight> ! Sovereign t'attend.",
      awake: "Réveillé, <highlight>{{username}}</highlight> ?",
      riseAndShine: "Debout là-dedans, <highlight>{{username}}</highlight>.",
      beforeHectic: "Avant que la journée ne s'emballe, <highlight>{{username}}</highlight>, connecte-toi.",
      sunHasRisen: "Le soleil s'est levé, <highlight>{{username}}</highlight>. Rejoins-nous !",
      dontHitSnooze: "Pas question d'appuyer sur snooze, <highlight>{{username}}</highlight>.",
      sunIsUp: "Le soleil est levé, et le Bus de combat aussi, <highlight>{{username}}</highlight>.",
      workCanWait: "Le boulot peut attendre, <highlight>{{username}}</highlight>. Connecte-toi, bordel.",
      lunchBreak: "Pause déj = pause butin, <highlight>{{username}}</highlight>. On se retrouve dans le Bus de combat !",
      friendsAreOn: "Tes amis sont connectés, <highlight>{{username}}</highlight>. Ne rate rien !",
      whyWait: "Pourquoi attendre, <highlight>{{username}}</highlight> ? Rends ta journée inoubliable.",
      perfectTime: "C'est le moment parfait pour te connecter, <highlight>{{username}}</highlight>. Le soleil est au zénith.",
      goodAfternoon: "Bon après-midi, <highlight>{{username}}</highlight> ! C'est l'heure.",
      cureForBoredom: "Le meilleur remède contre l'ennui, <highlight>{{username}}</highlight> ? Une partie de Sovereign.",
      squadReadyToDrop: "Ton escouade est prête à sauter, <highlight>{{username}}</highlight>. C'est parti !",
      whoNeedsSleep: "Qui a besoin de dormir, <highlight>{{username}}</highlight> ? Connecte-toi.",
      beforeBedtime: "Connecte-toi avant l'heure du dodo, <highlight>{{username}}</highlight>.",
      forgetSleep: "Oublie le sommeil, <highlight>{{username}}</highlight>. On s'en fiche !",
      dontLetNightEnd: "Ne laisse pas la nuit se terminer, <highlight>{{username}}</highlight>. Encore une partie.",
      oneMoreGame: "Il ne te faut qu'une partie de plus, <highlight>{{username}}</highlight>. Encore une partie.",
      squadReady: "Ton escouade est prête, <highlight>{{username}}</highlight>. Pas vrai ?",
      welcomeBack: "Bon retour, <highlight>{{username}}</highlight>.",
      lockIn: "<highlight>{{username}}</highlight>, concentre-toi, putain.",
      notOneGame: "<highlight>{{username}}</highlight>, on sait tous les deux que tu ne vas pas t'arrêter après une partie."
    },
    fallback: "Salut, <highlight>{{username}}</highlight> ! On te souhaite une excellente journée !"
  },
  h = {
    victories: "Victoires au total",
    eliminations: "Éliminations au total",
    killDeathRatio: "{{ratio}} K/D",
    matches: "Parties jouées"
  },
  n = {
    forecast: "Prévisions",
    location: "Terrain Apollo",
    now: "Maintenant",
    forecastRegion: "Prévisions météo sur 24 heures. Fais défiler pour voir les heures suivantes.",
    conditions: {
      heatwave: "Canicule",
      sunny: "Ensoleillé",
      warm: "Chaud",
      cool: "Frais",
      chilly: "Froid",
      lightSnow: "Neige légère",
      heavySnow: "Fortes chutes de neige",
      blizzard: "Blizzard"
    },
    summary: {
      loading: "Chargement des prévisions…",
      changeToday: "Prévision : {{condition}} vers {{time}}.",
      changeOnDay: "Prévision : {{condition}} le {{day}} vers {{time}}.",
      steady: "{{condition}} pour les prochaines heures.",
      noChanges: "Aucun changement prévu prochainement."
    }
  },
  a = {
    ariaLabel: "Faire un don pour soutenir Sovereign",
    header: "Soutiens Sovereign",
    subheader: "Faire un don"
  },
  o = {
    categories: {
      update: "Mise à jour",
      event: "Événement",
      patch: "Notes de patch"
    },
    moreUpdates: "Plus de mises à jour",
    readMore: "Lire la suite"
  },
  r = {
    sections: e,
    friendsOnline: i,
    greeting: t,
    stats: h,
    weather: n,
    donate: a,
    news: o
  };
export {
  r as
  default, a as donate, i as friendsOnline, t as greeting, o as news, e as sections, h as stats, n as weather
};
