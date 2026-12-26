const e = {
    primary: {
      fullSeason: "챕터 2 시즌 1"
    },
    card: {
      size: "{{size, number}} GB",
      friends_other: "친구 {{count, number}}명",
      setup: "설정",
      manage: "관리"
    },
    menu: {
      install: "설치",
      installWindowsOnly: "설치 · Windows 전용",
      import: "가져오기",
      verify: "검증",
      verifyWindowsOnly: "검증 · Windows 전용",
      openPath: "경로 열기",
      remove: "제거"
    },
    header: {
      size: "크기",
      friendsPlayed: "플레이한 친구"
    },
    myBuilds: "내 빌드",
    addBuild: "빌드 추가"
  },
  i = {
    title: "Sovereign 설정",
    noteTitle: "참고하세요",
    note: "Sovereign 가져오기는 이 기기에 이미 11.31이 설치되어 있어야 합니다. Sovereign 설치는 새 사본을 다운로드하여 설정합니다.",
    import: "Sovereign 가져오기",
    or: "또는",
    install: "Sovereign 설치",
    continue: "계속"
  },
  n = {
    title: "설치 위치 선택",
    driveName: "{{name}} ({{mountPoint}})",
    localDisk: "로컬 디스크",
    recommended: "권장 (SSD)",
    free: "{{space, number}}GB 사용 가능",
    or: "또는",
    pathPlaceholder: "경로 선택",
    browse: "폴더 찾아보기",
    continue: "계속"
  },
  t = {
    title: "{{name}} 추가",
    titleNew: "새 빌드 추가",
    step: "<step/> / {{total, number}}",
    requirementsTitle: "요구 사항",
    requirements: "Sovereign 라이브러리에 빌드를 추가하려면 선택한 경로에 <bold>FortniteGame</bold>과 <bold>Engine</bold> 폴더가 <italic>모두</italic> 있어야 합니다.",
    pathPlaceholder: "경로 선택",
    browse: "폴더 찾아보기",
    invalidPath: "해당 폴더에 FortniteGame과 Engine이 모두 있지 않습니다.",
    continue: "계속",
    mainImageAlt: "메인",
    addToLibrary: "라이브러리에 추가"
  },
  a = {
    active: "개발 모드 켜짐",
    inactive: "개발 모드"
  },
  o = {
    title: {
      invalidDevice: "유효하지 않은 기기",
      installing: "Sovereign 설치 중",
      verifying: "Sovereign 검증 중",
      updating: "Sovereign 업데이트 중",
      waitingForSpace: "저장 공간 확보 대기 중",
      cancelUpdate: "업데이트 취소",
      starting: "Sovereign 시작 중",
      close: "Sovereign 종료",
      closing: "Sovereign 종료 중",
      cancel: "실행 취소",
      cancelling: "실행 취소 중",
      launch: "Sovereign 실행",
      notSupported: "지원 안 됨",
      setup: "Sovereign 설정"
    },
    desc: {
      windowsOnly: "Windows에서만 사용 가능",
      checkingGameFiles: "게임 파일 확인 중",
      preparing: "실행 준비 중",
      buildInfo: "{{season}} · {{version}}",
      selectBuild: "아래에서 빌드를 선택하세요",
      waitingForSpace: "{{drive}} 여유 공간 {{free}} / {{needed}} GB"
    },
    message: {
      startingDeviceVerification: "기기 인증 시작 중",
      systemRequirementsCollected: "시스템 요구 사항 수집 완료",
      hardwareIdentifiersCollected: "하드웨어 식별자 수집 완료",
      contactingVerificationService: "인증 서비스에 연결 중",
      deviceVerificationCompleted: "기기 인증 완료",
      launchRequestStarted: "실행 요청 시작됨",
      devModeSkippingChecks: "개발 모드: Easy Anti-Cheat 및 PAK 검사 건너뜀",
      buildPathValidated: "빌드 경로 및 실행 파일 확인 완료",
      downloadingLauncherHelper: "Fortnite 런처 도우미 다운로드 중",
      downloadingAntiCheatHelper: "안티치트 도우미 다운로드 중",
      refreshingDevRuntime: "개발용 실행 런타임 갱신 중",
      refreshingRuntime: "실행 런타임 갱신 중",
      checkingVoiceChatRuntime: "음성 채팅 런타임 확인 중",
      checkingAntiCheatFiles: "Easy Anti-Cheat 파일 확인 중",
      antiCheatFilesNotUpdated: "Easy Anti-Cheat 파일이 업데이트되지 않음: {{error}}",
      scanningGameFiles: "게임 파일 스캔 및 검증 중",
      validatingGameFile: "게임 파일 검증 중 {{current, number}} / {{total, number}} ({{file}})",
      gameFilesValidated: "게임 파일 검증 완료",
      antiCheatAlreadyInstalled: "Easy Anti-Cheat 서비스가 이미 설치됨",
      installingAntiCheat: "Easy Anti-Cheat 서비스 설치 중",
      antiCheatSetupCompleted: "Easy Anti-Cheat 설정 완료",
      startingLauncherHelper: "Fortnite 런처 도우미 시작 중",
      requestingLaunchCode: "1회용 실행 코드 요청 중",
      startingGameProcess: "Sovereign 게임 프로세스 시작 중",
      startedSuccessfully: "Sovereign이 성공적으로 시작됨",
      signInFirst: "Fortnite를 실행하기 전에 로그인하세요",
      devModeNotAllowed: "개발 모드는 소유자와 관리자만 사용할 수 있습니다",
      windowsOnly: "Fortnite 실행은 Windows에서만 지원됩니다.",
      connectionTimedOut: "연결 시간이 초과되었습니다. 다시 시도하세요.",
      preparationFailed: "런처 준비를 완료하지 못했습니다. Sovereign을 다시 시작한 후 다시 시도하세요.",
      deviceVerificationTimedOut: "기기 인증이 120초 후 시간 초과되었습니다. 마지막으로 완료된 단계는 launcher.log에 기록되어 있습니다.",
      verificationFailed: "인증에 실패했습니다. 다시 시도하세요.",
      buildPathMissing: "빌드 경로가 존재하지 않습니다: {{path}}",
      gameExecutableMissing: "다음 위치에서 Fortnite 실행 파일을 찾을 수 없습니다: {{path}}",
      launcherHelperMissing: "FortniteLauncher.exe를 찾을 수 없습니다",
      antiCheatInstallerMissing: "EasyAntiCheat 설치 프로그램을 찾을 수 없습니다",
      antiCheatSetupTimedOut: "Easy Anti-Cheat 설정이 120초 후 시간 초과되었습니다",
      missingPak: "필수 PAK가 없습니다: {{file}}",
      updateCancelled: "업데이트가 취소되었습니다",
      checkingDevPak: "개발 Pak 확인 중",
      devPakReady: "개발 Pak이 최신 상태입니다",
      devPakSkipped: "개발 Pak을 건너뛰었습니다",
      devPakMissing: "게시된 개발 Pak이 없습니다"
    }
  },
  r = {
    transfer: "{{downloaded}}GB / {{total}}GB · {{percent}}",
    fetchingManifest: "매니페스트 가져오는 중...",
    startingDownload: "다운로드 시작 중...",
    downloadFailed: "다운로드 실패",
    connectionLost: "연결이 끊겼습니다. 다시 설치하면 이어서 진행됩니다",
    noSpace: "공간 부족: {{needed}} GB 필요, {{free}} GB 남음",
    reconnecting: "다시 연결 중 · {{progress}}",
    downloadComplete: "다운로드 완료!",
    scanningFiles: "파일 스캔 중...",
    verifyFailed: "검증 실패",
    allFilesOk: "모든 파일 정상",
    repairing: "파일 복구 중 {{bad, number}} / {{total, number}}...",
    repaired_other: "파일 {{count, number}}개 복구됨"
  },
  l = {
    verifying: "11.31 검증 중",
    installing: "11.31 설치 중",
    paused: "일시 정지됨 · {{progress}}",
    preparing: "준비 중...",
    openLibrary: "{{title}}. 라이브러리 열기",
    pause: "일시 정지",
    resume: "재개",
    cancel: "취소",
    cancelDownload: "다운로드 취소"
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
    download: "개발 Pak: 다운로드",
    skip: "개발 Pak: 건너뛰기"
  },
  c = {
    install: {
      title: "설치를 취소할까요?",
      body: "정말 취소할까요? 다운로드가 끝난 파일은 PC에 남습니다. 나중에 같은 폴더에 설치하면 이어서 진행됩니다.",
      keep: "계속 설치",
      confirm: "설치 취소"
    },
    verify: {
      title: "검증을 중지할까요?",
      body: "정말 중지할까요? 손상된 파일이 복구되지 않으며, 다시 검증하기 전까지 게임이 실행되지 않을 수 있습니다.",
      keep: "계속 검증",
      confirm: "검증 중지"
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
