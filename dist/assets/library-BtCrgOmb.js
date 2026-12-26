const e = {
    primary: {
      fullSeason: "第 2 章 第 1 赛季"
    },
    card: {
      size: "{{size, number}} GB",
      friends_other: "{{count, number}} 位好友",
      setup: "设置",
      manage: "管理"
    },
    menu: {
      install: "安装",
      installWindowsOnly: "安装 · 仅限 Windows",
      import: "导入",
      verify: "验证",
      verifyWindowsOnly: "验证 · 仅限 Windows",
      openPath: "打开路径",
      remove: "移除"
    },
    header: {
      size: "大小",
      friendsPlayed: "玩过的好友"
    },
    myBuilds: "我的版本",
    addBuild: "添加版本"
  },
  i = {
    title: "设置 Sovereign",
    noteTitle: "请注意",
    note: "导入 Sovereign 表示此设备上已安装 11.31。安装 Sovereign 则会为你下载并配置一份全新的副本。",
    import: "导入 Sovereign",
    or: "或",
    install: "安装 Sovereign",
    continue: "继续"
  },
  n = {
    title: "选择安装位置",
    driveName: "{{name}} ({{mountPoint}})",
    localDisk: "本地磁盘",
    recommended: "推荐 (SSD)",
    free: "可用 {{space, number}}GB",
    or: "或",
    pathPlaceholder: "选择路径",
    browse: "浏览文件夹",
    continue: "继续"
  },
  t = {
    title: "添加{{name}}",
    titleNew: "添加新版本",
    step: "<step/> / {{total, number}}",
    requirementsTitle: "要求",
    requirements: "要将版本添加到 Sovereign 游戏库，请确保所选路径中<italic>同时</italic>包含<bold>FortniteGame</bold>和<bold>Engine</bold>两个文件夹。",
    pathPlaceholder: "选择路径",
    browse: "浏览文件夹",
    invalidPath: "该文件夹未同时包含 FortniteGame 和 Engine。",
    continue: "继续",
    mainImageAlt: "主图",
    addToLibrary: "添加到游戏库"
  },
  a = {
    active: "开发模式已开启",
    inactive: "开发模式"
  },
  o = {
    title: {
      invalidDevice: "设备无效",
      installing: "正在安装 Sovereign",
      verifying: "正在验证 Sovereign",
      updating: "正在更新 Sovereign",
      waitingForSpace: "正在等待空间",
      cancelUpdate: "取消更新",
      starting: "正在启动 Sovereign",
      close: "关闭 Sovereign",
      closing: "正在关闭 Sovereign",
      cancel: "取消启动",
      cancelling: "正在取消启动",
      launch: "启动 Sovereign",
      notSupported: "不支持",
      setup: "设置 Sovereign"
    },
    desc: {
      windowsOnly: "仅限 Windows",
      checkingGameFiles: "正在检查游戏文件",
      preparing: "正在准备启动",
      buildInfo: "{{season}} · {{version}}",
      selectBuild: "请在下方选择一个版本",
      waitingForSpace: "{{drive}} 可用 {{free}} / {{needed}} GB"
    },
    message: {
      startingDeviceVerification: "正在开始设备验证",
      systemRequirementsCollected: "已收集系统要求信息",
      hardwareIdentifiersCollected: "已收集硬件标识",
      contactingVerificationService: "正在连接验证服务",
      deviceVerificationCompleted: "设备验证完成",
      launchRequestStarted: "已发起启动请求",
      devModeSkippingChecks: "开发模式：跳过 Easy Anti-Cheat 和 PAK 检查",
      buildPathValidated: "版本路径和可执行文件已验证",
      downloadingLauncherHelper: "正在下载 Fortnite 启动辅助程序",
      downloadingAntiCheatHelper: "正在下载反作弊辅助程序",
      refreshingDevRuntime: "正在刷新开发启动运行时",
      refreshingRuntime: "正在刷新启动运行时",
      checkingVoiceChatRuntime: "正在检查语音聊天运行时",
      checkingAntiCheatFiles: "正在检查 Easy Anti-Cheat 文件",
      antiCheatFilesNotUpdated: "Easy Anti-Cheat 文件未更新：{{error}}",
      scanningGameFiles: "正在扫描并验证游戏文件",
      validatingGameFile: "正在验证游戏文件 {{current, number}}/{{total, number}}（{{file}}）",
      gameFilesValidated: "游戏文件验证完成",
      antiCheatAlreadyInstalled: "Easy Anti-Cheat 服务已安装",
      installingAntiCheat: "正在安装 Easy Anti-Cheat 服务",
      antiCheatSetupCompleted: "Easy Anti-Cheat 设置完成",
      startingLauncherHelper: "正在启动 Fortnite 启动辅助程序",
      requestingLaunchCode: "正在请求一次性启动码",
      startingGameProcess: "正在启动 Sovereign 游戏进程",
      startedSuccessfully: "Sovereign 已成功启动",
      signInFirst: "启动 Fortnite 前请先登录",
      devModeNotAllowed: "开发模式仅限所有者和管理员使用",
      windowsOnly: "仅支持在 Windows 上启动 Fortnite。",
      connectionTimedOut: "连接超时。请重试。",
      preparationFailed: "启动器准备未能完成。请重启 Sovereign 后重试。",
      deviceVerificationTimedOut: "设备验证在 120 秒后超时。最后完成的步骤已记录在 launcher.log 中。",
      verificationFailed: "验证失败。请重试。",
      buildPathMissing: "版本路径不存在：{{path}}",
      gameExecutableMissing: "在 {{path}} 未找到 Fortnite 可执行文件",
      launcherHelperMissing: "未找到 FortniteLauncher.exe",
      antiCheatInstallerMissing: "未找到 EasyAntiCheat 安装程序",
      antiCheatSetupTimedOut: "Easy Anti-Cheat 设置在 120 秒后超时",
      missingPak: "缺少必需的 PAK：{{file}}",
      updateCancelled: "更新已取消",
      checkingDevPak: "正在检查开发 Pak",
      devPakReady: "开发 Pak 已是最新",
      devPakSkipped: "已跳过开发 Pak",
      devPakMissing: "没有已发布的开发 Pak"
    }
  },
  r = {
    transfer: "{{downloaded}}GB / {{total}}GB · {{percent}}",
    fetchingManifest: "正在获取清单...",
    startingDownload: "正在开始下载...",
    downloadFailed: "下载失败",
    connectionLost: "连接已断开。重新安装即可继续",
    noSpace: "空间不足：需要 {{needed}} GB，可用 {{free}} GB",
    reconnecting: "正在重新连接 · {{progress}}",
    downloadComplete: "下载完成！",
    scanningFiles: "正在扫描文件...",
    verifyFailed: "验证失败",
    allFilesOk: "所有文件正常",
    repairing: "正在修复 {{bad, number}}/{{total, number}} 个文件...",
    repaired_other: "已修复 {{count, number}} 个文件"
  },
  l = {
    verifying: "正在验证 11.31",
    installing: "正在安装 11.31",
    paused: "已暂停 · {{progress}}",
    preparing: "准备中...",
    openLibrary: "{{title}}。打开游戏库",
    pause: "暂停",
    resume: "继续",
    cancel: "取消",
    cancelDownload: "取消下载"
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
    download: "开发 Pak：下载",
    skip: "开发 Pak：跳过"
  },
  c = {
    install: {
      title: "要取消安装吗？",
      body: "确定吗？已下载完成的文件会保留在你的电脑上。以后安装到同一文件夹时，会从这里继续。",
      keep: "继续安装",
      confirm: "取消安装"
    },
    verify: {
      title: "要停止验证吗？",
      body: "确定吗？损坏的文件将不会被修复，在重新验证之前，游戏可能无法启动。",
      keep: "继续验证",
      confirm: "停止验证"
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
