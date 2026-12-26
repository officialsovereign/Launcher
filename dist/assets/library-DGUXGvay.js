const e = {
    primary: {
      fullSeason: "第 2 章 第 1 季"
    },
    card: {
      size: "{{size, number}} GB",
      friends_other: "{{count, number}} 位好友",
      setup: "設定",
      manage: "管理"
    },
    menu: {
      install: "安裝",
      installWindowsOnly: "安裝 · 僅限 Windows",
      import: "匯入",
      verify: "驗證",
      verifyWindowsOnly: "驗證 · 僅限 Windows",
      openPath: "開啟路徑",
      remove: "移除"
    },
    header: {
      size: "大小",
      friendsPlayed: "玩過的好友"
    },
    myBuilds: "我的版本",
    addBuild: "新增版本"
  },
  i = {
    title: "設定 Sovereign",
    noteTitle: "請注意",
    note: "匯入 Sovereign 代表此裝置上已安裝 11.31。安裝 Sovereign 則會為你下載並設定一份全新的副本。",
    import: "匯入 Sovereign",
    or: "或",
    install: "安裝 Sovereign",
    continue: "繼續"
  },
  n = {
    title: "選擇安裝位置",
    driveName: "{{name}} ({{mountPoint}})",
    localDisk: "本機磁碟",
    recommended: "建議 (SSD)",
    free: "可用 {{space, number}}GB",
    or: "或",
    pathPlaceholder: "選擇路徑",
    browse: "瀏覽資料夾",
    continue: "繼續"
  },
  t = {
    title: "新增{{name}}",
    titleNew: "新增版本",
    step: "<step/> / {{total, number}}",
    requirementsTitle: "需求",
    requirements: "要將版本新增至 Sovereign 遊戲庫，請確認所選路徑中<italic>同時</italic>包含<bold>FortniteGame</bold>與<bold>Engine</bold>兩個資料夾。",
    pathPlaceholder: "選擇路徑",
    browse: "瀏覽資料夾",
    invalidPath: "該資料夾未同時包含 FortniteGame 與 Engine。",
    continue: "繼續",
    mainImageAlt: "主圖",
    addToLibrary: "新增至遊戲庫"
  },
  a = {
    active: "開發模式已開啟",
    inactive: "開發模式"
  },
  o = {
    title: {
      invalidDevice: "裝置無效",
      installing: "正在安裝 Sovereign",
      verifying: "正在驗證 Sovereign",
      updating: "正在更新 Sovereign",
      waitingForSpace: "正在等待空間",
      cancelUpdate: "取消更新",
      starting: "正在啟動 Sovereign",
      close: "關閉 Sovereign",
      closing: "正在關閉 Sovereign",
      cancel: "取消啟動",
      cancelling: "正在取消啟動",
      launch: "啟動 Sovereign",
      notSupported: "不支援",
      setup: "設定 Sovereign"
    },
    desc: {
      windowsOnly: "僅限 Windows",
      checkingGameFiles: "正在檢查遊戲檔案",
      preparing: "正在準備啟動",
      buildInfo: "{{season}} · {{version}}",
      selectBuild: "請在下方選擇一個版本",
      waitingForSpace: "{{drive}} 可用 {{free}} / {{needed}} GB"
    },
    message: {
      startingDeviceVerification: "正在開始裝置驗證",
      systemRequirementsCollected: "已收集系統需求資訊",
      hardwareIdentifiersCollected: "已收集硬體識別碼",
      contactingVerificationService: "正在連線至驗證服務",
      deviceVerificationCompleted: "裝置驗證完成",
      launchRequestStarted: "已送出啟動請求",
      devModeSkippingChecks: "開發模式：略過 Easy Anti-Cheat 與 PAK 檢查",
      buildPathValidated: "版本路徑與執行檔已驗證",
      downloadingLauncherHelper: "正在下載 Fortnite 啟動輔助程式",
      downloadingAntiCheatHelper: "正在下載反作弊輔助程式",
      refreshingDevRuntime: "正在重新整理開發啟動執行環境",
      refreshingRuntime: "正在重新整理啟動執行環境",
      checkingVoiceChatRuntime: "正在檢查語音聊天執行環境",
      checkingAntiCheatFiles: "正在檢查 Easy Anti-Cheat 檔案",
      antiCheatFilesNotUpdated: "Easy Anti-Cheat 檔案未更新：{{error}}",
      scanningGameFiles: "正在掃描並驗證遊戲檔案",
      validatingGameFile: "正在驗證遊戲檔案 {{current, number}}/{{total, number}}（{{file}}）",
      gameFilesValidated: "遊戲檔案驗證完成",
      antiCheatAlreadyInstalled: "Easy Anti-Cheat 服務已安裝",
      installingAntiCheat: "正在安裝 Easy Anti-Cheat 服務",
      antiCheatSetupCompleted: "Easy Anti-Cheat 設定完成",
      startingLauncherHelper: "正在啟動 Fortnite 啟動輔助程式",
      requestingLaunchCode: "正在要求一次性啟動碼",
      startingGameProcess: "正在啟動 Sovereign 遊戲程序",
      startedSuccessfully: "Sovereign 已成功啟動",
      signInFirst: "啟動 Fortnite 前請先登入",
      devModeNotAllowed: "開發模式僅限擁有者與管理員使用",
      windowsOnly: "僅支援在 Windows 上啟動 Fortnite。",
      connectionTimedOut: "連線逾時。請再試一次。",
      preparationFailed: "啟動器準備未能完成。請重新啟動 Sovereign 後再試一次。",
      deviceVerificationTimedOut: "裝置驗證在 120 秒後逾時。最後完成的步驟已記錄在 launcher.log 中。",
      verificationFailed: "驗證失敗。請再試一次。",
      buildPathMissing: "版本路徑不存在：{{path}}",
      gameExecutableMissing: "在 {{path}} 找不到 Fortnite 執行檔",
      launcherHelperMissing: "找不到 FortniteLauncher.exe",
      antiCheatInstallerMissing: "找不到 EasyAntiCheat 安裝程式",
      antiCheatSetupTimedOut: "Easy Anti-Cheat 設定在 120 秒後逾時",
      missingPak: "缺少必要的 PAK：{{file}}",
      updateCancelled: "更新已取消",
      checkingDevPak: "正在檢查開發 Pak",
      devPakReady: "開發 Pak 已是最新",
      devPakSkipped: "已略過開發 Pak",
      devPakMissing: "沒有已發布的開發 Pak"
    }
  },
  r = {
    transfer: "{{downloaded}}GB / {{total}}GB · {{percent}}",
    fetchingManifest: "正在取得清單...",
    startingDownload: "正在開始下載...",
    downloadFailed: "下載失敗",
    connectionLost: "連線已中斷。重新安裝即可繼續",
    noSpace: "空間不足：需要 {{needed}} GB，可用 {{free}} GB",
    reconnecting: "正在重新連線 · {{progress}}",
    downloadComplete: "下載完成！",
    scanningFiles: "正在掃描檔案...",
    verifyFailed: "驗證失敗",
    allFilesOk: "所有檔案正常",
    repairing: "正在修復 {{bad, number}}/{{total, number}} 個檔案...",
    repaired_other: "已修復 {{count, number}} 個檔案"
  },
  l = {
    verifying: "正在驗證 11.31",
    installing: "正在安裝 11.31",
    paused: "已暫停 · {{progress}}",
    preparing: "準備中...",
    openLibrary: "{{title}}。開啟遊戲庫",
    pause: "暫停",
    resume: "繼續",
    cancel: "取消",
    cancelDownload: "取消下載"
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
    download: "開發 Pak：下載",
    skip: "開發 Pak：略過"
  },
  c = {
    install: {
      title: "要取消安裝嗎？",
      body: "確定嗎？已下載完成的檔案會保留在你的電腦上。之後安裝到同一個資料夾時，會從這裡繼續。",
      keep: "繼續安裝",
      confirm: "取消安裝"
    },
    verify: {
      title: "要停止驗證嗎？",
      body: "確定嗎？損壞的檔案將不會被修復，在重新驗證之前，遊戲可能無法啟動。",
      keep: "繼續驗證",
      confirm: "停止驗證"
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
