const e = {
    username: {
      title: "Kullanıcı adı",
      description: "Diğer oyuncuların gördüğü görünen adını değiştir",
      change: "Kullanıcı adını değiştir",
      changing: "Kullanıcı adı değiştiriliyor...",
      wait: {
        days_one: "{{count}} gün bekle",
        days_other: "{{count}} gün bekle",
        hours_one: "{{count}} saat bekle",
        hours_other: "{{count}} saat bekle",
        minutes_one: "{{count}} dakika bekle",
        minutes_other: "{{count}} dakika bekle",
        seconds_one: "{{count}} saniye bekle",
        seconds_other: "{{count}} saniye bekle"
      },
      modal: {
        heading: "Selam <highlight>{{username}},</highlight> bir<br/>değişikliğe hazır mısın?",
        placeholder: "Yeni kullanıcı adı",
        ruleLength: "Kullanıcı adın 3 ile 17 karakter arasında olmalı",
        rulePersonalInfo: "Adresin veya telefon numaran gibi kişisel bilgileri asla ekleme",
        nextChangeOn: "Kullanıcı adını {{date, datetime}} tarihinde yeniden değiştirebilirsin.",
        agreeUntil: "Kullanıcı adımı {{date, datetime}} tarihine kadar yeniden değiştiremeyeceğimi anlıyorum."
      },
      errors: {
        notAllowed: "Bu kullanıcı adına izin verilmiyor. 3-17 karakterlik harf, rakam, boşluk, - veya _ kullan.",
        changeFailed: "Kullanıcı adın değiştirilemedi. Başkası tarafından alınmış olabilir."
      }
    },
    password: {
      title: "Şifre",
      description: "Giriş yaparken kullandığın şifreyi değiştir",
      lastReset: "Şifre en son {{date, datetime}} tarihinde sıfırlandı",
      neverChanged: "Şifreni henüz değiştirmedin.",
      currentPlaceholder: "Mevcut şifre",
      newPlaceholder: "Yeni şifre",
      confirmPlaceholder: "Yeni şifreyi onayla",
      hint: "Yeni şifren en az 8 karakter olmalı",
      change: "Şifreyi değiştir",
      changing: "Şifre değiştiriliyor...",
      errors: {
        mismatch: "Şifreler eşleşmiyor",
        sameAsCurrent: "Mevcut şifreyle aynı olamaz",
        changeFailed: "Şifren güncellenemedi. Lütfen tekrar dene."
      }
    },
    linked: {
      title: "Bağlı hesap",
      description: "Hesabına bağlı e-posta adresini ve hesap kimliğini görüntüle",
      show: "Göster",
      hide: "Gizle",
      readOnly: "salt okunur",
      email: {
        label: "Discord ve Sovereign e-postası",
        show: "Discord ve Sovereign e-postasını göster",
        hide: "Discord ve Sovereign e-postasını gizle"
      },
      accountId: {
        label: "Sovereign hesap kimliği",
        show: "Sovereign hesap kimliğini göster",
        hide: "Sovereign hesap kimliğini gizle"
      }
    },
    roles: {
      member: "Üye"
    },
    logout: {
      title: "Çıkış yap",
      description: "Bu cihazda Sovereign oturumunu kapat",
      button: "Çıkış yap"
    },
    toast: {
      usernameUpdated: {
        title: "Kullanıcı adı güncellendi",
        message: "Artık {{username}} adını kullanıyorsun."
      },
      passwordChanged: {
        title: "Şifre değiştirildi",
        message: "Bir sonraki girişinde yeni şifreni kullan."
      }
    }
  },
  a = {
    fontStyle: {
      title: "Yazı stili",
      description: "Başlatıcıdaki metinlerin büyük/küçük harf kullanımını seç",
      uppercase: "Büyük harf",
      normal: "Normal metin",
      lowercase: "Küçük harf"
    },
    holidayLights: {
      title: "Yılbaşı ışıkları",
      description: "Başlatıcıda yılbaşı ışıklarını göster"
    },
    scrollbars: {
      title: "Kaydırma çubukları",
      description: "Fare tekerleği olmadan da kaydırabilmen için kaydırma çubuklarını göster"
    },
    holdToPurchase: {
      title: "Satın almak için basılı tut",
      description: "Eşya satın almak için düğmeyi basılı tut. Kapalıyken Satın Al'a, ardından Onayla'ya tıkla"
    },
    temperature: {
      title: "Sıcaklık birimi",
      description: "Hava durumu bileşeninde sıcaklıkların nasıl gösterileceğini seç",
      celsius: "Celsius",
      fahrenheit: "Fahrenheit"
    },
    theme: {
      title: "Tema",
      description: "Başlatıcının renk temasını seç",
      label: "{{name}} teması",
      names: {
        classic: "Klasik",
        hotChocolate: "Sıcak Çikolata",
        winterMorning: "Kış Sabahı",
        evergreen: "Yaprak Dökmeyen",
        summerNight: "Yaz Gecesi",
        pumpkinSpice: "Balkabağı Baharatı"
      }
    },
    silverLocked: "Bunun kilidini açmak için Silver üyesi ol"
  },
  i = {
    imageAlt: "Fortnite Simgesi"
  },
  n = {
    title: "Kod kullan",
    description: "Hesabında kullanmak için bir kod gir",
    redeem: "Kullan",
    redeeming: "Kullanılıyor...",
    giftButton: "Bu eşyayı bir arkadaşına hediye et",
    errors: {
      invalidCode: "Kullanılabilir geçerli bir kod gir"
    },
    unclaimed: {
      title: "Alınmamış hediyeler",
      description: "Kullanmak veya hediye olarak göndermek için bir eşya seç",
      loading: "Hediyeler yükleniyor",
      empty: "Alınmamış eşyan yok",
      giftedOn: "Hediye tarihi: {{date}}"
    },
    claimed: {
      title: "Son alınanlar",
      description: "Yakın zamanda kullandığın eşyaları görüntüle",
      loading: "Hediyeler yükleniyor",
      empty: "Yakın zamanda aldığın eşya yok",
      claimedOn: "Alınma tarihi: {{date}}"
    }
  },
  r = {
    back: "Kod Kullan",
    title: "Eşya hediye et",
    friend: {
      title: "Bir arkadaş seç",
      description: "Bu hediyeyi göndermek istediğin arkadaşını seç",
      searchPlaceholder: "Arkadaş ara",
      friendsSince: "Arkadaşlık başlangıcı: {{date, datetime}}",
      empty: "Arkadaş bulunamadı"
    },
    letter: {
      title: "Bir mesaj yaz",
      description_one: "En fazla {{count}} karakterlik kişisel bir mesaj ekle",
      description_other: "En fazla {{count}} karakterlik kişisel bir mesaj ekle",
      giftingTo: "Alıcı: {{username}}",
      selectFriend: "Alıcı: Bir arkadaş seç",
      messagePlaceholder: "Mesajını buraya yaz",
      giftedOn: "Hediye tarihi: {{date, datetime}}",
      signaturePlaceholder: "İmzan"
    },
    deliver: "Hediyeyi gönder",
    delivering: "Gönderiliyor...",
    errors: {
      invalidCode: "Kullanılabilir geçerli bir kod gir",
      notConfirmed: "Hediye onaylanamadı. Tekrar denemeden önce kod kullanma geçmişini kontrol et."
    },
    toast: {
      sent: {
        title: "Hediye gönderildi",
        message: "{{item}}, {{username}} adlı oyuncuya gönderiliyor."
      }
    }
  },
  l = {
    subtitle: {
      offer: "3 günlük ücretsiz deneme",
      active: "Deneme etkin",
      coupon: "Özel teklif"
    },
    claim: "Ücretsiz Denemeyi Al",
    claiming: "Alınıyor…",
    expiring: "Sona eriyor…",
    used: "Deneme kullanıldı",
    endedTitle: "Gold Denemesi Sona Erdi",
    infoLabel: "Bu teklif hakkında daha fazla bilgi",
    info: {
      coupon: "Ücretsiz denemeyi kullandığın için teşekkürler! Minnettarlığımızın bir göstergesi olarak Sovereign Gold'da %20 indirim sağlayan özel bir kod hediyemiz.",
      trial: "Denemeye V-Papel ve kullanıcı adı değişikliği dahil değildir"
    },
    countdown: {
      days: "{{days}} g {{hours}} sa kaldı",
      hours: "{{hours}} sa {{minutes}} dk kaldı",
      minutes: "{{minutes}} dk kaldı",
      seconds: "{{seconds}} sn kaldı"
    },
    coupon: {
      copy: "Kupon kodunu kopyala",
      copied: "Kupon kodu kopyalandı",
      clickToCopy: "Kopyalamak için tıkla",
      expires: "Bitiş: {{countdown}}"
    }
  },
  t = {
    code: {
      title: "Davet kodun",
      description: "Arkadaşın kodu girip {{minutes}} dakika oynasın. İkiniz de {{vbucks}} V-Papel kazanın.",
      copy: "Daveti kopyala",
      copied: "Kopyalandı",
      invite: "Benimle Sovereign oyna! Hesabını oluştururken {{code}} kodumu gir ve {{minutes}} dakika oyna. İkimiz de {{vbucks}} V-Papel kazanalım."
    },
    none: "Henüz davet ettiğin arkadaş yok",
    friends_one: "{{count}} arkadaş davet edildi",
    friends_other: "{{count}} arkadaş davet edildi",
    next_one: "{{reward}} için {{count}} arkadaş daha.",
    next_other: "{{reward}} için {{count}} arkadaş daha.",
    allDone: "Tüm ödüllerin kilidini açtın.",
    reward: {
      gold7d: "7 günlük Gold",
      silver: "Ömür boyu Silver",
      gold: "Ömür boyu Gold"
    },
    length: {
      gold7d: "7 gün",
      silver: "Ömür boyu",
      gold: "Ömür boyu"
    },
    unlocked: "Açıldı",
    progress: "{{done}} / {{goal}} arkadaş",
    minutes: "{{minutes}} / {{goal}} dk",
    completed: "Tamamlandı",
    notCounted: "Sayılmadı",
    referredBy: {
      title: "Seni {{name}} davet etti",
      description: "{{goal}} dakikanın {{minutes}} dakikası oynandı. Sonra ikiniz de {{vbucks}} V-Papel kazanırsınız."
    },
    loadFailed: "Davetlerin yüklenemedi."
  },
  d = {
    title: "Dil",
    description: "Başlatıcının dilini seç"
  },
  o = {
    title: "Destek",
    description: "Bir talep aç ve ekiple burada yazış. Yanıt gelince bildirim alırsın.",
    newTicket: "Yeni talep",
    back: "Geri",
    kind: {
      title: "Ne tür bir sorun?",
      gameplay: "Oynanış",
      graphics: "Grafik",
      crash: "Çökme veya donma",
      lag: "Lag veya bağlantı",
      launcher: "Başlatıcı",
      account: "Hesap",
      player: "Oyuncu bildir",
      other: "Diğer"
    },
    player: {
      title: "Hangi oyuncu?",
      placeholder: "Oyuncu adı"
    },
    what: {
      title: "Ne oldu?",
      description: "Ne yapıyordun, ne gördün ve her maçta oluyor mu.",
      placeholder: "örn. Tepelerde zemin gerilmiş ve bulanık görünüyor, çoğunlukla Hollows yakınında. Bugün başladı, her maçta oluyor."
    },
    shot: {
      title: "Resim veya video",
      optional: "(isteğe bağlı)",
      description: "En yeni Fortnite ekran görüntün eklendi. Doğru olan bu değilse kaldır.",
      add: "Ekle",
      remove: "Kaldır"
    },
    video: {
      hint: "MP4, MOV, WebM veya MKV, en fazla 90 MB"
    },
    ask: {
      title: "Ekibin senden istedikleri",
      logs: "Kayıtlar",
      logsHint: "Senin için toplanır, sadece Gönder'e bas",
      screenshot: "Resim",
      screenshotHint: "Sorunun ekran görüntüsü veya fotoğrafı",
      video: "Video",
      choose: "Seç",
      sent: "Gönderildi"
    },
    files: {
      title: "Neler gönderilir",
      description: "Giriş kodları ve Windows kullanıcı adın, bir şey PC'nden çıkmadan önce kayıtlardan silinir.",
      notFound: "Bu PC'de bulunamadı",
      view: "Göster",
      specs: {
        name: "PC bilgileri",
        description: "Ekran kartı, sürücü, CPU, RAM, Windows"
      },
      game_logs: {
        name: "Oyun kayıtları",
        description: "Son 3 maçın"
      },
      launcher_log: {
        name: "Başlatıcı kaydı",
        description: "Giriş, indirmeler, oyun başlatma"
      },
      errors: {
        name: "Hatalar",
        description: "Son oyunundan, son çökmeden ve launcher'dan"
      },
      settings: {
        name: "Oyun ayarları",
        description: "Kalite, çözünürlük, kare sınırı"
      },
      versions: {
        name: "Oyun sürümü",
        description: "Hangi Sovereign dosyalarına sahipsin"
      }
    },
    footer: "Talepleri yalnızca Sovereign ekibi görür.",
    create: "Talep aç",
    send: "Gönder",
    sending: "Gönderiliyor...",
    status: {
      open: "Ekip bekleniyor",
      answered: "Yanıtlandı",
      closed: "Kapalı"
    },
    ticket: {
      team: "Sovereign Destek",
      you: "Sen",
      about: "{{name}} hakkında",
      uploading: "Gönderiliyor... launcher'ı kapatma.",
      uploadFailed: "Dosyalar ulaşmadı.",
      retry: "Tekrar dene",
      close: "Talebi kapat",
      closedByTeam: "Ekip bu talebi kapattı",
      closedByYou: "Bu talebi kapattın",
      reopened: "Talep yeniden açıldı",
      placeholder: "Yanıt yaz",
      closedHint: "Bu talep kapalı. Yeniden açmak için buraya yaz.",
      ended: "Bu talep kapalı. Hâlâ yardıma ihtiyacın varsa yeni bir talep aç.",
      addLogs: "Kayıt ekle",
      addMedia: "Resim veya video ekle"
    },
    errors: {
      invalid_token: "Lütfen tekrar giriş yap.",
      rate_limited: "Kısa sürede çok fazla gönderdin. Daha sonra tekrar dene.",
      support_unavailable: "Destek şu anda kapalı. Daha sonra tekrar dene.",
      too_many_open: "Zaten 3 açık talebin var. Birini kapat veya orada yaz.",
      ticket_closed: "Bu talep kapalı. Yeni bir tane aç.",
      ticket_full: "Bu talep dolu. Yeni bir tane aç.",
      ticket_not_found: "Bu talep artık yok.",
      files_limited: "Çok fazla dosya gönderdin. Mesaj ulaştı ama dosyalar ulaşmadı. Bir saat sonra tekrar dene.",
      network: "Bağlantı yok. İnternetini kontrol edip tekrar dene.",
      generic: "Bir şeyler ters gitti. Tekrar dene.",
      bad_image: "Bu resim açılamadı. PNG veya JPG seç.",
      bad_video: "Bu video kullanılamıyor. 90 MB'a kadar MP4, MOV, WebM veya MKV seç.",
      videos_limited: "Bugünlük bu kadar video yeter. Yarın tekrar dene ya da resim gönder."
    }
  },
  s = {
    account: e,
    appearance: a,
    item: i,
    redeem: n,
    gift: r,
    freeTrial: l,
    referrals: t,
    language: d,
    support: o
  };
export {
  e as account, a as appearance, s as
  default, l as freeTrial, r as gift, i as item, d as language, n as redeem, t as referrals, o as support
};
