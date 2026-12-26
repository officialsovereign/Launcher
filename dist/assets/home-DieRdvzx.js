const e = {
    rightNow: "Right Now on the Island",
    news: "News & updates"
  },
  h = {
    count_one: "{{count, number}} friend",
    count_other: "{{count, number}} friends",
    playingNow: "playing now"
  },
  i = {
    messages: {
      sunNotOut: "I would say bright and early <highlight>{{username}}</highlight>, but the sun's not even out yet.",
      wakeUpAndDropIn: "Wake up and drop in, <highlight>{{username}}</highlight>! Sovereign's ready, are you?",
      riseShineVictoryRoyale: "Rise, shine, and get that Victory Royale, <highlight>{{username}}</highlight>! Shit isn't gonna get itself.",
      gameFirst: "Game first, get your life together later, <highlight>{{username}}</highlight>. The day just started.",
      getOnAlready: "Get on already, dipshit. The squad's waiting on you, <highlight>{{username}}</highlight>.",
      oneMoreMatch: "One more match wouldn't hurt, <highlight>{{username}}</highlight>. Right?",
      battleBusWaiting: "The Battle Bus is waiting, <highlight>{{username}}</highlight>. Make your morning legendary!",
      startYourMorning: "Start your morning in the best way, <highlight>{{username}}</highlight>.",
      goodMorning: "Good morning, <highlight>{{username}}</highlight>! Sovereign awaits you.",
      awake: "Awake, <highlight>{{username}}</highlight>?",
      riseAndShine: "Rise and shine, <highlight>{{username}}</highlight>.",
      beforeHectic: "Before the day gets hectic, <highlight>{{username}}</highlight>, just get on.",
      sunHasRisen: "The sun has risen, <highlight>{{username}}</highlight>. Join us!",
      dontHitSnooze: "Don't hit snooze on this, <highlight>{{username}}</highlight>.",
      sunIsUp: "The sun is up, and so is the Battle Bus, <highlight>{{username}}</highlight>.",
      workCanWait: "Work can wait, <highlight>{{username}}</highlight> Get the fuck on.",
      lunchBreak: "Lunch break = loot break, <highlight>{{username}}</highlight>. See you on the battle bus!",
      friendsAreOn: "Your friends are on, <highlight>{{username}}</highlight>. Don't miss out!",
      whyWait: "Why wait, <highlight>{{username}}</highlight>? Make your day unforgettable.",
      perfectTime: "Perfect time to get on, <highlight>{{username}}</highlight>. The sun's at its peak.",
      goodAfternoon: "Good afternoon, <highlight>{{username}}</highlight>! It's time.",
      cureForBoredom: "The best cure for boredom, <highlight>{{username}}</highlight>? A Sovereign game.",
      squadReadyToDrop: "Your squad is ready to drop, <highlight>{{username}}</highlight>. Let's make it happen!",
      whoNeedsSleep: "Who needs sleep, <highlight>{{username}}</highlight>? Get on.",
      beforeBedtime: "Get on before it's bedtime, <highlight>{{username}}</highlight>.",
      forgetSleep: "Forget sleep, <highlight>{{username}}</highlight>. Who cares?",
      dontLetNightEnd: "Don't let the night end, <highlight>{{username}}</highlight>. One more game.",
      oneMoreGame: "All you need is one more game, <highlight>{{username}}</highlight>. One more game.",
      squadReady: "Your squad is ready, <highlight>{{username}}</highlight>. Right?",
      welcomeBack: "Welcome back, <highlight>{{username}}</highlight>.",
      lockIn: "<highlight>{{username}}</highlight>, lock the fuck in.",
      notOneGame: "<highlight>{{username}}</highlight>, we both know you're not getting off after one game."
    },
    fallback: "Hello, <highlight>{{username}}</highlight>! Hope you’re having a great day!"
  },
  t = {
    victories: "Lifetime victories",
    eliminations: "Lifetime eliminations",
    killDeathRatio: "{{ratio}} k/d",
    matches: "Matches played"
  },
  n = {
    forecast: "Forecast",
    location: "Apollo Terrain",
    now: "Now",
    forecastRegion: "24-hour weather forecast. Scroll to see later hours.",
    conditions: {
      heatwave: "Heatwave",
      sunny: "Sunny",
      warm: "Warm",
      cool: "Cool",
      chilly: "Chilly",
      lightSnow: "Light Snow",
      heavySnow: "Heavy Snow",
      blizzard: "Blizzard"
    },
    summary: {
      loading: "Loading the forecast...",
      changeToday: "{{condition}} expected around {{time}}.",
      changeOnDay: "{{condition}} expected around {{time}} on {{day}}.",
      steady: "{{condition}} for the next few hours.",
      noChanges: "No changes expected soon."
    }
  },
  o = {
    ariaLabel: "Donate to support Sovereign",
    header: "Help support Sovereign",
    subheader: "Donate"
  },
  g = {
    categories: {
      update: "Update",
      event: "Event",
      patch: "Patch notes"
    },
    moreUpdates: "More updates",
    readMore: "Read more"
  },
  a = {
    sections: e,
    friendsOnline: h,
    greeting: i,
    stats: t,
    weather: n,
    donate: o,
    news: g
  };
export {
  a as
  default, o as donate, h as friendsOnline, i as greeting, g as news, e as sections, t as stats, n as weather
};
