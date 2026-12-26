const h = {
    rightNow: "島上正在發生",
    news: "新聞與更新"
  },
  i = {
    count_other: "{{count, number}} 位好友",
    playingNow: "正在遊玩"
  },
  e = {
    messages: {
      sunNotOut: "本來想說一句「起得真早」，<highlight>{{username}}</highlight>，可是太陽根本還沒出來。",
      wakeUpAndDropIn: "醒醒，準備空降了，<highlight>{{username}}</highlight>！Sovereign 已經準備好了，你呢？",
      riseShineVictoryRoyale: "起床囉，去拿下勝利吧，<highlight>{{username}}</highlight>！勝利可不會自己送上門。",
      gameFirst: "先打遊戲，人生以後再說，<highlight>{{username}}</highlight>。今天才剛開始。",
      getOnAlready: "快點上線啦，笨蛋。小隊都在等你了，<highlight>{{username}}</highlight>。",
      oneMoreMatch: "再來一場也無妨吧，<highlight>{{username}}</highlight>？",
      battleBusWaiting: "戰鬥巴士在等你，<highlight>{{username}}</highlight>。讓這個早晨成為傳說！",
      startYourMorning: "用最棒的方式開啟早晨吧，<highlight>{{username}}</highlight>。",
      goodMorning: "早安，<highlight>{{username}}</highlight>！Sovereign 在等你。",
      awake: "醒了嗎，<highlight>{{username}}</highlight>？",
      riseAndShine: "起床囉，<highlight>{{username}}</highlight>。",
      beforeHectic: "趁今天還沒忙起來，<highlight>{{username}}</highlight>，快上線吧。",
      sunHasRisen: "太陽升起來了，<highlight>{{username}}</highlight>。快來加入我們！",
      dontHitSnooze: "這次別再按貪睡了，<highlight>{{username}}</highlight>。",
      sunIsUp: "太陽出來了，戰鬥巴士也出發了，<highlight>{{username}}</highlight>。",
      workCanWait: "工作可以等，<highlight>{{username}}</highlight>，給我他媽的快點上線。",
      lunchBreak: "午休 = 搜刮時間，<highlight>{{username}}</highlight>。戰鬥巴士上見！",
      friendsAreOn: "你的好友都在線上，<highlight>{{username}}</highlight>。別錯過了！",
      whyWait: "還等什麼，<highlight>{{username}}</highlight>？讓今天難忘一點。",
      perfectTime: "現在上線正是時候，<highlight>{{username}}</highlight>。太陽正高掛。",
      goodAfternoon: "午安，<highlight>{{username}}</highlight>！是時候了。",
      cureForBoredom: "治無聊的最好辦法是什麼，<highlight>{{username}}</highlight>？來一場 Sovereign。",
      squadReadyToDrop: "你的小隊已準備好空降，<highlight>{{username}}</highlight>。出發吧！",
      whoNeedsSleep: "誰還要睡覺啊，<highlight>{{username}}</highlight>？快上線。",
      beforeBedtime: "睡覺前快上線玩一下，<highlight>{{username}}</highlight>。",
      forgetSleep: "別管睡覺了，<highlight>{{username}}</highlight>。誰在乎？",
      dontLetNightEnd: "別讓今晚就這樣結束，<highlight>{{username}}</highlight>。再來一場。",
      oneMoreGame: "你只需要再來一場，<highlight>{{username}}</highlight>。就一場。",
      squadReady: "你的小隊準備好了，<highlight>{{username}}</highlight>。對吧？",
      welcomeBack: "歡迎回來，<highlight>{{username}}</highlight>。",
      lockIn: "<highlight>{{username}}</highlight>，給我他媽的認真起來。",
      notOneGame: "<highlight>{{username}}</highlight>，我們都知道你不可能只玩一場就下線。"
    },
    fallback: "你好，<highlight>{{username}}</highlight>！祝你有美好的一天！"
  },
  g = {
    victories: "生涯勝場",
    eliminations: "生涯淘汰",
    killDeathRatio: "K/D {{ratio}}",
    matches: "已玩場次"
  },
  t = {
    forecast: "天氣預報",
    location: "阿波羅島",
    now: "現在",
    forecastRegion: "24 小時天氣預報。捲動以查看之後的時段。",
    conditions: {
      heatwave: "熱浪",
      sunny: "晴",
      warm: "溫暖",
      cool: "涼爽",
      chilly: "寒冷",
      lightSnow: "小雪",
      heavySnow: "大雪",
      blizzard: "暴風雪"
    },
    summary: {
      loading: "正在載入天氣預報...",
      changeToday: "預計 {{time}} 左右轉為{{condition}}。",
      changeOnDay: "預計{{day}} {{time}} 左右轉為{{condition}}。",
      steady: "未來幾小時持續{{condition}}。",
      noChanges: "近期天氣預計不會變化。"
    }
  },
  n = {
    ariaLabel: "贊助支持 Sovereign",
    header: "幫助支持 Sovereign",
    subheader: "贊助"
  },
  a = {
    categories: {
      update: "更新",
      event: "活動",
      patch: "修補說明"
    },
    moreUpdates: "更多更新",
    readMore: "閱讀全文"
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
