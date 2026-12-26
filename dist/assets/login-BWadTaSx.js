const e = {
    title: "Sovereign <highlight>條款</highlight>",
    lastUpdated: "最後更新於 {{date, datetime(year: numeric; month: long; day: numeric)}}",
    lead: "繼續之前，請閱讀本條款。使用 Sovereign 即代表你同意以下規則、免責聲明、隱私聲明及防濫用檢查。",
    sections: {
      whatIs: {
        title: "1. Sovereign 是什麼",
        p1: "Sovereign 是一個獨立的社群啟動器與線上服務，提供帳號、配對、遊戲支援服務、虛擬獎勵、商店/兌換功能、開箱、Discord 連結註冊、檢舉、管理工具及相關社群功能。",
        p2: "Sovereign 僅供娛樂與社群使用。各項功能可能隨時變更、故障、重設、移除或無法使用。"
      },
      epicDisclaimer: {
        title: "2. Epic Games 與 Fortnite 免責聲明",
        p1: "Sovereign 並非由 Epic Games, Inc. 或其任何關係企業建立、贊助、核准、背書、維護、發行或營運。Sovereign 不是 Fortnite，也不是 Fortnite 官方服務。",
        p2: "Epic Games、Fortnite、Unreal Engine、V 幣及相關名稱、標誌、美術、遊戲元素與素材均歸 Epic Games 或其授權方所有。提及這些內容僅出於相容性、識別、社群/粉絲脈絡或描述用途。",
        p3: "你有責任遵守適用於你的 Epic Games 官方帳號、Fortnite 安裝或 Epic 軟體的任何條款。"
      },
      communityFunded: {
        title: "3. 社群資助營運",
        p1: "Sovereign 旨在以社群資助、非私人營利的方式營運。贊助、方案、贊助商資金、捐款或類似資金將用於伺服器代管、頻寬、安全、開發、管理、工具、獎勵與維護。",
        p2: "除非 Sovereign 另行公布正式的法律登記資訊，否則這並不代表 Sovereign 是登記在案的慈善機構、免稅組織或依法成立的非營利法人。贊助款項可能無法抵稅。"
      },
      accounts: {
        title: "4. 帳號與 Discord 登入",
        p1: "使用本服務可能需要一個 Sovereign 帳號及連結的 Discord 帳號。註冊時可能會使用你的 Discord 資訊，例如 Discord 使用者 ID、使用者名稱、大頭貼、電子郵件地址、伺服器成員資格、多重要素驗證狀態及資格檢查。",
        p2: "你需對自己的帳號、密碼、裝置、連結的 Discord 帳號，以及透過你的帳號發生的一切負責。請勿分享、出售、轉讓帳號，或利用帳號規避限制。"
      },
      rules: {
        title: "5. 服務規則",
        p1: "你同意不作弊、不使用外掛、不使用未經授權的工具、不竄改啟動器、不偽造裝置檢查、不繞過安全系統、不規避停權、不利用漏洞、不攻擊伺服器、不使端點過載、不騷擾使用者、不詐騙、不冒充工作人員、不提交不實檢舉，也不濫用 Sovereign 的系統。",
        p2: "違規行為可能導致警告、撤銷特權、限制配對、中斷連線階段、停權、封鎖或其他管理措施。"
      },
      deviceIntegrity: {
        title: "6. HWID、裝置完整性與防濫用檢查",
        p1: "Sovereign 使用 HWID 與裝置完整性檢查，保護服務免受作弊、規避停權、偽造、竄改、多帳號濫用、詐欺及攻擊的影響。",
        p2: "在你登入或啟動遊戲時，啟動器與後端可能會收集、產生、比對、傳輸並儲存裝置及完整性資料。這可能包括裝置指紋、硬體相關識別碼、韌體與作業系統訊號、驅動程式/網路/周邊/安全狀態訊號、防竄改與虛擬化指標、驗證快照、雜湊值、摘要、帳號/連線階段脈絡及啟動器版本資訊。",
        p3: "基於安全考量，Sovereign 不會公開確切的收集清單、比對邏輯、欄位權重、演算法、門檻或內部停權觸發條件。公開這些細節會幫助他人繞過防護。",
        p4: "Sovereign 無意收集你的私人文件、瀏覽紀錄、無關的密碼、鍵盤輸入、無關的螢幕截圖或無關的語音/音訊錄音。"
      },
      data: {
        title: "7. 我們使用的資料",
        p1: "根據你使用 Sovereign 的方式，我們可能會處理帳號資料、Discord 註冊資料、遊戲/服務資料、檢舉、虛擬獎勵、商店活動、贊助相關資訊、支援/管理紀錄、連線記錄、診斷資訊、技術資料及裝置完整性紀錄。",
        p2: "我們使用這些資料來提供服務、驗證使用者身分、執行配對、處理獎勵與特權、防止濫用、調查檢舉、管理社群、保護啟動器/後端、執行本條款，以及與使用者溝通。"
      },
      reports: {
        title: "8. 檢舉與管理",
        p1: "檢舉可能包含檢舉人、被檢舉玩家、原因、詳細資訊、時間戳記、檢舉 ID 及相關帳號識別碼。檢舉可能會同步至工作人員系統或 Discord 頻道以供審查。",
        p2: "若檢舉被標示為匿名，可能會限制其他玩家看到的內容，但並不保證對 Sovereign 工作人員、管理員、安全系統或記錄保持匿名。"
      },
      virtualItems: {
        title: "9. 虛擬物品、餘額、獎勵與特權",
        p1: "除非另有明確說明，Sovereign 的虛擬餘額、物品、造型、開箱、獎勵、優惠券、存取等級及特權僅存在於 Sovereign 內。",
        p2: "它們不是 Epic 官方 V 幣，不是 Fortnite 官方購買，不是法定貨幣，沒有現金價值，也無法兌換為金錢或 Epic 官方商品。",
        p3: "基於技術、管理、法律、安全或營運因素，我們可能會變更、重新平衡、撤銷、使其到期、重設或移除虛擬物品、餘額、特權、獎勵、優惠券或存取等級。"
      },
      payments: {
        title: "10. 贊助與付款",
        p1: "Sovereign 可能會使用 SellAuth 或其他金流處理商等第三方服務，提供支援方案、贊助、優惠券或存取特權。這些第三方可能有自己的條款、隱私權政策、費用、退款規則、詐欺檢查及支援流程。",
        p2: "除非法律或金流處理商政策另有規定，贊助與支援方案的付款一律不予退還。如發生退單、詐欺、濫用、作弊、規避停權、違反本條款或有安全風險，存取特權可能會遭拒絕或撤銷。"
      },
      retention: {
        title: "11. 保存與安全",
        p1: "我們會在營運 Sovereign、提供帳號與獎勵、處理支援、保存紀錄、遵守法律及保護服務所合理需要的期間內保存資料。",
        p2: "為防止重複濫用或保護社群，安全、停權、詐欺、裝置完整性、檢舉及防濫用紀錄的保存時間可能比一般帳號資料更長。"
      },
      liability: {
        title: "12. 可用性與責任",
        p1: "Sovereign 依「現況」及「現有」基礎提供。我們可能隨時更新、修補、中斷、限制、遷移、重設、停止或關閉服務的任何部分。",
        p2: "在法律允許的最大範圍內，Sovereign 及其營運者、工作人員、貢獻者與服務供應商，對於與你使用 Sovereign 相關的間接損害、資料遺失、存取權遺失、虛擬物品遺失、服務中斷、帳號限制、裝置問題或第三方行為，概不負責。"
      },
      changes: {
        title: "13. 變更與聯絡方式",
        p1: "我們可能會不定期更新本條款。條款更新後繼續使用 Sovereign，即代表你接受更新後的條款。",
        p2: "如需支援，或有帳號問題、管理問題或資料請求，請透過 Sovereign 團隊公布的官方 Sovereign Discord/支援頻道與我們聯絡。"
      }
    },
    hint: {
      preview: "捲動瀏覽以檢視條款。",
      atEnd: "你已到達底部，現在可以接受並繼續。",
      scroll: "捲動到底部以解鎖「接受」。"
    },
    close: "關閉",
    logOut: "登出",
    accept: "接受並繼續"
  },
  i = {
    failedGeneric: "驗證失敗。請重新啟動 Sovereign 後再試一次。",
    insufficientData: "Sovereign 無法從這台電腦收集到足夠穩定的硬體識別碼。請重新啟動 Windows，以一般方式執行啟動器後再試一次。",
    insufficientDataFound: "Sovereign 無法從這台電腦收集到足夠穩定的硬體識別碼（找到 {{found}}/2）。請重新啟動 Windows，以一般方式執行啟動器後再試一次。",
    vmDetected: "Sovereign 不支援虛擬機器。",
    unreachable: "無法連線至驗證伺服器。請檢查你的網路連線及 VPN/防火牆後再試一次。",
    rejected: "驗證伺服器拒絕了此連線階段。請重新啟動 Sovereign 後再試一次。",
    rejectedReason: "驗證伺服器拒絕了此連線階段（{{reason}}）。請重新啟動 Sovereign 後再試一次。",
    unexpectedStatus: "驗證伺服器傳回了不支援的回應。請更新 Sovereign 後再試一次。",
    preparationFailed: "啟動器準備失敗。請再試一次。",
    failedDetail: "驗證失敗：{{detail}}",
    errorDetail: "錯誤：{{detail}}",
    failedTitle: "驗證<highlight>失敗</highlight>",
    retry: "重試",
    logOut: "登出"
  },
  t = {
    title: "正在準備<highlight>啟動器...</highlight>",
    descriptionProgress: "Sovereign 正在準備一切，可能需要幾秒鐘。",
    description: "請稍候，Sovereign 正在準備你的連線階段。",
    phase: {
      preparingLauncher: "正在準備啟動器",
      checkingReadiness: "正在檢查啟動條件",
      finalizingSession: "正在完成連線階段準備",
      startingLauncher: "正在啟動啟動器"
    }
  },
  r = {
    title: "安全<highlight>需求</highlight>",
    description: "啟動 Sovereign 前，請先啟用以下韌體安全設定。",
    pill: {
      ready: "就緒",
      notSupported: "不支援",
      required: "必要"
    },
    tpm: {
      label: "TPM 2.0",
      detected: "偵測到版本 {{version}}.0",
      unsupported: "你的硬體沒有相容的 TPM 晶片，此需求已豁免。",
      missing: "未偵測到，或已在 BIOS/UEFI 中停用"
    },
    secureBoot: {
      label: "安全開機",
      enabled: "已啟用",
      unsupported: "你的系統不支援安全開機，此需求已豁免。",
      disabled: "已停用。請在 BIOS/UEFI 韌體設定中啟用安全開機。"
    },
    guideLink: "開啟設定指南",
    retry: "重試",
    logOut: "登出"
  },
  n = {
    multiAccountTitle: "偵測到<highlight>多個帳號</highlight>",
    title: "你已被<highlight>停權</highlight>",
    multiAccountDescription: "請登入你原本的帳號。請勿分享或使用其他帳號。如需協助，請聯絡工作人員。",
    defaultReason: "你的裝置已被 Sovereign 停權。",
    logOut: "登出"
  },
  o = {
    title: "你已<highlight>離線</highlight>",
    description: "Sovereign 無法建立網路連線。請檢查你的網路連線後再試一次。"
  },
  g = {
    title: "Sovereign <br/> 目前正在<highlight>測試中</highlight>",
    becomeTester: "如果你有興趣<br/>成為測試員，請點此了解詳情",
    loggedInAs: "目前登入帳號：{{username}}",
    logOut: "登出"
  },
  l = {
    title: "啟動器 <br/> 正在<highlight>更新</highlight>",
    description: "請勿關閉啟動器，<br/>可能需要一點時間，請耐心等候。"
  },
  h = {
    title: "是好友<br/><highlight>邀請你來的嗎？</highlight>",
    description: "輸入好友的推薦碼。你遊玩滿 90 分鐘後，<br/>你們都將獲得 2,500 V-Bucks。",
    placeholder: "推薦碼",
    skip: "略過",
    submit: "繼續",
    linked: {
      title: "你和 <highlight>{{name}}</highlight><br/>已連結",
      description: "遊玩滿 90 分鐘後，你們都將獲得 2,500 V-Bucks。<br/>可在設定中查看進度。",
      submit: "開始吧"
    }
  },
  s = {
    title: "馬上就要登上 <br/> 戰鬥巴士了，<highlight>{{username}}</highlight>",
    description: "繼續之前，先確保你的帳號 <br/> 安全。請先建立一組高強度密碼。",
    newPasswordPlaceholder: "新密碼",
    confirmPasswordPlaceholder: "確認密碼",
    submit: "設定密碼",
    failed: "密碼更新失敗。"
  },
  a = {
    waitingTitle: "正在等待 <br/> 回呼<highlight>資訊</highlight>",
    waitingDescription: "請在瀏覽器開啟的網站上 <br/> 完成相關步驟。",
    cancel: "取消"
  },
  c = {
    slogan: "<gradient>組隊出發，</gradient><highlight>重燃</highlight><gradient> <br/> Fortnite 的熱情</gradient>",
    description: "開始使用 Sovereign，<br/>拆開未來的回憶",
    discordButton: "使用 Discord 登入",
    separator: "或使用以下方式繼續",
    placeholder: {
      email: "電子郵件",
      password: "密碼",
      incorrectPassword: "密碼錯誤",
      incorrectEmailOrPassword: "電子郵件或密碼錯誤",
      cleared: "..."
    },
    signIn: "登入",
    signingIn: "正在登入...",
    signUp: "還沒有帳號？立即註冊",
    termsLink: "服務條款"
  },
  d = {
    unableToConnect: "無法連線至伺服器。請稍後再試。",
    generic: "發生錯誤"
  },
  p = {
    terms: e,
    verification: i,
    preparing: t,
    requirements: r,
    banned: n,
    offline: o,
    testing: g,
    updating: l,
    referral: h,
    newPassword: s,
    discord: a,
    form: c,
    error: d
  };
export {
  n as banned, p as
  default, a as discord, d as error, c as form, s as newPassword, o as offline, t as preparing, h as referral, r as requirements, e as terms, g as testing, l as updating, i as verification
};
