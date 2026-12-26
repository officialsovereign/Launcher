const h = {
    rightNow: "Сейчас на острове",
    news: "Новости и обновления"
  },
  i = {
    count_one: "{{count, number}} друг",
    count_few: "{{count, number}} друга",
    count_many: "{{count, number}} друзей",
    count_other: "{{count, number}} друга",
    playingNow: "сейчас в игре"
  },
  e = {
    messages: {
      sunNotOut: "Я бы сказал «с добрым ранним утром, <highlight>{{username}}</highlight>», но солнце ещё даже не взошло.",
      wakeUpAndDropIn: "Просыпайся и прыгай, <highlight>{{username}}</highlight>! Sovereign готов, а ты?",
      riseShineVictoryRoyale: "Вставай и забирай Королевскую победу, <highlight>{{username}}</highlight>! Сама она, блин, себя не возьмёт.",
      gameFirst: "Сначала игра, а жизнь наладишь потом, <highlight>{{username}}</highlight>. День только начался.",
      getOnAlready: "Заходи уже, балбес. Отряд тебя ждёт, <highlight>{{username}}</highlight>.",
      oneMoreMatch: "Ещё один матч не повредит, <highlight>{{username}}</highlight>. Правда?",
      battleBusWaiting: "Боевой автобус ждёт, <highlight>{{username}}</highlight>. Сделай это утро легендарным!",
      startYourMorning: "Начни утро как надо, <highlight>{{username}}</highlight>.",
      goodMorning: "Доброе утро, <highlight>{{username}}</highlight>! Sovereign ждёт тебя.",
      awake: "Не спишь, <highlight>{{username}}</highlight>?",
      riseAndShine: "Подъём, <highlight>{{username}}</highlight>.",
      beforeHectic: "Пока день не закрутился, <highlight>{{username}}</highlight>, просто заходи.",
      sunHasRisen: "Солнце уже встало, <highlight>{{username}}</highlight>. Присоединяйся!",
      dontHitSnooze: "Только не откладывай будильник, <highlight>{{username}}</highlight>.",
      sunIsUp: "Солнце уже в небе, а Боевой автобус — тоже, <highlight>{{username}}</highlight>.",
      workCanWait: "Работа подождёт, <highlight>{{username}}</highlight>. Заходи, чёрт возьми.",
      lunchBreak: "Обеденный перерыв = перерыв на лут, <highlight>{{username}}</highlight>. Увидимся в Боевом автобусе!",
      friendsAreOn: "Твои друзья уже в игре, <highlight>{{username}}</highlight>. Не пропусти!",
      whyWait: "Чего ждать, <highlight>{{username}}</highlight>? Сделай этот день незабываемым.",
      perfectTime: "Самое время зайти, <highlight>{{username}}</highlight>. Солнце в зените.",
      goodAfternoon: "Добрый день, <highlight>{{username}}</highlight>! Пора.",
      cureForBoredom: "Лучшее лекарство от скуки, <highlight>{{username}}</highlight>? Матч в Sovereign.",
      squadReadyToDrop: "Твой отряд готов к высадке, <highlight>{{username}}</highlight>. Погнали!",
      whoNeedsSleep: "Кому нужен сон, <highlight>{{username}}</highlight>? Заходи.",
      beforeBedtime: "Заходи, пока не пора спать, <highlight>{{username}}</highlight>.",
      forgetSleep: "Забудь про сон, <highlight>{{username}}</highlight>. Кому он нужен?",
      dontLetNightEnd: "Пусть эта ночь не кончается, <highlight>{{username}}</highlight>. Ещё одна катка.",
      oneMoreGame: "Всё, что нужно, — ещё одна катка, <highlight>{{username}}</highlight>. Ещё одна.",
      squadReady: "Твой отряд готов, <highlight>{{username}}</highlight>. Правда?",
      welcomeBack: "С возвращением, <highlight>{{username}}</highlight>.",
      lockIn: "<highlight>{{username}}</highlight>, соберись, чёрт возьми.",
      notOneGame: "<highlight>{{username}}</highlight>, мы оба знаем, что одной каткой ты не ограничишься."
    },
    fallback: "Привет, <highlight>{{username}}</highlight>! Отличного дня!"
  },
  g = {
    victories: "Всего побед",
    eliminations: "Всего устранений",
    killDeathRatio: "{{ratio}} K/D",
    matches: "Сыграно матчей"
  },
  t = {
    forecast: "Прогноз",
    location: "Местность Аполлон",
    now: "Сейчас",
    forecastRegion: "Прогноз погоды на 24 часа. Прокрутите, чтобы увидеть следующие часы.",
    conditions: {
      heatwave: "Жара",
      sunny: "Солнечно",
      warm: "Тепло",
      cool: "Прохладно",
      chilly: "Холодно",
      lightSnow: "Небольшой снег",
      heavySnow: "Сильный снег",
      blizzard: "Метель"
    },
    summary: {
      loading: "Загрузка прогноза...",
      changeToday: "{{condition}} — ожидается около {{time}}.",
      changeOnDay: "{{condition}} — ожидается около {{time}} ({{day}}).",
      steady: "{{condition}} в ближайшие часы.",
      noChanges: "В ближайшее время без изменений."
    }
  },
  n = {
    ariaLabel: "Поддержать Sovereign",
    header: "Помогите поддержать Sovereign",
    subheader: "Поддержать"
  },
  a = {
    categories: {
      update: "Обновление",
      event: "Событие",
      patch: "Список изменений"
    },
    moreUpdates: "Больше обновлений",
    readMore: "Читать далее"
  },
  l = {
    sections: h,
    friendsOnline: i,
    greeting: e,
    stats: g,
    weather: t,
    donate: n,
    news: a
  };
export {
  l as
  default, n as donate, i as friendsOnline, e as greeting, a as news, h as sections, g as stats, t as weather
};
