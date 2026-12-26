const h = {
    rightNow: "岛上正在发生",
    news: "新闻与更新"
  },
  i = {
    count_other: "{{count, number}} 位好友",
    playingNow: "正在游戏"
  },
  e = {
    messages: {
      sunNotOut: "本想说一句“起得真早”，<highlight>{{username}}</highlight>，可太阳都还没出来呢。",
      wakeUpAndDropIn: "醒醒，准备空降了，<highlight>{{username}}</highlight>！Sovereign 已经准备好了，你呢？",
      riseShineVictoryRoyale: "起床啦，去拿下胜利吧，<highlight>{{username}}</highlight>！胜利可不会自己送上门。",
      gameFirst: "先打游戏，人生以后再说，<highlight>{{username}}</highlight>。今天才刚开始。",
      getOnAlready: "赶紧上线啊，笨蛋。小队都在等你了，<highlight>{{username}}</highlight>。",
      oneMoreMatch: "再来一局也无妨吧，<highlight>{{username}}</highlight>？",
      battleBusWaiting: "战斗巴士在等你，<highlight>{{username}}</highlight>。让这个早晨成为传说！",
      startYourMorning: "用最好的方式开启早晨吧，<highlight>{{username}}</highlight>。",
      goodMorning: "早上好，<highlight>{{username}}</highlight>！Sovereign 在等你。",
      awake: "醒了吗，<highlight>{{username}}</highlight>？",
      riseAndShine: "起床啦，<highlight>{{username}}</highlight>。",
      beforeHectic: "趁今天还没忙起来，<highlight>{{username}}</highlight>，快上线吧。",
      sunHasRisen: "太阳升起来了，<highlight>{{username}}</highlight>。快来加入我们！",
      dontHitSnooze: "这次别再按贪睡了，<highlight>{{username}}</highlight>。",
      sunIsUp: "太阳出来了，战斗巴士也出发了，<highlight>{{username}}</highlight>。",
      workCanWait: "工作可以等，<highlight>{{username}}</highlight>，给我他妈的赶紧上线。",
      lunchBreak: "午休 = 搜刮时间，<highlight>{{username}}</highlight>。战斗巴士上见！",
      friendsAreOn: "你的好友都在线，<highlight>{{username}}</highlight>。别错过了！",
      whyWait: "还等什么，<highlight>{{username}}</highlight>？让今天难忘一些。",
      perfectTime: "现在上线正是时候，<highlight>{{username}}</highlight>。太阳正当空。",
      goodAfternoon: "下午好，<highlight>{{username}}</highlight>！是时候了。",
      cureForBoredom: "治无聊的最好办法是什么，<highlight>{{username}}</highlight>？来一局 Sovereign。",
      squadReadyToDrop: "你的小队已准备好空降，<highlight>{{username}}</highlight>。出发吧！",
      whoNeedsSleep: "谁还要睡觉啊，<highlight>{{username}}</highlight>？快上线。",
      beforeBedtime: "睡觉前快上线玩一会儿，<highlight>{{username}}</highlight>。",
      forgetSleep: "别管睡觉了，<highlight>{{username}}</highlight>。谁在乎呢？",
      dontLetNightEnd: "别让今晚就这么结束，<highlight>{{username}}</highlight>。再来一局。",
      oneMoreGame: "你只需要再来一局，<highlight>{{username}}</highlight>。就一局。",
      squadReady: "你的小队准备好了，<highlight>{{username}}</highlight>。对吧？",
      welcomeBack: "欢迎回来，<highlight>{{username}}</highlight>。",
      lockIn: "<highlight>{{username}}</highlight>，给我他妈的认真起来。",
      notOneGame: "<highlight>{{username}}</highlight>，我们都知道你不可能只玩一局就下线。"
    },
    fallback: "你好，<highlight>{{username}}</highlight>！祝你今天过得愉快！"
  },
  g = {
    victories: "生涯胜场",
    eliminations: "生涯淘汰",
    killDeathRatio: "K/D {{ratio}}",
    matches: "已玩场次"
  },
  t = {
    forecast: "天气预报",
    location: "阿波罗岛",
    now: "现在",
    forecastRegion: "24 小时天气预报。滚动查看之后的时段。",
    conditions: {
      heatwave: "热浪",
      sunny: "晴",
      warm: "温暖",
      cool: "凉爽",
      chilly: "寒冷",
      lightSnow: "小雪",
      heavySnow: "大雪",
      blizzard: "暴风雪"
    },
    summary: {
      loading: "正在加载天气预报...",
      changeToday: "预计 {{time}} 左右转为{{condition}}。",
      changeOnDay: "预计{{day}} {{time}} 左右转为{{condition}}。",
      steady: "未来几小时持续{{condition}}。",
      noChanges: "近期天气预计不会变化。"
    }
  },
  n = {
    ariaLabel: "捐助支持 Sovereign",
    header: "帮助支持 Sovereign",
    subheader: "捐助"
  },
  a = {
    categories: {
      update: "更新",
      event: "活动",
      patch: "补丁说明"
    },
    moreUpdates: "更多更新",
    readMore: "阅读全文"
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
