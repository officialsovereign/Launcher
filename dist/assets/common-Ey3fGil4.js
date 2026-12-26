const a = {
    version: "v{{version}}",
    staging: "Staging",
    vbucksIcon: "V-Papel simgesi",
    userMenu: {
      settings: "Ayarlar",
      logOut: "Çıkış yap"
    },
    minimize: "Simge durumuna küçült",
    close: "Kapat",
    bell: {
      label: "Bildirimler",
      clearAll: "Tümünü temizle",
      empty: "Henüz bildirim yok",
      now: "şimdi"
    }
  },
  e = {
    roulette: "Rulet",
    drops: "Kutular",
    battles: "Kapışmalar",
    account: "Hesap",
    redeem: "Kod Kullan",
    referrals: "Davetler",
    appearance: "Görünüm",
    language: "Dil",
    home: "Ana Sayfa",
    library: "Kitaplık",
    shop: "Dükkân",
    casino: "Kumarhane",
    return: "Geri Dön",
    settings: "Ayarlar",
    support: "Destek"
  },
  i = {
    title: "Çıkış yapılsın mı?",
    body: "Bu cihazda Sovereign'ı kullanmak için tekrar giriş yapman gerekecek.",
    cancel: "İptal",
    confirm: "Çıkış yap"
  },
  l = {
    maintenance: "Bakım",
    launcherUnavailable: "Başlatıcı kullanılamıyor",
    updateRequired: {
      title: "Güncelleme gerekli",
      body: "Lütfen başlatıcıyı {{version}} veya daha yeni bir sürüme güncelle."
    },
    dismiss: "Kapat"
  },
  n = {
    defaultTitle: {
      success: "Tamamlandı",
      gift: "Hediye alındı",
      warning: "Dikkat",
      error: "Bir şeyler ters gitti"
    },
    region: "Bildirimler",
    dismiss: "Bildirimi kapat",
    invite: {
      title: "Savaş daveti",
      message: "{{name}} seni {{format}} savaşına davet etti",
      join: "Katıl:",
      view: "Görüntüle",
      notEnough: "Yeterli V-Papel yok"
    },
    partyInvite: {
      title: "{{name}} oynamak istiyor",
      message: "Parti daveti",
      launch: "Başlat",
      mode: {
        solo: "Solo",
        duos: "İkili",
        trios: "Üçlü",
        squads: "Takım",
        party: "Parti"
      }
    },
    noSpace: {
      title: "{{drive}} üzerinde yeterli alan yok",
      message: "{{amount}} GB yer açmak için bazı dosyalarını sil. Güncelleme kendiliğinden devam eder."
    },
    support: {
      reply: "#{{number}} numaralı talebe yeni yanıt",
      closed: "#{{number}} numaralı talep kapandı",
      closedMessage: "Hâlâ yardıma ihtiyacın varsa oraya yaz.",
      open: "Talebi aç"
    }
  },
  t = {
    close: "Kapat"
  },
  r = {
    purchase: "Satın Al",
    confirm: "Onaylıyor musun?",
    owned: "Sahipsin"
  },
  s = {
    installFailed: "The launcher update could not be installed. Restart the launcher to try again."
  },
  o = {
    joining: "Maça izleyici olarak katılıyorsun.",
    expired: "Bu izleyici bağlantısının süresi doldu. Yönetim panelinden yeniden başlat.",
    refused: "Bu maç izlenemedi."
  },
  m = {
    frame: a,
    nav: e,
    logoutConfirm: i,
    statusBanner: l,
    notification: n,
    modal: t,
    heldButton: r,
    updater: s,
    spectate: o
  };
export {
  m as
  default, a as frame, r as heldButton, i as logoutConfirm, t as modal, e as nav, n as notification, o as spectate, l as statusBanner, s as updater
};
