const e = {
    version: "v{{version}}",
    staging: "Staging",
    vbucksIcon: "V币图标",
    userMenu: {
      settings: "设置",
      logOut: "退出登录"
    },
    minimize: "最小化",
    close: "关闭",
    bell: {
      label: "通知",
      clearAll: "全部清除",
      empty: "暂无通知",
      now: "刚刚"
    }
  },
  t = {
    roulette: "轮盘",
    drops: "开箱",
    battles: "对战",
    account: "账户",
    redeem: "兑换",
    referrals: "推荐好友",
    appearance: "外观",
    language: "语言",
    home: "主页",
    library: "游戏库",
    shop: "商城",
    casino: "娱乐场",
    return: "返回",
    settings: "设置",
    support: "支持"
  },
  n = {
    title: "确定退出登录？",
    body: "退出后，需要重新登录才能在此设备上使用 Sovereign。",
    cancel: "取消",
    confirm: "退出登录"
  },
  a = {
    maintenance: "维护中",
    launcherUnavailable: "启动器不可用",
    updateRequired: {
      title: "需要更新",
      body: "请将启动器更新至 {{version}} 或更高版本。"
    },
    dismiss: "关闭"
  },
  s = {
    defaultTitle: {
      success: "完成",
      gift: "收到礼物",
      warning: "注意",
      error: "出错了"
    },
    region: "通知",
    dismiss: "关闭通知",
    invite: {
      title: "对战邀请",
      message: "{{name}} 邀请你参加 {{format}} 对战",
      join: "加入",
      view: "查看",
      notEnough: "V币不足"
    },
    partyInvite: {
      title: "{{name}} 想和你一起玩",
      message: "队伍邀请",
      launch: "启动",
      mode: {
        solo: "单人",
        duos: "双人",
        trios: "三人",
        squads: "四人",
        party: "队伍"
      }
    },
    noSpace: {
      title: "{{drive}} 空间不足",
      message: "请删除一些文件以腾出 {{amount}} GB，更新会自动继续。"
    },
    support: {
      reply: "工单 #{{number}} 有新回复",
      closed: "工单 #{{number}} 已关闭",
      closedMessage: "如仍需帮助，请在其中留言。",
      open: "打开工单"
    }
  },
  o = {
    close: "关闭"
  },
  i = {
    purchase: "购买",
    confirm: "确认？",
    owned: "已拥有"
  },
  r = {
    installFailed: "The launcher update could not be installed. Restart the launcher to try again."
  },
  l = {
    joining: "正在以观战者身份加入对局。",
    expired: "此观战链接已过期。请从管理面板重新启动。",
    refused: "无法观战此对局。"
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
