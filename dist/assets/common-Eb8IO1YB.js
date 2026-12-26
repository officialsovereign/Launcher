const e = {
    version: "v{{version}}",
    staging: "Staging",
    vbucksIcon: "V 幣圖示",
    userMenu: {
      settings: "設定",
      logOut: "登出"
    },
    minimize: "最小化",
    close: "關閉",
    bell: {
      label: "通知",
      clearAll: "全部清除",
      empty: "尚無通知",
      now: "剛剛"
    }
  },
  t = {
    roulette: "輪盤",
    drops: "開箱",
    battles: "對戰",
    account: "帳號",
    redeem: "兌換",
    referrals: "推薦好友",
    appearance: "外觀",
    language: "語言",
    home: "首頁",
    library: "遊戲庫",
    shop: "商店",
    casino: "娛樂場",
    return: "返回",
    settings: "設定",
    support: "支援"
  },
  n = {
    title: "確定要登出？",
    body: "登出後，需要重新登入才能在此裝置上使用 Sovereign。",
    cancel: "取消",
    confirm: "登出"
  },
  a = {
    maintenance: "維護中",
    launcherUnavailable: "啟動器無法使用",
    updateRequired: {
      title: "需要更新",
      body: "請將啟動器更新至 {{version}} 或更新版本。"
    },
    dismiss: "關閉"
  },
  s = {
    defaultTitle: {
      success: "完成",
      gift: "收到禮物",
      warning: "注意",
      error: "發生錯誤"
    },
    region: "通知",
    dismiss: "關閉通知",
    invite: {
      title: "對戰邀請",
      message: "{{name}} 邀請你參加 {{format}} 對戰",
      join: "加入",
      view: "查看",
      notEnough: "V幣不足"
    },
    partyInvite: {
      title: "{{name}} 想和你一起玩",
      message: "隊伍邀請",
      launch: "啟動",
      mode: {
        solo: "單人",
        duos: "雙人",
        trios: "三人",
        squads: "四人",
        party: "隊伍"
      }
    },
    noSpace: {
      title: "{{drive}} 空間不足",
      message: "請刪除一些檔案以騰出 {{amount}} GB，更新會自動繼續。"
    },
    support: {
      reply: "工單 #{{number}} 有新回覆",
      closed: "工單 #{{number}} 已關閉",
      closedMessage: "如仍需協助，請在其中留言。",
      open: "開啟工單"
    }
  },
  o = {
    close: "關閉"
  },
  i = {
    purchase: "購買",
    confirm: "確認？",
    owned: "已擁有"
  },
  r = {
    installFailed: "The launcher update could not be installed. Restart the launcher to try again."
  },
  l = {
    joining: "正在以觀戰者身分加入對戰。",
    expired: "此觀戰連結已過期。請從管理面板重新啟動。",
    refused: "無法觀戰此對戰。"
  },
  u = {
    frame: e,
    nav: t,
    logoutConfirm: n,
    statusBanner: a,
    notification: s,
    modal: o,
    heldButton: i,
    updater: r,
    spectate: l
  };
export {
  u as
  default, e as frame, i as heldButton, n as logoutConfirm, o as modal, t as nav, s as notification, l as spectate, a as statusBanner, r as updater
};
