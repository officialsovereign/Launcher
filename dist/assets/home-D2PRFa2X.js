const h = {
    rightNow: "島の最新情報",
    news: "ニュース＆アップデート"
  },
  i = {
    count_other: "フレンド{{count, number}}人が",
    playingNow: "プレイ中"
  },
  e = {
    messages: {
      sunNotOut: "早起きだね、<highlight>{{username}}</highlight>…って言いたいけど、まだ日も昇ってないぞ。",
      wakeUpAndDropIn: "起きて降下しよう、<highlight>{{username}}</highlight>！Sovereignは準備OK。そっちは？",
      riseShineVictoryRoyale: "起きてビクロイ取りに行こう、<highlight>{{username}}</highlight>！ビクロイは勝手に転がってこないぞ。",
      gameFirst: "まずはゲーム、人生の立て直しは後回し、<highlight>{{username}}</highlight>。一日はまだ始まったばかり。",
      getOnAlready: "さっさとインしろよ、バカ。スクワッドが待ってるぞ、<highlight>{{username}}</highlight>。",
      oneMoreMatch: "あと1試合くらいなら大丈夫だよね、<highlight>{{username}}</highlight>？",
      battleBusWaiting: "バトルバスが待ってるぞ、<highlight>{{username}}</highlight>。レジェンドな朝にしよう！",
      startYourMorning: "最高の形で朝を始めよう、<highlight>{{username}}</highlight>。",
      goodMorning: "おはよう、<highlight>{{username}}</highlight>！Sovereignが待ってるよ。",
      awake: "起きてる、<highlight>{{username}}</highlight>？",
      riseAndShine: "おはよう、起きる時間だよ、<highlight>{{username}}</highlight>。",
      beforeHectic: "忙しくなる前に、とりあえずインしよう、<highlight>{{username}}</highlight>。",
      sunHasRisen: "日が昇ったぞ、<highlight>{{username}}</highlight>。一緒に遊ぼう！",
      dontHitSnooze: "これはスヌーズ禁止だぞ、<highlight>{{username}}</highlight>。",
      sunIsUp: "太陽もバトルバスも出発してるぞ、<highlight>{{username}}</highlight>。",
      workCanWait: "仕事は後でいい、<highlight>{{username}}</highlight>。とっととインしろ。",
      lunchBreak: "昼休み＝物資集めタイム、<highlight>{{username}}</highlight>。バトルバスで会おう！",
      friendsAreOn: "フレンドがオンラインだよ、<highlight>{{username}}</highlight>。乗り遅れるな！",
      whyWait: "何を待ってるの、<highlight>{{username}}</highlight>？忘れられない一日にしよう。",
      perfectTime: "インするには最高のタイミングだよ、<highlight>{{username}}</highlight>。太陽も真上だ。",
      goodAfternoon: "こんにちは、<highlight>{{username}}</highlight>！時間だよ。",
      cureForBoredom: "退屈に一番効くのは何だと思う、<highlight>{{username}}</highlight>？Sovereignの1試合だ。",
      squadReadyToDrop: "スクワッドは降下準備OKだ、<highlight>{{username}}</highlight>。やってやろう！",
      whoNeedsSleep: "睡眠なんていらないでしょ、<highlight>{{username}}</highlight>？インしよう。",
      beforeBedtime: "寝る前にインしよう、<highlight>{{username}}</highlight>。",
      forgetSleep: "睡眠なんて忘れよう、<highlight>{{username}}</highlight>。気にするな。",
      dontLetNightEnd: "夜はまだ終わらせない、<highlight>{{username}}</highlight>。もう1試合。",
      oneMoreGame: "必要なのはあと1試合だけ、<highlight>{{username}}</highlight>。もう1試合。",
      squadReady: "スクワッドの準備はできてるよ、<highlight>{{username}}</highlight>。だよね？",
      welcomeBack: "おかえり、<highlight>{{username}}</highlight>。",
      lockIn: "<highlight>{{username}}</highlight>、いい加減本気出せ。",
      notOneGame: "<highlight>{{username}}</highlight>、1試合でやめられないのはお互いわかってるよね。"
    },
    fallback: "こんにちは、<highlight>{{username}}</highlight>！素敵な一日を！"
  },
  g = {
    victories: "通算勝利数",
    eliminations: "通算撃破数",
    killDeathRatio: "K/D {{ratio}}",
    matches: "プレイした試合数"
  },
  t = {
    forecast: "天気予報",
    location: "アポロ地形",
    now: "現在",
    forecastRegion: "24時間の天気予報。スクロールすると先の時間を表示します。",
    conditions: {
      heatwave: "猛暑",
      sunny: "晴れ",
      warm: "暖かい",
      cool: "涼しい",
      chilly: "肌寒い",
      lightSnow: "小雪",
      heavySnow: "大雪",
      blizzard: "吹雪"
    },
    summary: {
      loading: "天気予報を読み込み中...",
      changeToday: "{{time}}頃から{{condition}}の見込み。",
      changeOnDay: "{{day}}の{{time}}頃から{{condition}}の見込み。",
      steady: "この先数時間は{{condition}}。",
      noChanges: "しばらく天気の変化はない見込みです。"
    }
  },
  n = {
    ariaLabel: "寄付してSovereignを支援する",
    header: "Sovereignを支援しよう",
    subheader: "寄付"
  },
  a = {
    categories: {
      update: "アップデート",
      event: "イベント",
      patch: "パッチノート"
    },
    moreUpdates: "その他のアップデート",
    readMore: "続きを読む"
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
