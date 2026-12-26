const h = {
    rightNow: "지금 섬에서는",
    news: "뉴스 및 업데이트"
  },
  i = {
    count_other: "친구 {{count, number}}명",
    playingNow: "플레이 중"
  },
  e = {
    messages: {
      sunNotOut: "일찍 일어났네, <highlight>{{username}}</highlight>... 라고 하고 싶지만 아직 해도 안 떴어.",
      wakeUpAndDropIn: "일어나서 강하하자, <highlight>{{username}}</highlight>! Sovereign은 준비됐어, 너는?",
      riseShineVictoryRoyale: "일어나서 빅토리 로얄 따러 가자, <highlight>{{username}}</highlight>! 승리가 알아서 굴러오진 않잖아.",
      gameFirst: "게임 먼저, 인생 정리는 나중에, <highlight>{{username}}</highlight>. 하루는 이제 막 시작됐어.",
      getOnAlready: "빨리 접속해, 이 멍청아. 스쿼드가 기다리고 있잖아, <highlight>{{username}}</highlight>.",
      oneMoreMatch: "한 판 더 해도 괜찮지, <highlight>{{username}}</highlight>? 그렇지?",
      battleBusWaiting: "배틀버스가 기다리고 있어, <highlight>{{username}}</highlight>. 전설적인 아침을 만들어 봐!",
      startYourMorning: "최고의 방법으로 아침을 시작해, <highlight>{{username}}</highlight>.",
      goodMorning: "좋은 아침, <highlight>{{username}}</highlight>! Sovereign이 기다리고 있어.",
      awake: "일어났어, <highlight>{{username}}</highlight>?",
      riseAndShine: "일어날 시간이야, <highlight>{{username}}</highlight>.",
      beforeHectic: "바빠지기 전에 일단 접속해, <highlight>{{username}}</highlight>.",
      sunHasRisen: "해가 떴어, <highlight>{{username}}</highlight>. 같이 하자!",
      dontHitSnooze: "이건 다시 알림 누르면 안 돼, <highlight>{{username}}</highlight>.",
      sunIsUp: "해도 떴고 배틀버스도 떴어, <highlight>{{username}}</highlight>.",
      workCanWait: "일은 나중에 해도 돼, <highlight>{{username}}</highlight>. 당장 접속해.",
      lunchBreak: "점심시간 = 파밍 시간, <highlight>{{username}}</highlight>. 배틀버스에서 보자!",
      friendsAreOn: "친구들이 접속해 있어, <highlight>{{username}}</highlight>. 놓치지 마!",
      whyWait: "뭘 기다려, <highlight>{{username}}</highlight>? 잊지 못할 하루로 만들어 봐.",
      perfectTime: "접속하기 딱 좋은 시간이야, <highlight>{{username}}</highlight>. 해가 중천에 떴어.",
      goodAfternoon: "좋은 오후, <highlight>{{username}}</highlight>! 때가 됐어.",
      cureForBoredom: "심심할 때 최고의 약이 뭔지 알아, <highlight>{{username}}</highlight>? Sovereign 한 판이지.",
      squadReadyToDrop: "스쿼드가 강하할 준비를 마쳤어, <highlight>{{username}}</highlight>. 가 보자고!",
      whoNeedsSleep: "잠이 무슨 필요야, <highlight>{{username}}</highlight>? 접속해.",
      beforeBedtime: "자기 전에 접속해, <highlight>{{username}}</highlight>.",
      forgetSleep: "잠은 잊어, <highlight>{{username}}</highlight>. 누가 신경 써?",
      dontLetNightEnd: "밤을 이대로 끝내지 마, <highlight>{{username}}</highlight>. 한 판 더.",
      oneMoreGame: "필요한 건 딱 한 판뿐이야, <highlight>{{username}}</highlight>. 한 판 더.",
      squadReady: "스쿼드는 준비됐어, <highlight>{{username}}</highlight>. 그렇지?",
      welcomeBack: "다시 온 걸 환영해, <highlight>{{username}}</highlight>.",
      lockIn: "<highlight>{{username}}</highlight>, 정신 똑바로 차려.",
      notOneGame: "<highlight>{{username}}</highlight>, 한 판만 하고 끝낼 리 없다는 거 우리 둘 다 알잖아."
    },
    fallback: "안녕하세요, <highlight>{{username}}</highlight>님! 즐거운 하루 보내세요!"
  },
  g = {
    victories: "통산 승리",
    eliminations: "통산 처치",
    killDeathRatio: "K/D {{ratio}}",
    matches: "플레이한 매치"
  },
  t = {
    forecast: "일기 예보",
    location: "아폴로 지형",
    now: "지금",
    forecastRegion: "24시간 일기 예보. 스크롤하면 이후 시간을 볼 수 있습니다.",
    conditions: {
      heatwave: "폭염",
      sunny: "맑음",
      warm: "따뜻함",
      cool: "선선함",
      chilly: "쌀쌀함",
      lightSnow: "약한 눈",
      heavySnow: "폭설",
      blizzard: "눈보라"
    },
    summary: {
      loading: "일기 예보 불러오는 중...",
      changeToday: "{{time}}경 {{condition}} 예상.",
      changeOnDay: "{{day}} {{time}}경 {{condition}} 예상.",
      steady: "앞으로 몇 시간 동안 {{condition}}.",
      noChanges: "당분간 날씨 변화가 없을 것으로 예상됩니다."
    }
  },
  n = {
    ariaLabel: "Sovereign 후원하기",
    header: "Sovereign을 후원해 주세요",
    subheader: "후원"
  },
  a = {
    categories: {
      update: "업데이트",
      event: "이벤트",
      patch: "패치 노트"
    },
    moreUpdates: "더 많은 업데이트",
    readMore: "더 보기"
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
