const e = {
    rightNow: "Gerade auf der Insel",
    news: "News & Updates"
  },
  h = {
    count_one: "{{count, number}} Freund",
    count_other: "{{count, number}} Freunde",
    playingNow: "spielen gerade"
  },
  i = {
    messages: {
      sunNotOut: "Ich würde ja sagen „früh auf den Beinen“, <highlight>{{username}}</highlight>, aber die Sonne ist noch nicht mal aufgegangen.",
      wakeUpAndDropIn: "Aufwachen und abspringen, <highlight>{{username}}</highlight>! Sovereign ist bereit, du auch?",
      riseShineVictoryRoyale: "Raus aus den Federn und hol dir den Victory Royale, <highlight>{{username}}</highlight>! Der Scheiß holt sich nicht von allein.",
      gameFirst: "Erst zocken, Leben später, <highlight>{{username}}</highlight>. Der Tag hat gerade erst angefangen.",
      getOnAlready: "Komm endlich on, du Depp. Das Squad wartet auf dich, <highlight>{{username}}</highlight>.",
      oneMoreMatch: "Ein Match mehr schadet nicht, <highlight>{{username}}</highlight>. Oder?",
      battleBusWaiting: "Der Schlachtbus wartet, <highlight>{{username}}</highlight>. Mach deinen Morgen legendär!",
      startYourMorning: "Starte deinen Morgen auf die beste Art, <highlight>{{username}}</highlight>.",
      goodMorning: "Guten Morgen, <highlight>{{username}}</highlight>! Sovereign wartet auf dich.",
      awake: "Schon wach, <highlight>{{username}}</highlight>?",
      riseAndShine: "Aufstehen, <highlight>{{username}}</highlight>!",
      beforeHectic: "Bevor der Tag hektisch wird, <highlight>{{username}}</highlight>: Komm einfach on.",
      sunHasRisen: "Die Sonne ist aufgegangen, <highlight>{{username}}</highlight>. Sei dabei!",
      dontHitSnooze: "Hier wird nicht auf Schlummern gedrückt, <highlight>{{username}}</highlight>.",
      sunIsUp: "Die Sonne ist oben und der Schlachtbus auch, <highlight>{{username}}</highlight>.",
      workCanWait: "Die Arbeit kann warten, <highlight>{{username}}</highlight>. Komm verdammt noch mal on.",
      lunchBreak: "Mittagspause = Looten, <highlight>{{username}}</highlight>. Wir sehen uns im Schlachtbus!",
      friendsAreOn: "Deine Freunde sind on, <highlight>{{username}}</highlight>. Verpass nichts!",
      whyWait: "Worauf wartest du, <highlight>{{username}}</highlight>? Mach deinen Tag unvergesslich.",
      perfectTime: "Perfekte Zeit, um on zu kommen, <highlight>{{username}}</highlight>. Die Sonne steht am höchsten.",
      goodAfternoon: "Guten Tag, <highlight>{{username}}</highlight>! Es ist so weit.",
      cureForBoredom: "Das beste Mittel gegen Langeweile, <highlight>{{username}}</highlight>? Eine Runde Sovereign.",
      squadReadyToDrop: "Dein Squad ist bereit zum Absprung, <highlight>{{username}}</highlight>. Los geht’s!",
      whoNeedsSleep: "Wer braucht schon Schlaf, <highlight>{{username}}</highlight>? Komm on.",
      beforeBedtime: "Komm on, bevor Schlafenszeit ist, <highlight>{{username}}</highlight>.",
      forgetSleep: "Vergiss den Schlaf, <highlight>{{username}}</highlight>. Wen juckt’s?",
      dontLetNightEnd: "Lass die Nacht nicht enden, <highlight>{{username}}</highlight>. Noch eine Runde.",
      oneMoreGame: "Alles, was du brauchst, ist noch eine Runde, <highlight>{{username}}</highlight>. Noch eine Runde.",
      squadReady: "Dein Squad ist bereit, <highlight>{{username}}</highlight>. Oder?",
      welcomeBack: "Willkommen zurück, <highlight>{{username}}</highlight>.",
      lockIn: "<highlight>{{username}}</highlight>, jetzt verdammt noch mal konzentrieren.",
      notOneGame: "<highlight>{{username}}</highlight>, wir wissen beide, dass du nach einer Runde nicht aufhörst."
    },
    fallback: "Hallo, <highlight>{{username}}</highlight>! Wir wünschen dir einen tollen Tag!"
  },
  n = {
    victories: "Siege insgesamt",
    eliminations: "Eliminierungen insgesamt",
    killDeathRatio: "{{ratio}} K/D",
    matches: "Gespielte Matches"
  },
  t = {
    forecast: "Vorhersage",
    location: "Apollo-Gelände",
    now: "Jetzt",
    forecastRegion: "24-Stunden-Wettervorhersage. Scrolle, um spätere Stunden zu sehen.",
    conditions: {
      heatwave: "Hitzewelle",
      sunny: "Sonnig",
      warm: "Warm",
      cool: "Kühl",
      chilly: "Frisch",
      lightSnow: "Leichter Schnee",
      heavySnow: "Starker Schnee",
      blizzard: "Schneesturm"
    },
    summary: {
      loading: "Vorhersage wird geladen …",
      changeToday: "{{condition}} gegen {{time}} erwartet.",
      changeOnDay: "{{condition}} am {{day}} gegen {{time}} erwartet.",
      steady: "{{condition}} in den nächsten Stunden.",
      noChanges: "In nächster Zeit keine Änderungen erwartet."
    }
  },
  g = {
    ariaLabel: "Spende, um Sovereign zu unterstützen",
    header: "Unterstütze Sovereign",
    subheader: "Spenden"
  },
  a = {
    categories: {
      update: "Update",
      event: "Event",
      patch: "Patchnotes"
    },
    moreUpdates: "Weitere Updates",
    readMore: "Mehr lesen"
  },
  r = {
    sections: e,
    friendsOnline: h,
    greeting: i,
    stats: n,
    weather: t,
    donate: g,
    news: a
  };
export {
  r as
  default, g as donate, h as friendsOnline, i as greeting, a as news, e as sections, n as stats, t as weather
};
