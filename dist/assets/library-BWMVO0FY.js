const e = {
    primary: {
      fullSeason: "チャプター2 シーズン1"
    },
    card: {
      size: "{{size, number}} GB",
      friends_other: "フレンド{{count, number}}人",
      setup: "セットアップ",
      manage: "管理"
    },
    menu: {
      install: "インストール",
      installWindowsOnly: "インストール · Windowsのみ",
      import: "インポート",
      verify: "検証",
      verifyWindowsOnly: "検証 · Windowsのみ",
      openPath: "フォルダーを開く",
      remove: "削除"
    },
    header: {
      size: "サイズ",
      friendsPlayed: "プレイしたフレンド"
    },
    myBuilds: "マイビルド",
    addBuild: "ビルドを追加"
  },
  i = {
    title: "Sovereignのセットアップ",
    noteTitle: "ご注意ください",
    note: "Sovereignをインポートするには、このデバイスに11.31がすでにインストールされている必要があります。Sovereignをインストールすると、新しいコピーをダウンロードしてセットアップします。",
    import: "Sovereignをインポート",
    or: "または",
    install: "Sovereignをインストール",
    continue: "続行"
  },
  n = {
    title: "インストール先を選択",
    driveName: "{{name}} ({{mountPoint}})",
    localDisk: "ローカルディスク",
    recommended: "推奨（SSD）",
    free: "空き容量 {{space, number}}GB",
    or: "または",
    pathPlaceholder: "パスを選択",
    browse: "フォルダーを参照",
    continue: "続行"
  },
  t = {
    title: "{{name}}を追加",
    titleNew: "新しいビルドを追加",
    step: "<step/> / {{total, number}}",
    requirementsTitle: "要件",
    requirements: "Sovereignライブラリにビルドを追加するには、選択したパスに<bold>FortniteGame</bold>と<bold>Engine</bold>の<italic>両方</italic>のフォルダーが含まれている必要があります。",
    pathPlaceholder: "パスを選択",
    browse: "フォルダーを参照",
    invalidPath: "そのフォルダーにはFortniteGameとEngineの両方が含まれていません。",
    continue: "続行",
    mainImageAlt: "メイン",
    addToLibrary: "ライブラリに追加"
  },
  a = {
    active: "開発モード有効",
    inactive: "開発モード"
  },
  o = {
    title: {
      invalidDevice: "無効なデバイス",
      installing: "Sovereignをインストール中",
      verifying: "Sovereignを検証中",
      updating: "Sovereignをアップデート中",
      waitingForSpace: "空き容量を待っています",
      cancelUpdate: "アップデートをキャンセル",
      starting: "Sovereignを起動中",
      close: "Sovereignを終了",
      closing: "Sovereignを終了中",
      cancel: "起動をキャンセル",
      cancelling: "起動をキャンセル中",
      launch: "Sovereignを起動",
      notSupported: "非対応",
      setup: "Sovereignのセットアップ"
    },
    desc: {
      windowsOnly: "Windowsでのみ利用可能",
      checkingGameFiles: "ゲームファイルを確認中",
      preparing: "起動を準備中",
      buildInfo: "{{season}} · {{version}}",
      selectBuild: "下からビルドを選択してください",
      waitingForSpace: "{{drive}} の空き容量 {{free}} / {{needed}} GB"
    },
    message: {
      startingDeviceVerification: "デバイス認証を開始しています",
      systemRequirementsCollected: "システム要件を取得しました",
      hardwareIdentifiersCollected: "ハードウェア識別子を取得しました",
      contactingVerificationService: "認証サービスに接続しています",
      deviceVerificationCompleted: "デバイス認証が完了しました",
      launchRequestStarted: "起動リクエストを開始しました",
      devModeSkippingChecks: "開発モード：Easy Anti-CheatとPAKのチェックをスキップします",
      buildPathValidated: "ビルドのパスと実行ファイルを確認しました",
      downloadingLauncherHelper: "Fortniteランチャーヘルパーをダウンロード中",
      downloadingAntiCheatHelper: "アンチチートヘルパーをダウンロード中",
      refreshingDevRuntime: "開発用の起動ランタイムを更新中",
      refreshingRuntime: "起動ランタイムを更新中",
      checkingVoiceChatRuntime: "ボイスチャットのランタイムを確認中",
      checkingAntiCheatFiles: "Easy Anti-Cheatのファイルを確認中",
      antiCheatFilesNotUpdated: "Easy Anti-Cheatのファイルを更新できませんでした：{{error}}",
      scanningGameFiles: "ゲームファイルをスキャン・検証中",
      validatingGameFile: "ゲームファイルを検証中 {{current, number}} / {{total, number}}（{{file}}）",
      gameFilesValidated: "ゲームファイルの検証が完了しました",
      antiCheatAlreadyInstalled: "Easy Anti-Cheatサービスはインストール済みです",
      installingAntiCheat: "Easy Anti-Cheatサービスをインストール中",
      antiCheatSetupCompleted: "Easy Anti-Cheatのセットアップが完了しました",
      startingLauncherHelper: "Fortniteランチャーヘルパーを起動中",
      requestingLaunchCode: "ワンタイム起動コードをリクエスト中",
      startingGameProcess: "Sovereignのゲームプロセスを起動中",
      startedSuccessfully: "Sovereignが正常に起動しました",
      signInFirst: "Fortniteを起動する前にサインインしてください",
      devModeNotAllowed: "開発モードはオーナーと管理者のみ利用できます",
      windowsOnly: "Fortniteの起動はWindowsでのみサポートされています。",
      connectionTimedOut: "接続がタイムアウトしました。もう一度お試しください。",
      preparationFailed: "ランチャーの準備を完了できませんでした。Sovereignを再起動して、もう一度お試しください。",
      deviceVerificationTimedOut: "デバイス認証が120秒でタイムアウトしました。最後に完了したステップはlauncher.logに記録されています。",
      verificationFailed: "認証に失敗しました。もう一度お試しください。",
      buildPathMissing: "ビルドのパスが存在しません：{{path}}",
      gameExecutableMissing: "Fortniteの実行ファイルが見つかりません：{{path}}",
      launcherHelperMissing: "FortniteLauncher.exeが見つかりません",
      antiCheatInstallerMissing: "EasyAntiCheatのインストーラーが見つかりません",
      antiCheatSetupTimedOut: "Easy Anti-Cheatのセットアップが120秒でタイムアウトしました",
      missingPak: "必要なPAKがありません：{{file}}",
      updateCancelled: "アップデートをキャンセルしました",
      checkingDevPak: "開発Pakを確認中",
      devPakReady: "開発Pakは最新です",
      devPakSkipped: "開発Pakをスキップしました",
      devPakMissing: "公開中の開発Pakはありません"
    }
  },
  r = {
    transfer: "{{downloaded}}GB / {{total}}GB · {{percent}}",
    fetchingManifest: "マニフェストを取得中...",
    startingDownload: "ダウンロードを開始中...",
    downloadFailed: "ダウンロードに失敗しました",
    connectionLost: "接続が切れました。もう一度インストールすると続きから再開します",
    noSpace: "空き容量不足: 必要 {{needed}} GB、空き {{free}} GB",
    reconnecting: "再接続中 · {{progress}}",
    downloadComplete: "ダウンロード完了！",
    scanningFiles: "ファイルをスキャン中...",
    verifyFailed: "検証に失敗しました",
    allFilesOk: "すべてのファイルに問題なし",
    repairing: "{{bad, number}} / {{total, number}}個のファイルを修復中...",
    repaired_other: "{{count, number}}個のファイルを修復しました"
  },
  l = {
    verifying: "11.31を検証中",
    installing: "11.31をインストール中",
    paused: "一時停止中 · {{progress}}",
    preparing: "準備中...",
    openLibrary: "{{title}}。ライブラリを開く",
    pause: "一時停止",
    resume: "再開",
    cancel: "キャンセル",
    cancelDownload: "ダウンロードをキャンセル"
  },
  s = {
    active: "Staging Active",
    inactive: "Staging",
    confirm: {
      toStagingTitle: "Switch to the Staging server?",
      toStagingBody: "Staging is the private test copy of Sovereign for owners and admins: its own backend, client DLL and game servers, with the paks you have installed (a test pak too). You will be signed out and sign in again on Staging with the same account. Nothing you do there counts on Live.",
      toLiveTitle: "Go back to the Live server?",
      toLiveBody: "You will be signed out of Staging and sign in again on Live, the normal Sovereign everyone plays.",
      toStaging: "Switch to Staging",
      toLive: "Back to Live",
      cancel: "Cancel"
    },
    banner: {
      title: "STAGING SERVER",
      body: "Private test copy for owners and admins. Nothing here counts on Live."
    }
  },
  d = {
    download: "開発Pak: ダウンロード",
    skip: "開発Pak: スキップ"
  },
  c = {
    install: {
      title: "インストールをキャンセルしますか？",
      body: "よろしいですか？ダウンロードが完了したファイルはPCに残ります。後で同じフォルダーにインストールすると、続きから再開します。",
      keep: "インストールを続ける",
      confirm: "キャンセルする"
    },
    verify: {
      title: "検証を中止しますか？",
      body: "よろしいですか？破損したファイルは修復されず、もう一度検証するまでゲームが起動しない可能性があります。",
      keep: "検証を続ける",
      confirm: "中止する"
    }
  },
  g = {
    builds: e,
    setup: i,
    location: n,
    addBuild: t,
    devMode: a,
    launch: o,
    progress: r,
    widget: l,
    staging: s,
    devPak: d,
    cancelDialog: c
  };
export {
  t as addBuild, e as builds, c as cancelDialog, g as
  default, a as devMode, d as devPak, o as launch, n as location, r as progress, i as setup, s as staging, l as widget
};
