const e = {
    version: "v{{version}}",
    staging: "Staging",
    vbucksIcon: "V-Bucksアイコン",
    userMenu: {
      settings: "設定",
      logOut: "ログアウト"
    },
    minimize: "最小化",
    close: "閉じる",
    bell: {
      label: "お知らせ",
      clearAll: "すべて消去",
      empty: "お知らせはまだありません",
      now: "今"
    }
  },
  t = {
    roulette: "ルーレット",
    drops: "ドロップ",
    battles: "バトル",
    account: "アカウント",
    redeem: "コード引き換え",
    referrals: "紹介",
    appearance: "外観",
    language: "言語",
    home: "ホーム",
    library: "ライブラリ",
    shop: "ショップ",
    casino: "カジノ",
    return: "戻る",
    settings: "設定",
    support: "サポート"
  },
  n = {
    title: "ログアウトしますか？",
    body: "このデバイスでSovereignを使うには、もう一度サインインする必要があります。",
    cancel: "キャンセル",
    confirm: "ログアウト"
  },
  a = {
    maintenance: "メンテナンス中",
    launcherUnavailable: "ランチャーは利用できません",
    updateRequired: {
      title: "アップデートが必要です",
      body: "ランチャーを{{version}}以降にアップデートしてください。"
    },
    dismiss: "閉じる"
  },
  s = {
    defaultTitle: {
      success: "完了",
      gift: "ギフトを受け取りました",
      warning: "ご注意ください",
      error: "問題が発生しました"
    },
    region: "通知",
    dismiss: "通知を閉じる",
    invite: {
      title: "バトルの招待",
      message: "{{name}}さんが{{format}}バトルに招待しています",
      join: "参加",
      view: "見る",
      notEnough: "V-Bucksが足りません"
    },
    partyInvite: {
      title: "{{name}}がプレイしたがっています",
      message: "パーティー招待",
      launch: "起動",
      mode: {
        solo: "ソロ",
        duos: "デュオ",
        trios: "トリオ",
        squads: "スクワッド",
        party: "パーティー"
      }
    },
    noSpace: {
      title: "{{drive}} の空き容量が足りません",
      message: "ファイルを削除して {{amount}} GB を空けてください。アップデートは自動で再開します。"
    },
    support: {
      reply: "チケット #{{number}} に新しい返信",
      closed: "チケット #{{number}} が閉じられました",
      closedMessage: "まだ困っている場合はそこに書いてください。",
      open: "チケットを開く"
    }
  },
  o = {
    close: "閉じる"
  },
  i = {
    purchase: "購入",
    confirm: "確定？",
    owned: "所持済み"
  },
  r = {
    installFailed: "The launcher update could not be installed. Restart the launcher to try again."
  },
  l = {
    joining: "観戦者としてマッチに参加しています。",
    expired: "この観戦リンクは期限切れです。管理パネルからもう一度開始してください。",
    refused: "このマッチを観戦できませんでした。"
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
