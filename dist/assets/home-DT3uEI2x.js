const e = {
    rightNow: "Teraz na wyspie",
    news: "Wieści i aktualizacje"
  },
  i = {
    count_one: "{{count, number}} znajomy",
    count_few: "{{count, number}} znajomych",
    count_many: "{{count, number}} znajomych",
    count_other: "{{count, number}} znajomego",
    playingNow: "gra teraz"
  },
  h = {
    messages: {
      sunNotOut: "Powiedziałbym „wcześnie i rześko”, <highlight>{{username}}</highlight>, ale słońca jeszcze nawet nie ma.",
      wakeUpAndDropIn: "Pobudka i do skoku, <highlight>{{username}}</highlight>! Sovereign jest gotowy, a ty?",
      riseShineVictoryRoyale: "Wstawaj i zgarnij Królewskie Zwycięstwo, <highlight>{{username}}</highlight>! Samo się, kurwa, nie zdobędzie.",
      gameFirst: "Najpierw gra, ogarnianie życia później, <highlight>{{username}}</highlight>. Dzień dopiero się zaczął.",
      getOnAlready: "Wbijaj już, matole. Ekipa na ciebie czeka, <highlight>{{username}}</highlight>.",
      oneMoreMatch: "Jeszcze jeden mecz nie zaszkodzi, <highlight>{{username}}</highlight>. Prawda?",
      battleBusWaiting: "Autobus Bojowy czeka, <highlight>{{username}}</highlight>. Niech ten poranek będzie legendarny!",
      startYourMorning: "Zacznij poranek najlepiej, jak się da, <highlight>{{username}}</highlight>.",
      goodMorning: "Dzień dobry, <highlight>{{username}}</highlight>! Sovereign na ciebie czeka.",
      awake: "Nie śpisz, <highlight>{{username}}</highlight>?",
      riseAndShine: "Pobudka, <highlight>{{username}}</highlight>.",
      beforeHectic: "Zanim dzień zrobi się nerwowy, <highlight>{{username}}</highlight>, po prostu wbijaj.",
      sunHasRisen: "Słońce już wstało, <highlight>{{username}}</highlight>. Dołącz do nas!",
      dontHitSnooze: "Tylko nie drzemka, <highlight>{{username}}</highlight>.",
      sunIsUp: "Słońce już na niebie, a Autobus Bojowy też, <highlight>{{username}}</highlight>.",
      workCanWait: "Praca poczeka, <highlight>{{username}}</highlight>. Wbijaj, do cholery.",
      lunchBreak: "Przerwa na lunch = przerwa na łupy, <highlight>{{username}}</highlight>. Do zobaczenia w Autobusie Bojowym!",
      friendsAreOn: "Twoi znajomi grają, <highlight>{{username}}</highlight>. Nie przegap tego!",
      whyWait: "Na co czekasz, <highlight>{{username}}</highlight>? Niech ten dzień będzie niezapomniany.",
      perfectTime: "Idealna pora, żeby wbić, <highlight>{{username}}</highlight>. Słońce jest w zenicie.",
      goodAfternoon: "Dzień dobry, <highlight>{{username}}</highlight>! Już czas.",
      cureForBoredom: "Najlepsze lekarstwo na nudę, <highlight>{{username}}</highlight>? Mecz w Sovereign.",
      squadReadyToDrop: "Twoja drużyna jest gotowa do skoku, <highlight>{{username}}</highlight>. Do dzieła!",
      whoNeedsSleep: "Komu potrzebny sen, <highlight>{{username}}</highlight>? Wbijaj.",
      beforeBedtime: "Wbijaj, zanim pora spać, <highlight>{{username}}</highlight>.",
      forgetSleep: "Zapomnij o śnie, <highlight>{{username}}</highlight>. Kogo to obchodzi?",
      dontLetNightEnd: "Niech ta noc się nie kończy, <highlight>{{username}}</highlight>. Jeszcze jeden mecz.",
      oneMoreGame: "Potrzebujesz tylko jeszcze jednego meczu, <highlight>{{username}}</highlight>. Jeszcze jednego.",
      squadReady: "Twoja drużyna jest gotowa, <highlight>{{username}}</highlight>. Prawda?",
      welcomeBack: "Witaj z powrotem, <highlight>{{username}}</highlight>.",
      lockIn: "<highlight>{{username}}</highlight>, skup się, do cholery.",
      notOneGame: "<highlight>{{username}}</highlight>, oboje wiemy, że nie skończysz po jednym meczu."
    },
    fallback: "Cześć, <highlight>{{username}}</highlight>! Miłego dnia!"
  },
  a = {
    victories: "Wszystkie zwycięstwa",
    eliminations: "Wszystkie eliminacje",
    killDeathRatio: "{{ratio}} K/D",
    matches: "Rozegrane mecze"
  },
  o = {
    forecast: "Prognoza",
    location: "Teren Apollo",
    now: "Teraz",
    forecastRegion: "Prognoza pogody na 24 godziny. Przewiń, aby zobaczyć kolejne godziny.",
    conditions: {
      heatwave: "Upał",
      sunny: "Słonecznie",
      warm: "Ciepło",
      cool: "Chłodno",
      chilly: "Zimno",
      lightSnow: "Lekki śnieg",
      heavySnow: "Intensywny śnieg",
      blizzard: "Zamieć"
    },
    summary: {
      loading: "Wczytywanie prognozy...",
      changeToday: "{{condition}} – spodziewane około {{time}}.",
      changeOnDay: "{{condition}} – spodziewane około {{time}} ({{day}}).",
      steady: "{{condition}} przez najbliższe godziny.",
      noChanges: "Wkrótce bez zmian."
    }
  },
  n = {
    ariaLabel: "Wesprzyj Sovereign",
    header: "Pomóż wspierać Sovereign",
    subheader: "Wesprzyj"
  },
  g = {
    categories: {
      update: "Aktualizacja",
      event: "Wydarzenie",
      patch: "Lista zmian"
    },
    moreUpdates: "Więcej aktualizacji",
    readMore: "Czytaj więcej"
  },
  t = {
    sections: e,
    friendsOnline: i,
    greeting: h,
    stats: a,
    weather: o,
    donate: n,
    news: g
  };
export {
  t as
  default, n as donate, i as friendsOnline, h as greeting, g as news, e as sections, a as stats, o as weather
};
