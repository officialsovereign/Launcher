const a = {
    rightNow: "Şu An Adada",
    news: "Haberler ve güncellemeler"
  },
  i = {
    count_one: "{{count, number}} arkadaş",
    count_other: "{{count, number}} arkadaş",
    playingNow: "şu an oynuyor"
  },
  e = {
    messages: {
      sunNotOut: "Erkencisin derdim <highlight>{{username}}</highlight> ama daha güneş bile doğmadı.",
      wakeUpAndDropIn: "Uyan ve atla, <highlight>{{username}}</highlight>! Sovereign hazır, ya sen?",
      riseShineVictoryRoyale: "Uyan, kalk ve o Victory Royale'ı kap, <highlight>{{username}}</highlight>! O iş kendi kendine olmayacak.",
      gameFirst: "Önce oyun, hayatını sonra toparlarsın <highlight>{{username}}</highlight>. Gün daha yeni başladı.",
      getOnAlready: "Gir artık be salak. Takım seni bekliyor, <highlight>{{username}}</highlight>.",
      oneMoreMatch: "Bir maç daha kimseye zarar vermez, <highlight>{{username}}</highlight>. Değil mi?",
      battleBusWaiting: "Savaş Otobüsü seni bekliyor, <highlight>{{username}}</highlight>. Sabahını efsaneye çevir!",
      startYourMorning: "Sabaha en güzel şekilde başla, <highlight>{{username}}</highlight>.",
      goodMorning: "Günaydın, <highlight>{{username}}</highlight>! Sovereign seni bekliyor.",
      awake: "Uyandın mı, <highlight>{{username}}</highlight>?",
      riseAndShine: "Hadi kalk bakalım, <highlight>{{username}}</highlight>.",
      beforeHectic: "Gün yoğunlaşmadan önce <highlight>{{username}}</highlight>, bir gir şuna.",
      sunHasRisen: "Güneş doğdu, <highlight>{{username}}</highlight>. Aramıza katıl!",
      dontHitSnooze: "Bunu ertelemeye kalkma, <highlight>{{username}}</highlight>.",
      sunIsUp: "Güneş de doğdu, Savaş Otobüsü de kalktı, <highlight>{{username}}</highlight>.",
      workCanWait: "İş bekleyebilir, <highlight>{{username}}</highlight>. Gir lan artık.",
      lunchBreak: "Öğle arası = ganimet arası, <highlight>{{username}}</highlight>. Savaş Otobüsü'nde görüşürüz!",
      friendsAreOn: "Arkadaşların çevrimiçi, <highlight>{{username}}</highlight>. Kaçırma!",
      whyWait: "Neden bekliyorsun, <highlight>{{username}}</highlight>? Gününü unutulmaz yap.",
      perfectTime: "Girmek için tam zamanı, <highlight>{{username}}</highlight>. Güneş tepede.",
      goodAfternoon: "Tünaydın, <highlight>{{username}}</highlight>! Zamanı geldi.",
      cureForBoredom: "Can sıkıntısının en iyi ilacı ne mi, <highlight>{{username}}</highlight>? Bir Sovereign maçı.",
      squadReadyToDrop: "Takımın atlamaya hazır, <highlight>{{username}}</highlight>. Hadi yapalım şunu!",
      whoNeedsSleep: "Uykuya kim muhtaç, <highlight>{{username}}</highlight>? Gir.",
      beforeBedtime: "Yatma vakti gelmeden gir, <highlight>{{username}}</highlight>.",
      forgetSleep: "Uykuyu boş ver, <highlight>{{username}}</highlight>. Kimin umurunda?",
      dontLetNightEnd: "Gece bitmesin, <highlight>{{username}}</highlight>. Bir maç daha.",
      oneMoreGame: "Tek ihtiyacın bir maç daha, <highlight>{{username}}</highlight>. Sadece bir maç daha.",
      squadReady: "Takımın hazır, <highlight>{{username}}</highlight>. Değil mi?",
      welcomeBack: "Tekrar hoş geldin, <highlight>{{username}}</highlight>.",
      lockIn: "<highlight>{{username}}</highlight>, odaklan lan artık.",
      notOneGame: "<highlight>{{username}}</highlight>, ikimiz de biliyoruz ki tek maçta kalkmayacaksın."
    },
    fallback: "Merhaba, <highlight>{{username}}</highlight>! Umarım harika bir gün geçiriyorsundur!"
  },
  h = {
    victories: "Toplam galibiyet",
    eliminations: "Toplam haklama",
    killDeathRatio: "{{ratio}} K/Ö",
    matches: "Oynanan maç"
  },
  n = {
    forecast: "Hava Tahmini",
    location: "Apollo Arazisi",
    now: "Şimdi",
    forecastRegion: "24 saatlik hava tahmini. Sonraki saatleri görmek için kaydır.",
    conditions: {
      heatwave: "Sıcak Hava Dalgası",
      sunny: "Güneşli",
      warm: "Ilık",
      cool: "Serin",
      chilly: "Soğuk",
      lightSnow: "Hafif Kar",
      heavySnow: "Yoğun Kar",
      blizzard: "Tipi"
    },
    summary: {
      loading: "Hava tahmini yükleniyor...",
      changeToday: "Saat {{time}} civarında {{condition}} bekleniyor.",
      changeOnDay: "{{day}} günü saat {{time}} civarında {{condition}} bekleniyor.",
      steady: "Önümüzdeki birkaç saat boyunca {{condition}}.",
      noChanges: "Yakın zamanda değişiklik beklenmiyor."
    }
  },
  g = {
    ariaLabel: "Sovereign'ı desteklemek için bağış yap",
    header: "Sovereign'a destek ol",
    subheader: "Bağış Yap"
  },
  t = {
    categories: {
      update: "Güncelleme",
      event: "Etkinlik",
      patch: "Yama notları"
    },
    moreUpdates: "Diğer güncellemeler",
    readMore: "Devamını oku"
  },
  r = {
    sections: a,
    friendsOnline: i,
    greeting: e,
    stats: h,
    weather: n,
    donate: g,
    news: t
  };
export {
  r as
  default, g as donate, i as friendsOnline, e as greeting, t as news, a as sections, h as stats, n as weather
};
