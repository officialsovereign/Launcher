const e = {
    username: {
      title: "使用者名稱",
      description: "變更其他玩家看到的顯示名稱",
      change: "變更使用者名稱",
      changing: "正在變更使用者名稱...",
      wait: {
        days_other: "請等待 {{count}} 天",
        hours_other: "請等待 {{count}} 小時",
        minutes_other: "請等待 {{count}} 分鐘",
        seconds_other: "請等待 {{count}} 秒"
      },
      modal: {
        heading: "嘿，<highlight>{{username}}，</highlight>準備好<br/>換個新名字了嗎？",
        placeholder: "新使用者名稱",
        ruleLength: "使用者名稱長度須為 3 到 17 個字元",
        rulePersonalInfo: "切勿包含個人資訊，例如你的地址或電話號碼",
        nextChangeOn: "你可以在 {{date, datetime}} 再次變更使用者名稱。",
        agreeUntil: "我了解在 {{date, datetime}} 之前無法再次變更使用者名稱。"
      },
      errors: {
        notAllowed: "此使用者名稱不可使用。請使用 3–17 個字母、數字、空格、- 或 _。",
        changeFailed: "無法變更使用者名稱，該名稱可能已被使用。"
      }
    },
    password: {
      title: "密碼",
      description: "變更你用來登入的密碼",
      lastReset: "密碼上次重設於 {{date, datetime}}",
      neverChanged: "你尚未變更過密碼。",
      currentPlaceholder: "目前密碼",
      newPlaceholder: "新密碼",
      confirmPlaceholder: "確認新密碼",
      hint: "新密碼至少需要 8 個字元",
      change: "變更密碼",
      changing: "正在變更密碼...",
      errors: {
        mismatch: "兩次輸入的密碼不一致",
        sameAsCurrent: "不能與目前密碼相同",
        changeFailed: "無法更新密碼。請再試一次。"
      }
    },
    linked: {
      title: "已連結帳號",
      description: "查看與你的帳號連結的電子郵件和帳號 ID",
      show: "顯示",
      hide: "隱藏",
      readOnly: "唯讀",
      email: {
        label: "Discord 和 Sovereign 電子郵件",
        show: "顯示 Discord 與 Sovereign 電子郵件",
        hide: "隱藏 Discord 與 Sovereign 電子郵件"
      },
      accountId: {
        label: "Sovereign 帳號 ID",
        show: "顯示 Sovereign 帳號 ID",
        hide: "隱藏 Sovereign 帳號 ID"
      }
    },
    roles: {
      member: "成員"
    },
    logout: {
      title: "登出",
      description: "在此裝置上登出 Sovereign",
      button: "登出"
    },
    toast: {
      usernameUpdated: {
        title: "使用者名稱已更新",
        message: "你現在的名稱是 {{username}}。"
      },
      passwordChanged: {
        title: "密碼已變更",
        message: "下次登入時請使用新密碼。"
      }
    }
  },
  t = {
    fontStyle: {
      title: "字型樣式",
      description: "選擇啟動器中文字的大小寫方式",
      uppercase: "大寫文字",
      normal: "一般文字",
      lowercase: "小寫文字"
    },
    holidayLights: {
      title: "節日燈飾",
      description: "在啟動器中顯示節日燈飾"
    },
    scrollbars: {
      title: "捲軸",
      description: "顯示捲軸，不用滑鼠滾輪也能拖曳捲動"
    },
    holdToPurchase: {
      title: "長按購買",
      description: "長按按鈕購買物品。關閉後，先點擊「購買」，再點擊「確認」"
    },
    temperature: {
      title: "溫度單位",
      description: "選擇天氣小工具中溫度的顯示方式",
      celsius: "攝氏",
      fahrenheit: "華氏"
    },
    theme: {
      title: "主題",
      description: "選擇啟動器的配色主題",
      label: "{{name}}主題",
      names: {
        classic: "經典",
        hotChocolate: "熱可可",
        winterMorning: "冬日清晨",
        evergreen: "常青",
        summerNight: "夏夜",
        pumpkinSpice: "南瓜香料"
      }
    },
    silverLocked: "成為 Silver 會員即可解鎖"
  },
  i = {
    imageAlt: "Fortnite 圖示"
  },
  o = {
    title: "兌換代碼",
    description: "輸入代碼以在你的帳號中兌換",
    redeem: "兌換",
    redeeming: "正在兌換...",
    giftButton: "將此道具贈送給好友",
    errors: {
      invalidCode: "請輸入可兌換的有效代碼"
    },
    unclaimed: {
      title: "未領取的禮物",
      description: "選擇一個物品進行兌換或作為禮物贈送",
      loading: "正在載入禮物",
      empty: "你沒有未領取的物品",
      giftedOn: "贈送於 {{date}}"
    },
    claimed: {
      title: "最近領取",
      description: "查看你最近兌換的物品",
      loading: "正在載入禮物",
      empty: "你最近沒有領取過物品",
      claimedOn: "領取於 {{date}}"
    }
  },
  n = {
    back: "兌換",
    title: "贈送道具",
    friend: {
      title: "選擇好友",
      description: "選擇你要贈送此禮物的好友",
      searchPlaceholder: "搜尋好友",
      friendsSince: "成為好友於 {{date, datetime}}",
      empty: "找不到好友"
    },
    letter: {
      title: "寫一段留言",
      description_other: "附上一段不超過 {{count}} 個字元的留言",
      giftingTo: "贈送給：{{username}}",
      selectFriend: "贈送給：請選擇好友",
      messagePlaceholder: "在此輸入你的留言",
      giftedOn: "贈送於 {{date, datetime}}",
      signaturePlaceholder: "你的署名"
    },
    deliver: "送出禮物",
    delivering: "正在送出...",
    errors: {
      invalidCode: "請輸入可兌換的有效代碼",
      notConfirmed: "無法確認禮物。請先查看你的兌換紀錄再重試。"
    },
    toast: {
      sent: {
        title: "禮物已送出",
        message: "{{item}} 正在送往 {{username}}。"
      }
    }
  },
  r = {
    subtitle: {
      offer: "3 天免費試用",
      active: "試用中",
      coupon: "專屬優惠"
    },
    claim: "領取免費試用",
    claiming: "正在領取…",
    expiring: "即將到期…",
    used: "已使用試用",
    endedTitle: "Gold 試用已結束",
    infoLabel: "了解此優惠",
    info: {
      coupon: "感謝你體驗免費試用！為表謝意，這是一組 Sovereign Gold 八折專屬優惠碼。",
      trial: "試用不包含 V 幣與使用者名稱變更"
    },
    countdown: {
      days: "剩餘 {{days}}天 {{hours}}小時",
      hours: "剩餘 {{hours}}小時 {{minutes}}分",
      minutes: "剩餘 {{minutes}}分",
      seconds: "剩餘 {{seconds}}秒"
    },
    coupon: {
      copy: "複製優惠碼",
      copied: "優惠碼已複製",
      clickToCopy: "點擊複製",
      expires: "{{countdown}}後到期"
    }
  },
  d = {
    code: {
      title: "你的推薦碼",
      description: "好友輸入推薦碼並遊玩{{minutes}}分鐘後，你們都會獲得{{vbucks}} V-Bucks。",
      copy: "複製邀請",
      copied: "已複製",
      invite: "和我一起玩 Sovereign 吧！建立帳號時輸入我的推薦碼 {{code}}，遊玩{{minutes}}分鐘，我們都能獲得{{vbucks}} V-Bucks。"
    },
    none: "尚未推薦好友",
    friends_other: "已推薦{{count}}位好友",
    next_other: "再推薦{{count}}位好友即可解鎖{{reward}}。",
    allDone: "你已解鎖全部獎勵。",
    reward: {
      gold7d: "7天 Gold",
      silver: "永久 Silver",
      gold: "永久 Gold"
    },
    length: {
      gold7d: "7天",
      silver: "永久",
      gold: "永久"
    },
    unlocked: "已解鎖",
    progress: "{{done}} / {{goal}} 位好友",
    minutes: "{{minutes}} / {{goal}} 分鐘",
    completed: "已完成",
    notCounted: "不列入",
    referredBy: {
      title: "{{name}} 推薦了你",
      description: "已遊玩{{minutes}} / {{goal}}分鐘。完成後你們都會獲得{{vbucks}} V-Bucks。"
    },
    loadFailed: "無法載入你的推薦。"
  },
  s = {
    title: "語言",
    description: "選擇啟動器的顯示語言"
  },
  l = {
    title: "支援",
    description: "建立工單，在這裡和團隊溝通。有回覆時你會收到通知。",
    newTicket: "新工單",
    back: "返回",
    kind: {
      title: "是哪種問題？",
      gameplay: "遊戲玩法",
      graphics: "畫面",
      crash: "當機或凍結",
      lag: "延遲或連線",
      launcher: "啟動器",
      account: "帳號",
      player: "檢舉玩家",
      other: "其他"
    },
    player: {
      title: "哪位玩家？",
      placeholder: "玩家名稱"
    },
    what: {
      title: "發生了什麼事？",
      description: "你當時在做什麼、看到了什麼，以及是否每場都會發生。",
      placeholder: "例如：山坡上的地面看起來被拉伸、模糊，主要在 Hollows 附近。今天開始，每場都會出現。"
    },
    shot: {
      title: "圖片或影片",
      optional: "（選填）",
      description: "已為你加入最新的 Fortnite 截圖。如果不對，請將其移除。",
      add: "新增",
      remove: "移除"
    },
    video: {
      hint: "MP4、MOV、WebM 或 MKV,最大 90 MB"
    },
    ask: {
      title: "團隊需要你提供以下內容",
      logs: "記錄檔",
      logsHint: "自動收集,按下傳送即可",
      screenshot: "圖片",
      screenshotHint: "問題的截圖或照片",
      video: "影片",
      choose: "選擇",
      sent: "已傳送"
    },
    files: {
      title: "會傳送哪些內容",
      description: "登入碼和你的 Windows 使用者名稱會在傳送前從記錄檔中刪除。",
      notFound: "在此電腦上找不到",
      view: "查看",
      specs: {
        name: "電腦規格",
        description: "顯示卡、驅動程式、CPU、記憶體、Windows"
      },
      game_logs: {
        name: "遊戲記錄檔",
        description: "你最近的 3 場"
      },
      launcher_log: {
        name: "啟動器記錄檔",
        description: "登入、下載、啟動遊戲"
      },
      errors: {
        name: "錯誤",
        description: "來自上一場遊戲、上一次當機和啟動器"
      },
      settings: {
        name: "遊戲設定",
        description: "畫質、解析度、幀率上限"
      },
      versions: {
        name: "遊戲版本",
        description: "你擁有哪些 Sovereign 檔案"
      }
    },
    footer: "只有 Sovereign 團隊能看到工單。",
    create: "建立工單",
    send: "傳送",
    sending: "傳送中...",
    status: {
      open: "等待團隊回覆",
      answered: "已回覆",
      closed: "已關閉"
    },
    ticket: {
      team: "Sovereign 支援",
      you: "你",
      about: "關於 {{name}}",
      uploading: "正在傳送... 請不要關閉啟動器。",
      uploadFailed: "檔案沒有送達。",
      retry: "重試",
      close: "關閉工單",
      closedByTeam: "團隊關閉了此工單",
      closedByYou: "你關閉了此工單",
      reopened: "工單已重新開啟",
      placeholder: "撰寫回覆",
      closedHint: "此工單已關閉。在這裡留言即可重新開啟。",
      ended: "此工單已關閉。如仍需協助，請建立新工單。",
      addLogs: "新增記錄檔",
      addMedia: "新增圖片或影片"
    },
    errors: {
      invalid_token: "請重新登入。",
      rate_limited: "短時間內傳送太多了，請稍後再試。",
      support_unavailable: "支援功能目前已關閉，請稍後再試。",
      too_many_open: "你已有 3 個未關閉的工單。請關閉一個，或在其中留言。",
      ticket_closed: "此工單已關閉，請建立新工單。",
      ticket_full: "此工單已滿，請建立新工單。",
      ticket_not_found: "此工單已不存在。",
      files_limited: "你傳送的檔案太多了。訊息已送達，但檔案沒有。請一小時後再試。",
      network: "沒有連線。請檢查網路後重試。",
      generic: "發生問題。請重試。",
      bad_image: "無法開啟該圖片。請選擇 PNG 或 JPG。",
      bad_video: "無法使用此影片。請選擇不超過 90 MB 的 MP4、MOV、WebM 或 MKV。",
      videos_limited: "今天傳送的影片已達上限。請明天再試,或傳送圖片。"
    }
  },
  a = {
    account: e,
    appearance: t,
    item: i,
    redeem: o,
    gift: n,
    freeTrial: r,
    referrals: d,
    language: s,
    support: l
  };
export {
  e as account, t as appearance, a as
  default, r as freeTrial, n as gift, i as item, s as language, o as redeem, d as referrals, l as support
};
