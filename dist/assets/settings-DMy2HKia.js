const e = {
    username: {
      title: "ユーザー名",
      description: "他のプレイヤーに表示される名前を変更します",
      change: "ユーザー名を変更",
      changing: "ユーザー名を変更中...",
      wait: {
        days_other: "あと{{count}}日",
        hours_other: "あと{{count}}時間",
        minutes_other: "あと{{count}}分",
        seconds_other: "あと{{count}}秒"
      },
      modal: {
        heading: "やあ<highlight>{{username}}、</highlight><br/>気分を変えてみる？",
        placeholder: "新しいユーザー名",
        ruleLength: "ユーザー名は3～17文字にしてください",
        rulePersonalInfo: "住所や電話番号などの個人情報は絶対に含めないでください",
        nextChangeOn: "次にユーザー名を変更できるのは{{date, datetime}}です。",
        agreeUntil: "{{date, datetime}}までユーザー名を再度変更できないことを理解しました。"
      },
      errors: {
        notAllowed: "そのユーザー名は使用できません。3～17文字の英字、数字、スペース、-、_を使ってください。",
        changeFailed: "ユーザー名を変更できませんでした。すでに使われている可能性があります。"
      }
    },
    password: {
      title: "パスワード",
      description: "サインインに使うパスワードを変更します",
      lastReset: "パスワードの最終変更日：{{date, datetime}}",
      neverChanged: "まだパスワードを変更していません。",
      currentPlaceholder: "現在のパスワード",
      newPlaceholder: "新しいパスワード",
      confirmPlaceholder: "新しいパスワードの確認",
      hint: "新しいパスワードは8文字以上にしてください",
      change: "パスワードを変更",
      changing: "パスワードを変更中...",
      errors: {
        mismatch: "パスワードが一致しません",
        sameAsCurrent: "現在のパスワードと同じものは使えません",
        changeFailed: "パスワードを更新できませんでした。もう一度お試しください。"
      }
    },
    linked: {
      title: "連携アカウント",
      description: "アカウントに連携されているメールアドレスとアカウントIDを確認します",
      show: "表示",
      hide: "非表示",
      readOnly: "読み取り専用",
      email: {
        label: "Discord・Sovereignのメールアドレス",
        show: "Discord & Sovereignのメールアドレスを表示",
        hide: "Discord & Sovereignのメールアドレスを非表示"
      },
      accountId: {
        label: "SovereignアカウントID",
        show: "SovereignアカウントIDを表示",
        hide: "SovereignアカウントIDを非表示"
      }
    },
    roles: {
      member: "メンバー"
    },
    logout: {
      title: "ログアウト",
      description: "このデバイスでSovereignからサインアウトします",
      button: "ログアウト"
    },
    toast: {
      usernameUpdated: {
        title: "ユーザー名を変更しました",
        message: "新しいユーザー名は{{username}}です。"
      },
      passwordChanged: {
        title: "パスワードを変更しました",
        message: "次回のサインインから新しいパスワードを使ってください。"
      }
    }
  },
  t = {
    fontStyle: {
      title: "フォントスタイル",
      description: "ランチャー全体の英字の大文字・小文字の表示を選びます",
      uppercase: "大文字",
      normal: "標準",
      lowercase: "小文字"
    },
    holidayLights: {
      title: "ホリデーライト",
      description: "ランチャーに季節のライトを表示します"
    },
    scrollbars: {
      title: "スクロールバー",
      description: "マウスホイールがなくてもドラッグでスクロールできるよう、スクロールバーを表示します"
    },
    holdToPurchase: {
      title: "長押しで購入",
      description: "ボタンを長押ししてアイテムを購入します。オフの場合は「購入」をクリックしてから「確認」をクリックします"
    },
    temperature: {
      title: "温度の単位",
      description: "天気ウィジェットでの温度の表示方法を選びます",
      celsius: "摂氏",
      fahrenheit: "華氏"
    },
    theme: {
      title: "テーマ",
      description: "ランチャーのカラーテーマを選びます",
      label: "{{name}}テーマ",
      names: {
        classic: "クラシック",
        hotChocolate: "ホットチョコレート",
        winterMorning: "冬の朝",
        evergreen: "エバーグリーン",
        summerNight: "夏の夜",
        pumpkinSpice: "パンプキンスパイス"
      }
    },
    silverLocked: "Silverメンバーになると利用できます"
  },
  i = {
    imageAlt: "Fortniteアイコン"
  },
  o = {
    title: "コードを引き換える",
    description: "コードを入力してアカウントで引き換えます",
    redeem: "引き換える",
    redeeming: "引き換え中...",
    giftButton: "このアイテムをフレンドにギフト",
    errors: {
      invalidCode: "引き換え可能な有効なコードを入力してください"
    },
    unclaimed: {
      title: "未受け取りのギフト",
      description: "アイテムを選んで引き換えるか、ギフトとして贈ります",
      loading: "ギフトを読み込み中",
      empty: "未受け取りのアイテムはありません",
      giftedOn: "{{date}}にギフト"
    },
    claimed: {
      title: "最近受け取ったもの",
      description: "最近引き換えたアイテムを確認します",
      loading: "ギフトを読み込み中",
      empty: "最近受け取ったアイテムはありません",
      claimedOn: "{{date}}に受け取り"
    }
  },
  n = {
    back: "コード引き換え",
    title: "アイテムをギフト",
    friend: {
      title: "フレンドを選ぶ",
      description: "このギフトを贈るフレンドを選びます",
      searchPlaceholder: "フレンドを検索",
      friendsSince: "{{date, datetime}}からフレンド",
      empty: "フレンドが見つかりません"
    },
    letter: {
      title: "メッセージを書く",
      description_other: "最大{{count}}文字のメッセージを添えられます",
      giftingTo: "ギフトの相手：{{username}}",
      selectFriend: "ギフトの相手：フレンドを選択",
      messagePlaceholder: "ここにメッセージを入力",
      giftedOn: "{{date, datetime}}にギフト",
      signaturePlaceholder: "あなたの署名"
    },
    deliver: "ギフトを贈る",
    delivering: "送信中...",
    errors: {
      invalidCode: "引き換え可能な有効なコードを入力してください",
      notConfirmed: "ギフトを確認できませんでした。再試行する前に引き換え履歴を確認してください。"
    },
    toast: {
      sent: {
        title: "ギフトを贈りました",
        message: "{{item}}を{{username}}に届けています。"
      }
    }
  },
  r = {
    subtitle: {
      offer: "3日間無料トライアル",
      active: "トライアル中",
      coupon: "限定オファー"
    },
    claim: "無料トライアルを開始",
    claiming: "処理中…",
    expiring: "期限切れ間近…",
    used: "トライアル利用済み",
    endedTitle: "Goldトライアル終了",
    infoLabel: "このオファーの詳細",
    info: {
      coupon: "無料トライアルをお試しいただきありがとうございます！感謝の気持ちとして、Sovereign Goldが20%オフになる限定割引コードをお贈りします。",
      trial: "トライアルにはV-Bucksとユーザー名の変更は含まれません"
    },
    countdown: {
      days: "残り{{days}}日{{hours}}時間",
      hours: "残り{{hours}}時間{{minutes}}分",
      minutes: "残り{{minutes}}分",
      seconds: "残り{{seconds}}秒"
    },
    coupon: {
      copy: "クーポンコードをコピー",
      copied: "クーポンコードをコピーしました",
      clickToCopy: "クリックしてコピー",
      expires: "有効期限：{{countdown}}"
    }
  },
  d = {
    code: {
      title: "あなたの紹介コード",
      description: "フレンドがコードを入力して{{minutes}}分プレイすると、2人とも{{vbucks}} V-Bucksをもらえます。",
      copy: "招待をコピー",
      copied: "コピーしました",
      invite: "一緒にSovereignをプレイしよう！アカウント作成時にコード「{{code}}」を入力して{{minutes}}分プレイすると、2人とも{{vbucks}} V-Bucksをもらえるよ。"
    },
    none: "まだ紹介したフレンドはいません",
    friends_other: "{{count}}人のフレンドを紹介しました",
    next_other: "あと{{count}}人で{{reward}}を獲得できます。",
    allDone: "すべての報酬を獲得しました。",
    reward: {
      gold7d: "7日間のGold",
      silver: "永久Silver",
      gold: "永久Gold"
    },
    length: {
      gold7d: "7日間",
      silver: "永久",
      gold: "永久"
    },
    unlocked: "獲得済み",
    progress: "{{done}} / {{goal}}人",
    minutes: "{{minutes}} / {{goal}}分",
    completed: "達成",
    notCounted: "対象外",
    referredBy: {
      title: "{{name}}さんからの紹介",
      description: "{{goal}}分中{{minutes}}分プレイ済み。達成すると2人とも{{vbucks}} V-Bucksをもらえます。"
    },
    loadFailed: "紹介を読み込めませんでした。"
  },
  s = {
    title: "言語",
    description: "ランチャーの表示言語を選びます"
  },
  l = {
    title: "サポート",
    description: "チケットを作成して、ここでチームとやり取りできます。返信があると通知が届きます。",
    newTicket: "新しいチケット",
    back: "戻る",
    kind: {
      title: "どんな問題ですか？",
      gameplay: "ゲームプレイ",
      graphics: "グラフィック",
      crash: "クラッシュ・フリーズ",
      lag: "ラグ・接続",
      launcher: "ランチャー",
      account: "アカウント",
      player: "プレイヤーを報告",
      other: "その他"
    },
    player: {
      title: "どのプレイヤーですか？",
      placeholder: "プレイヤー名"
    },
    what: {
      title: "何が起きましたか？",
      description: "何をしていたか、何が見えたか、毎試合起きるかを書いてください。",
      placeholder: "例：丘の地面が引き伸ばされてぼやけて見える。特にHollowsの近く。今日から毎試合起きる。"
    },
    shot: {
      title: "画像または動画",
      optional: "（任意）",
      description: "最新のFortniteのスクリーンショットが追加されています。違う場合は削除してください。",
      add: "追加",
      remove: "削除"
    },
    video: {
      hint: "MP4、MOV、WebM、MKV(90 MBまで)"
    },
    ask: {
      title: "チームが必要としているもの",
      logs: "ログ",
      logsHint: "自動で集めます。送信を押すだけです",
      screenshot: "画像",
      screenshotHint: "問題のスクリーンショットまたは写真",
      video: "動画",
      choose: "選択",
      sent: "送信済み"
    },
    files: {
      title: "送信される内容",
      description: "ログイン用コードとWindowsのユーザー名は、PCから送信される前にログから削除されます。",
      notFound: "このPCに見つかりません",
      view: "表示",
      specs: {
        name: "PC情報",
        description: "グラフィックカード、ドライバー、CPU、RAM、Windows"
      },
      game_logs: {
        name: "ゲームログ",
        description: "直近3試合"
      },
      launcher_log: {
        name: "ランチャーログ",
        description: "サインイン、ダウンロード、ゲーム起動"
      },
      errors: {
        name: "エラー",
        description: "前回のゲーム、前回のクラッシュ、ランチャーのもの"
      },
      settings: {
        name: "ゲーム設定",
        description: "画質、解像度、フレームレート上限"
      },
      versions: {
        name: "ゲームバージョン",
        description: "持っているSovereignファイル"
      }
    },
    footer: "チケットはSovereignチームだけが見ます。",
    create: "チケットを作成",
    send: "送信",
    sending: "送信中...",
    status: {
      open: "チームの返信待ち",
      answered: "返信あり",
      closed: "終了"
    },
    ticket: {
      team: "Sovereignサポート",
      you: "あなた",
      about: "対象: {{name}}",
      uploading: "送信中... ランチャーを閉じないでください。",
      uploadFailed: "ファイルが届きませんでした。",
      retry: "再試行",
      close: "チケットを閉じる",
      closedByTeam: "チームがこのチケットを閉じました",
      closedByYou: "あなたがこのチケットを閉じました",
      reopened: "チケットが再開されました",
      placeholder: "返信を書く",
      closedHint: "このチケットは閉じています。ここに書くと再開します。",
      ended: "このチケットは閉じています。まだ困っている場合は新しいチケットを作成してください。",
      addLogs: "ログを追加",
      addMedia: "画像または動画を追加"
    },
    errors: {
      invalid_token: "もう一度サインインしてください。",
      rate_limited: "短時間に送りすぎました。しばらくしてからもう一度お試しください。",
      support_unavailable: "現在サポートは停止中です。後でもう一度お試しください。",
      too_many_open: "開いているチケットがすでに3件あります。1件閉じるか、そこに書いてください。",
      ticket_closed: "このチケットは閉じています。新しく作成してください。",
      ticket_full: "このチケットはいっぱいです。新しく作成してください。",
      ticket_not_found: "このチケットはもう存在しません。",
      files_limited: "送ったファイルが多すぎます。メッセージは届きましたが、ファイルは届いていません。1時間後にもう一度お試しください。",
      network: "接続がありません。インターネットを確認してもう一度お試しください。",
      generic: "問題が発生しました。もう一度お試しください。",
      bad_image: "その画像を開けませんでした。PNGまたはJPGを選んでください。",
      bad_video: "この動画は使えません。90 MBまでのMP4、MOV、WebM、MKVを選んでください。",
      videos_limited: "今日送れる動画はここまでです。明日もう一度試すか、画像を送ってください。"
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
