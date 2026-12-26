const e = {
    rightNow: "Ahora mismo en la isla",
    news: "Noticias y novedades"
  },
  a = {
    count_one: "{{count, number}} amigo",
    count_many: "{{count, number}} amigos",
    count_other: "{{count, number}} amigos",
    playingNow: "jugando ahora"
  },
  i = {
    messages: {
      sunNotOut: "Diría que llegas tempranito, <highlight>{{username}}</highlight>, pero ni siquiera salió el sol.",
      wakeUpAndDropIn: "¡Despierta y salta, <highlight>{{username}}</highlight>! Sovereign está listo, ¿y tú?",
      riseShineVictoryRoyale: "¡Arriba, <highlight>{{username}}</highlight>, ve por esa Victoria Real! No se va a ganar sola, carajo.",
      gameFirst: "Primero a jugar y luego ya ordenas tu vida, <highlight>{{username}}</highlight>. El día acaba de empezar.",
      getOnAlready: "Conéctate ya, tarado. El escuadrón te está esperando, <highlight>{{username}}</highlight>.",
      oneMoreMatch: "Una partida más no hace daño, <highlight>{{username}}</highlight>. ¿Verdad?",
      battleBusWaiting: "El autobús de batalla te espera, <highlight>{{username}}</highlight>. ¡Haz que tu mañana sea legendaria!",
      startYourMorning: "Empieza la mañana de la mejor forma, <highlight>{{username}}</highlight>.",
      goodMorning: "¡Buenos días, <highlight>{{username}}</highlight>! Sovereign te espera.",
      awake: "¿Ya despierto, <highlight>{{username}}</highlight>?",
      riseAndShine: "Arriba, que ya es de día, <highlight>{{username}}</highlight>.",
      beforeHectic: "Antes de que el día se complique, <highlight>{{username}}</highlight>, conéctate.",
      sunHasRisen: "Salió el sol, <highlight>{{username}}</highlight>. ¡Únete!",
      dontHitSnooze: "No pospongas la alarma para esto, <highlight>{{username}}</highlight>.",
      sunIsUp: "Ya salió el sol, y también el autobús de batalla, <highlight>{{username}}</highlight>.",
      workCanWait: "El trabajo puede esperar, <highlight>{{username}}</highlight>. Conéctate de una puta vez.",
      lunchBreak: "Hora del almuerzo = hora de lootear, <highlight>{{username}}</highlight>. ¡Nos vemos en el autobús de batalla!",
      friendsAreOn: "Tus amigos están conectados, <highlight>{{username}}</highlight>. ¡No te lo pierdas!",
      whyWait: "¿Para qué esperar, <highlight>{{username}}</highlight>? Haz que hoy sea inolvidable.",
      perfectTime: "Momento perfecto para conectarse, <highlight>{{username}}</highlight>. El sol está en lo más alto.",
      goodAfternoon: "¡Buenas tardes, <highlight>{{username}}</highlight>! Llegó la hora.",
      cureForBoredom: "¿La mejor cura para el aburrimiento, <highlight>{{username}}</highlight>? Una partida de Sovereign.",
      squadReadyToDrop: "Tu escuadrón está listo para saltar, <highlight>{{username}}</highlight>. ¡Hagámoslo!",
      whoNeedsSleep: "¿Quién necesita dormir, <highlight>{{username}}</highlight>? Conéctate.",
      beforeBedtime: "Conéctate antes de irte a la cama, <highlight>{{username}}</highlight>.",
      forgetSleep: "Olvídate de dormir, <highlight>{{username}}</highlight>. ¿A quién le importa?",
      dontLetNightEnd: "Que no se acabe la noche, <highlight>{{username}}</highlight>. Una partida más.",
      oneMoreGame: "Solo te hace falta una partida más, <highlight>{{username}}</highlight>. Una más.",
      squadReady: "Tu escuadrón está listo, <highlight>{{username}}</highlight>. ¿Verdad?",
      welcomeBack: "Bienvenido de nuevo, <highlight>{{username}}</highlight>.",
      lockIn: "<highlight>{{username}}</highlight>, concéntrate de una puta vez.",
      notOneGame: "<highlight>{{username}}</highlight>, los dos sabemos que no vas a parar después de una partida."
    },
    fallback: "¡Hola, <highlight>{{username}}</highlight>! ¡Que tengas un gran día!"
  },
  h = {
    victories: "Victorias totales",
    eliminations: "Eliminaciones totales",
    killDeathRatio: "{{ratio}} K/D",
    matches: "Partidas jugadas"
  },
  t = {
    forecast: "Pronóstico",
    location: "Terreno Apollo",
    now: "Ahora",
    forecastRegion: "Pronóstico del tiempo para 24 horas. Desplázate para ver las horas siguientes.",
    conditions: {
      heatwave: "Ola de calor",
      sunny: "Soleado",
      warm: "Cálido",
      cool: "Fresco",
      chilly: "Frío",
      lightSnow: "Nieve ligera",
      heavySnow: "Nevada intensa",
      blizzard: "Ventisca"
    },
    summary: {
      loading: "Cargando la pronóstico...",
      changeToday: "{{condition}} pronosticado hacia las {{time}}.",
      changeOnDay: "{{condition}} pronosticado hacia las {{time}} el {{day}}.",
      steady: "{{condition}} durante las próximas horas.",
      noChanges: "No se esperan cambios próximamente."
    }
  },
  o = {
    ariaLabel: "Dona para apoyar a Sovereign",
    header: "Ayuda a apoyar a Sovereign",
    subheader: "Donar"
  },
  n = {
    categories: {
      update: "Actualización",
      event: "Evento",
      patch: "Notas del parche"
    },
    moreUpdates: "Más novedades",
    readMore: "Leer más"
  },
  r = {
    sections: e,
    friendsOnline: a,
    greeting: i,
    stats: h,
    weather: t,
    donate: o,
    news: n
  };
export {
  r as
  default, o as donate, a as friendsOnline, i as greeting, n as news, e as sections, h as stats, t as weather
};
