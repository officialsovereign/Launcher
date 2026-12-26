const a = {
    title: "Sovereign <highlight>Koşulları</highlight>",
    lastUpdated: "Son güncelleme: {{date, datetime(year: numeric; month: long; day: numeric)}}",
    lead: "Devam etmeden önce lütfen bu Koşulları oku. Sovereign'ı kullanarak aşağıdaki kuralları, sorumluluk reddi beyanlarını, gizlilik bildirimini ve kötüye kullanım önleme kontrollerini kabul etmiş olursun.",
    sections: {
      whatIs: {
        title: "1. Sovereign nedir",
        p1: "Sovereign; hesaplar, eşleştirme, oynanış destek hizmetleri, sanal ödüller, dükkân ve kod kullanma özellikleri, kutular, Discord bağlantılı kayıt, raporlar, moderasyon araçları ve ilgili topluluk özellikleri sunan bağımsız bir topluluk başlatıcısı ve çevrimiçi hizmettir.",
        p2: "Sovereign eğlence ve topluluk kullanımı için sunulur. Özellikler herhangi bir zamanda değişebilir, bozulabilir, sıfırlanabilir, kaldırılabilir veya kullanılamaz hâle gelebilir."
      },
      epicDisclaimer: {
        title: "2. Epic Games ve Fortnite sorumluluk reddi",
        p1: "Sovereign, Epic Games, Inc. veya herhangi bir Epic iştiraki tarafından oluşturulmamış, desteklenmemiş, onaylanmamış, tavsiye edilmemiş, sürdürülmemiş, yayımlanmamış veya işletilmemiştir. Sovereign, Fortnite değildir ve resmî bir Fortnite hizmeti değildir.",
        p2: "Epic Games, Fortnite, Unreal Engine, V-Papel ve ilgili adlar, markalar, görseller, oynanış öğeleri ve materyaller Epic Games'e veya lisans verenlerine aittir. Bunlara yapılan atıflar yalnızca uyumluluk, tanımlama, topluluk/hayran bağlamı veya açıklama amaçlıdır.",
        p3: "Resmî Epic Games hesabın, Fortnite kurulumun veya Epic yazılımı için geçerli olan koşullara uymak senin sorumluluğundadır."
      },
      communityFunded: {
        title: "3. Topluluk tarafından finanse edilen işletim",
        p1: "Sovereign'ın topluluk tarafından finanse edilen ve özel kâr amacı gütmeyen bir temelde işlemesi amaçlanmaktadır. Katkılar, paketler, sponsorluklar, bağışlar veya benzer fonlar barındırma, bant genişliği, güvenlik, geliştirme, moderasyon, araçlar, ödüller ve bakım için kullanılmak üzere ayrılır.",
        p2: "Sovereign ayrıca resmî yasal kayıt bilgileri yayımlamadıkça bu, Sovereign'ın kayıtlı bir yardım kuruluşu, vergiden muaf bir kuruluş veya yasal olarak kurulmuş kâr amacı gütmeyen bir tüzel kişi olduğu anlamına gelmez. Katkılar vergiden düşülemeyebilir."
      },
      accounts: {
        title: "4. Hesaplar ve Discord ile giriş",
        p1: "Hizmeti kullanmak için bir Sovereign hesabına ve bağlı bir Discord hesabına ihtiyacın olabilir. Kayıt sırasında Discord kullanıcı kimliğin, kullanıcı adın, avatarın, e-posta adresin, sunucu üyeliğin, çok faktörlü kimlik doğrulama durumun ve uygunluk kontrolleri gibi Discord bilgileri kullanılabilir.",
        p2: "Hesabından, şifrenden, cihazından, bağlı Discord hesabından ve hesabın üzerinden gerçekleşen her şeyden sen sorumlusun. Hesapları paylaşma, satma, devretme veya kısıtlamalardan kaçmak için kullanma."
      },
      rules: {
        title: "5. Hizmet kuralları",
        p1: "Hile yapmamayı, hack kullanmamayı, izinsiz araçlar kullanmamayı, başlatıcıyla oynamamayı, cihaz kontrollerini taklit etmemeyi, güvenlik sistemlerini atlatmamayı, yasaklardan kaçmamayı, hatalardan faydalanmamayı, sunuculara saldırmamayı, uç noktalara aşırı yük bindirmemeyi, kullanıcıları taciz etmemeyi, dolandırıcılık yapmamayı, yetkilileri taklit etmemeyi, asılsız rapor göndermemeyi ve Sovereign sistemlerini kötüye kullanmamayı kabul edersin.",
        p2: "İhlaller uyarılara, ayrıcalıkların geri alınmasına, eşleştirmenin kısıtlanmasına, oturumların sonlandırılmasına, uzaklaştırmalara, yasaklara veya diğer moderasyon işlemlerine yol açabilir."
      },
      deviceIntegrity: {
        title: "6. HWID, cihaz bütünlüğü ve kötüye kullanım önleme kontrolleri",
        p1: "Sovereign, hizmeti hileye, yasak kaçırmaya, taklide, kurcalamaya, çoklu hesap kötüye kullanımına, dolandırıcılığa ve saldırılara karşı korumak için HWID ve cihaz bütünlüğü kontrolleri kullanır.",
        p2: "Giriş yaptığında veya oyunu başlattığında başlatıcı ve sunucu altyapısı cihaz ve bütünlük verilerini toplayabilir, oluşturabilir, karşılaştırabilir, iletebilir ve saklayabilir. Bunlar cihaz parmak izlerini, donanımla ilgili kimlikleri, ürün yazılımı ve işletim sistemi sinyallerini, sürücü/ağ/çevre birimi/güvenlik durumu sinyallerini, kurcalama ve sanallaştırma göstergelerini, doğrulama anlık görüntülerini, karmaları, özetleri, hesap/oturum bağlamını ve başlatıcı sürüm bilgilerini içerebilir.",
        p3: "Güvenlik nedeniyle Sovereign; tam toplama listesini, eşleştirme mantığını, alan ağırlıklarını, tarifleri, eşik değerlerini veya dahili yasak tetikleyicilerini yayımlamaz. Bu ayrıntıları yayımlamak, insanların korumaları atlatmasına yardımcı olur.",
        p4: "Sovereign'ın özel belgelerini, tarayıcı geçmişini, ilgisiz şifrelerini, tuş vuruşlarını, ilgisiz ekran görüntülerini veya ilgisiz ses kayıtlarını toplaması amaçlanmamaktadır."
      },
      data: {
        title: "7. Kullandığımız veriler",
        p1: "Sovereign'ı nasıl kullandığına bağlı olarak hesap verilerini, Discord kayıt verilerini, oynanış/hizmet verilerini, raporları, sanal ödülleri, dükkân etkinliğini, katkı bağlamını, destek/moderasyon kayıtlarını, bağlantı günlüklerini, tanılamaları, teknik verileri ve cihaz bütünlüğü kayıtlarını işleyebiliriz.",
        p2: "Bu verileri hizmeti sunmak, kullanıcıların kimliğini doğrulamak, eşleştirmeyi yürütmek, ödülleri ve ayrıcalıkları işlemek, kötüye kullanımı önlemek, raporları incelemek, topluluğu yönetmek, başlatıcıyı ve sunucu altyapısını korumak, bu Koşulları uygulamak ve kullanıcılarla iletişim kurmak için kullanırız."
      },
      reports: {
        title: "8. Raporlar ve moderasyon",
        p1: "Raporlar; rapor edeni, rapor edilen oyuncuyu, nedeni, ayrıntıları, zaman damgasını, rapor kimliğini ve ilgili hesap kimliklerini içerebilir. Raporlar incelenmek üzere yetkili sistemlerine veya Discord kanallarına aktarılabilir.",
        p2: "Bir rapor anonim olarak işaretlenirse bu, diğer oyuncuların görebileceklerini sınırlayabilir ancak Sovereign yetkililerine, yöneticilerine, güvenlik sistemlerine veya günlüklere karşı anonimliği garanti etmez."
      },
      virtualItems: {
        title: "9. Sanal eşyalar, bakiyeler, ödüller ve ayrıcalıklar",
        p1: "Sovereign sanal bakiyeleri, eşyaları, kozmetikleri, kutuları, ödülleri, kuponları, erişim seviyeleri ve ayrıcalıkları, aksi açıkça belirtilmedikçe yalnızca Sovereign içinde var olur.",
        p2: "Bunlar resmî Epic V-Papel değildir, resmî Fortnite satın alımları değildir, yasal para birimi değildir, nakit değerleri yoktur ve paraya veya resmî Epic ürünlerine dönüştürülemez.",
        p3: "Sanal eşyaları, bakiyeleri, ayrıcalıkları, ödülleri, kuponları veya erişim seviyelerini teknik, moderasyon, yasal, güvenlik veya operasyonel nedenlerle değiştirebilir, yeniden dengeleyebilir, geri alabilir, süresini sonlandırabilir, sıfırlayabilir veya kaldırabiliriz."
      },
      payments: {
        title: "10. Katkılar ve ödemeler",
        p1: "Sovereign; destek paketleri, katkılar, kuponlar veya erişim ayrıcalıkları için SellAuth gibi üçüncü taraf hizmetleri veya diğer ödeme işlemcilerini kullanabilir. Bu üçüncü tarafların kendi koşulları, gizlilik politikaları, ücretleri, iade kuralları, dolandırıcılık kontrolleri ve destek prosedürleri olabilir.",
        p2: "Yasa veya ödeme işlemcisinin politikası gerektirmedikçe katkılar ve destek paketi ödemeleri kesindir. Ters ibrazlar, dolandırıcılık, kötüye kullanım, hile, yasak kaçırma, Koşul ihlalleri veya güvenlik riski durumunda erişim ayrıcalıkları reddedilebilir veya geri alınabilir."
      },
      retention: {
        title: "11. Saklama ve güvenlik",
        p1: "Verileri Sovereign'ı işletmek, hesap ve ödül sağlamak, desteği yürütmek, kayıt tutmak, yasalara uymak ve hizmeti korumak için makul ölçüde gerektiği sürece saklarız.",
        p2: "Güvenlik, yasak, dolandırıcılık, cihaz bütünlüğü, rapor ve kötüye kullanım önleme kayıtları, tekrarlanan kötüye kullanımı önlemek veya topluluğu korumak için gerektiğinde normal hesap verilerinden daha uzun süre saklanabilir."
      },
      liability: {
        title: "12. Erişilebilirlik ve sorumluluk",
        p1: 'Sovereign "olduğu gibi" ve "mevcut olduğu sürece" sunulur. Hizmetin herhangi bir bölümünü herhangi bir zamanda güncelleyebilir, yamalayabilir, kesintiye uğratabilir, sınırlayabilir, taşıyabilir, sıfırlayabilir, sonlandırabilir veya kapatabiliriz.',
        p2: "Yasaların izin verdiği en geniş ölçüde Sovereign ve işletmecileri, yetkilileri, katkıda bulunanları ve hizmet sağlayıcıları; Sovereign kullanımınla ilgili dolaylı zararlardan, veri kaybından, erişim kaybından, sanal eşya kaybından, hizmet kesintilerinden, hesap kısıtlamalarından, cihaz sorunlarından veya üçüncü taraf eylemlerinden sorumlu değildir."
      },
      changes: {
        title: "13. Değişiklikler ve iletişim",
        p1: "Bu Koşulları zaman zaman güncelleyebiliriz. Koşullar güncellendikten sonra Sovereign'ı kullanmaya devam etmen, güncellenmiş Koşulları kabul ettiğin anlamına gelir.",
        p2: "Destek, hesap soruları, moderasyon soruları veya veri talepleri için Sovereign ekibinin yayımladığı resmî Sovereign Discord/destek kanalını kullan."
      }
    },
    hint: {
      preview: "Koşulları incelemek için kaydır.",
      atEnd: "Sona ulaştın. Kabul edip devam edebilirsin.",
      scroll: "Kabul düğmesinin kilidini açmak için sona kadar kaydır."
    },
    close: "Kapat",
    logOut: "Çıkış Yap",
    accept: "Kabul et ve devam et"
  },
  e = {
    failedGeneric: "Doğrulama başarısız oldu. Lütfen Sovereign'ı yeniden başlatıp tekrar dene.",
    insufficientData: "Sovereign bu bilgisayardan yeterli sayıda kararlı donanım kimliği toplayamadı. Windows'u yeniden başlat, başlatıcıyı normal şekilde çalıştır ve tekrar dene.",
    insufficientDataFound: "Sovereign bu bilgisayardan yeterli sayıda kararlı donanım kimliği toplayamadı ({{found}}/2 bulundu). Windows'u yeniden başlat, başlatıcıyı normal şekilde çalıştır ve tekrar dene.",
    vmDetected: "Sovereign sanal makinelerde desteklenmez.",
    unreachable: "Doğrulama sunucusuna ulaşılamadı. Bağlantını, VPN/güvenlik duvarı ayarlarını kontrol edip tekrar dene.",
    rejected: "Doğrulama sunucusu bu oturumu reddetti. Sovereign'ı yeniden başlatıp tekrar dene.",
    rejectedReason: "Doğrulama sunucusu bu oturumu reddetti ({{reason}}). Sovereign'ı yeniden başlatıp tekrar dene.",
    unexpectedStatus: "Doğrulama sunucusu desteklenmeyen bir yanıt döndürdü. Lütfen Sovereign'ı güncelleyip tekrar dene.",
    preparationFailed: "Başlatıcı hazırlığı başarısız oldu. Lütfen tekrar dene.",
    failedDetail: "Doğrulama başarısız oldu: {{detail}}",
    errorDetail: "Hata: {{detail}}",
    failedTitle: "Doğrulama <highlight>Başarısız</highlight>",
    retry: "Tekrar Dene",
    logOut: "Çıkış Yap"
  },
  i = {
    title: "Başlatıcı <highlight>hazırlanıyor...</highlight>",
    descriptionProgress: "Sovereign her şeyi hazırlıyor. Bu birkaç saniye sürebilir.",
    description: "Sovereign oturumunu hazırlarken lütfen bekle.",
    phase: {
      preparingLauncher: "Başlatıcı hazırlanıyor",
      checkingReadiness: "Başlatmaya hazır olup olmadığı kontrol ediliyor",
      finalizingSession: "Oturum tamamlanıyor",
      startingLauncher: "Başlatıcı açılıyor"
    }
  },
  l = {
    title: "Güvenlik <highlight>Gereksinimleri.</highlight>",
    description: "Sovereign'ı başlatmadan önce bu ürün yazılımı güvenlik ayarlarını etkinleştir.",
    pill: {
      ready: "Hazır",
      notSupported: "Desteklenmiyor",
      required: "Gerekli"
    },
    tpm: {
      label: "TPM 2.0",
      detected: "Sürüm {{version}}.0 algılandı",
      unsupported: "Donanımında uyumlu bir TPM yongası yok; bu gereksinim aranmıyor.",
      missing: "Algılanmadı veya BIOS/UEFI'de devre dışı"
    },
    secureBoot: {
      label: "Güvenli Önyükleme",
      enabled: "Etkin",
      unsupported: "Sistemin Güvenli Önyüklemeyi desteklemiyor; bu gereksinim aranmıyor.",
      disabled: "Devre dışı. BIOS/UEFI ürün yazılımı ayarlarından Güvenli Önyüklemeyi etkinleştir."
    },
    guideLink: "Kurulum rehberlerini aç",
    retry: "Tekrar Dene",
    logOut: "Çıkış Yap"
  },
  r = {
    multiAccountTitle: "Birden Fazla <highlight>Hesap Algılandı</highlight>",
    title: "<highlight>Yasaklandın.</highlight>",
    multiAccountDescription: "Lütfen asıl hesabınla giriş yap. Farklı hesapları paylaşma veya kullanma. Yardım için yetkililerle iletişime geç.",
    defaultReason: "Cihazın Sovereign'dan yasaklandı.",
    logOut: "Çıkış Yap"
  },
  n = {
    title: "<highlight>Çevrimdışısın.</highlight>",
    description: "Sovereign internet bağlantısı kuramadı. Lütfen bağlantını kontrol edip tekrar dene."
  },
  t = {
    title: "Sovereign şu anda <br/> <highlight>test aşamasında</highlight>",
    becomeTester: "Test eden olmak istiyorsan <br/> daha fazla bilgi için buraya tıkla",
    loggedInAs: "{{username}} olarak giriş yapıldı",
    logOut: "Çıkış Yap"
  },
  m = {
    title: "Başlatıcı <br/> <highlight>Güncelleniyor</highlight>",
    description: "Lütfen başlatıcıyı kapatma, <br/> bu biraz sürebilir, sabırlı ol."
  },
  k = {
    title: "Seni bir arkadaşın mı <br/> <highlight>davet etti?</highlight>",
    description: "Kodunu gir. 90 dakika oynadığında <br/> ikiniz de 2.500 V-Papel alırsınız.",
    placeholder: "Davet kodu",
    skip: "Atla",
    submit: "Devam et",
    linked: {
      title: "Sen ve <highlight>{{name}}</highlight> <br/> bağlandınız",
      description: "90 dakika oyna, ikiniz de 2.500 V-Papel alın. <br/> İlerlemeni Ayarlar’dan takip et.",
      submit: "Başlayalım"
    }
  },
  d = {
    title: "Savaş Otobüsüne binmene <br/> az kaldı <highlight>{{username}}</highlight>",
    description: "Devam etmeden önce hesabının güvende olduğundan <br/> emin olalım. Güçlü bir şifre oluşturarak başla.",
    newPasswordPlaceholder: "Yeni Şifre",
    confirmPasswordPlaceholder: "Şifreyi Onayla",
    submit: "Şifreyi belirle",
    failed: "Şifre güncellenemedi."
  },
  u = {
    waitingTitle: "Geri dönüş <br/> <highlight>bilgisi</highlight> bekleniyor",
    waitingDescription: "Lütfen tarayıcında açılan sitedeki <br/> adımları tamamla.",
    cancel: "İptal"
  },
  o = {
    slogan: "<gradient>Takımını kur ve </gradient><gradient>Fortnite'taki kıvılcımı <br/> </gradient><highlight>yeniden ateşle</highlight>",
    description: "Sovereign'a başla ve geleceğin <br/> sakladığı anıların paketini aç",
    discordButton: "Discord ile giriş yap",
    separator: "veya şununla devam et",
    placeholder: {
      email: "E-posta",
      password: "Şifre",
      incorrectPassword: "Yanlış şifre",
      incorrectEmailOrPassword: "Yanlış e-posta veya şifre",
      cleared: "..."
    },
    signIn: "Giriş yap",
    signingIn: "Giriş yapılıyor...",
    signUp: "Hesabın yok mu? Kaydol",
    termsLink: "Hizmet Koşulları"
  },
  s = {
    unableToConnect: "Sunucuya bağlanılamıyor. Lütfen daha sonra tekrar dene.",
    generic: "Bir hata oluştu"
  },
  y = {
    terms: a,
    verification: e,
    preparing: i,
    requirements: l,
    banned: r,
    offline: n,
    testing: t,
    updating: m,
    referral: k,
    newPassword: d,
    discord: u,
    form: o,
    error: s
  };
export {
  r as banned, y as
  default, u as discord, s as error, o as form, d as newPassword, n as offline, i as preparing, k as referral, l as requirements, a as terms, t as testing, m as updating, e as verification
};
