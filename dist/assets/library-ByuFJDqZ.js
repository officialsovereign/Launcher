const e = {
    primary: {
      fullSeason: "Глава 2, сезон 1"
    },
    card: {
      size: "{{size, number}} ГБ",
      friends_one: "{{count, number}} друг",
      friends_few: "{{count, number}} друга",
      friends_many: "{{count, number}} друзей",
      friends_other: "{{count, number}} друга",
      setup: "настроить",
      manage: "управление"
    },
    menu: {
      install: "Установить",
      installWindowsOnly: "Установить · только Windows",
      import: "Импорт",
      verify: "Проверить",
      verifyWindowsOnly: "Проверить · только Windows",
      openPath: "Открыть папку",
      remove: "Удалить"
    },
    header: {
      size: "Размер",
      friendsPlayed: "Играли друзья"
    },
    myBuilds: "Мои версии",
    addBuild: "Добавить версию"
  },
  i = {
    title: "Настройка Sovereign",
    noteTitle: "Обратите внимание",
    note: "Импорт Sovereign означает, что на этом устройстве уже установлена версия 11.31. При установке Sovereign будет загружена и настроена новая копия.",
    import: "Импортировать Sovereign",
    or: "или",
    install: "Установить Sovereign",
    continue: "Продолжить"
  },
  n = {
    title: "Выберите место установки",
    driveName: "{{name}} ({{mountPoint}})",
    localDisk: "Локальный диск",
    recommended: "Рекомендуется (SSD)",
    free: "Свободно {{space, number}} ГБ",
    or: "или",
    pathPlaceholder: "Выберите путь",
    browse: "Выбрать папку",
    continue: "Продолжить"
  },
  t = {
    title: "Добавить {{name}}",
    titleNew: "Добавить новую версию",
    step: "<step/> из {{total, number}}",
    requirementsTitle: "Требования",
    requirements: "Чтобы добавить версию в библиотеку Sovereign, убедитесь, что выбранный путь содержит<italic> обе</italic> папки:<bold> FortniteGame</bold> и<bold> Engine</bold>.",
    pathPlaceholder: "Выберите путь",
    browse: "Выбрать папку",
    invalidPath: "В этой папке нет одновременно FortniteGame и Engine.",
    continue: "Продолжить",
    mainImageAlt: "Главное",
    addToLibrary: "Добавить в библиотеку"
  },
  a = {
    active: "Dev активен",
    inactive: "Режим dev"
  },
  o = {
    title: {
      invalidDevice: "Недопустимое устройство",
      installing: "Установка Sovereign",
      verifying: "Проверка Sovereign",
      updating: "Обновление Sovereign",
      waitingForSpace: "Ожидание места",
      cancelUpdate: "Отменить обновление",
      starting: "Запуск Sovereign",
      close: "Закрыть Sovereign",
      closing: "Закрытие Sovereign",
      cancel: "Отменить запуск",
      cancelling: "Отмена запуска",
      launch: "Запустить Sovereign",
      notSupported: "Не поддерживается",
      setup: "Настроить Sovereign"
    },
    desc: {
      windowsOnly: "Доступно только в Windows",
      checkingGameFiles: "Проверка файлов игры",
      preparing: "Подготовка к запуску",
      buildInfo: "{{season}} · {{version}}",
      selectBuild: "Выберите версию ниже",
      waitingForSpace: "Свободно {{free}} из {{needed}} ГБ на {{drive}}"
    },
    message: {
      startingDeviceVerification: "Запуск проверки устройства",
      systemRequirementsCollected: "Системные требования собраны",
      hardwareIdentifiersCollected: "Идентификаторы оборудования собраны",
      contactingVerificationService: "Подключение к службе проверки",
      deviceVerificationCompleted: "Проверка устройства завершена",
      launchRequestStarted: "Запрос на запуск отправлен",
      devModeSkippingChecks: "Режим dev: проверки Easy Anti-Cheat и PAK пропущены",
      buildPathValidated: "Путь к версии и исполняемый файл проверены",
      downloadingLauncherHelper: "Загрузка вспомогательного модуля лаунчера Fortnite",
      downloadingAntiCheatHelper: "Загрузка вспомогательного модуля античита",
      refreshingDevRuntime: "Обновление среды запуска (dev)",
      refreshingRuntime: "Обновление среды запуска",
      checkingVoiceChatRuntime: "Проверка компонентов голосового чата",
      checkingAntiCheatFiles: "Проверка файлов Easy Anti-Cheat",
      antiCheatFilesNotUpdated: "Файлы Easy Anti-Cheat не обновлены: {{error}}",
      scanningGameFiles: "Сканирование и проверка файлов игры",
      validatingGameFile: "Проверка файла игры {{current, number}} из {{total, number}} ({{file}})",
      gameFilesValidated: "Проверка файлов игры завершена",
      antiCheatAlreadyInstalled: "Служба Easy Anti-Cheat уже установлена",
      installingAntiCheat: "Установка службы Easy Anti-Cheat",
      antiCheatSetupCompleted: "Настройка Easy Anti-Cheat завершена",
      startingLauncherHelper: "Запуск вспомогательного модуля лаунчера Fortnite",
      requestingLaunchCode: "Запрос одноразового кода запуска",
      startingGameProcess: "Запуск игрового процесса Sovereign",
      startedSuccessfully: "Sovereign успешно запущен",
      signInFirst: "Войдите в аккаунт перед запуском Fortnite",
      devModeNotAllowed: "Режим dev доступен только владельцам и администраторам",
      windowsOnly: "Запуск Fortnite поддерживается только в Windows.",
      connectionTimedOut: "Время ожидания подключения истекло. Повторите попытку.",
      preparationFailed: "Не удалось подготовить лаунчер. Перезапустите Sovereign и повторите попытку.",
      deviceVerificationTimedOut: "Проверка устройства не завершилась за 120 секунд. Последний выполненный шаг записан в launcher.log.",
      verificationFailed: "Проверка не пройдена. Повторите попытку.",
      buildPathMissing: "Путь к версии не существует: {{path}}",
      gameExecutableMissing: "Исполняемый файл Fortnite не найден: {{path}}",
      launcherHelperMissing: "FortniteLauncher.exe не найден",
      antiCheatInstallerMissing: "Установщик EasyAntiCheat не найден",
      antiCheatSetupTimedOut: "Настройка Easy Anti-Cheat не завершилась за 120 секунд",
      missingPak: "Отсутствует обязательный PAK-файл: {{file}}",
      updateCancelled: "Обновление отменено",
      checkingDevPak: "Проверка dev-пака",
      devPakReady: "Dev-пак актуален",
      devPakSkipped: "Dev-пак пропущен",
      devPakMissing: "Dev-пак не опубликован"
    }
  },
  r = {
    transfer: "{{downloaded}} ГБ / {{total}} ГБ · {{percent}}",
    fetchingManifest: "Получение манифеста...",
    startingDownload: "Начало загрузки...",
    downloadFailed: "Ошибка загрузки",
    connectionLost: "Соединение потеряно. Запустите установку снова, чтобы продолжить",
    noSpace: "Недостаточно места: нужно {{needed}} ГБ, свободно {{free}} ГБ",
    reconnecting: "Переподключение · {{progress}}",
    downloadComplete: "Загрузка завершена!",
    scanningFiles: "Сканирование файлов...",
    verifyFailed: "Ошибка проверки",
    allFilesOk: "Все файлы в порядке",
    repairing: "Восстановление файлов: {{bad, number}} / {{total, number}}...",
    repaired_one: "Восстановлен {{count, number}} файл",
    repaired_few: "Восстановлено {{count, number}} файла",
    repaired_many: "Восстановлено {{count, number}} файлов",
    repaired_other: "Восстановлено {{count, number}} файла"
  },
  l = {
    verifying: "Проверка 11.31",
    installing: "Установка 11.31",
    paused: "Пауза · {{progress}}",
    preparing: "Подготовка...",
    openLibrary: "{{title}}. Открыть библиотеку",
    pause: "Пауза",
    resume: "Продолжить",
    cancel: "Отмена",
    cancelDownload: "Отменить загрузку"
  },
  d = {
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
  s = {
    download: "Dev-пак: скачать",
    skip: "Dev-пак: пропустить"
  },
  c = {
    install: {
      title: "Отменить установку?",
      body: "Вы уверены? Полностью скачанные файлы останутся на вашем ПК. Если позже установить в ту же папку, загрузка продолжится с этого места.",
      keep: "Продолжить",
      confirm: "Отменить установку"
    },
    verify: {
      title: "Остановить проверку?",
      body: "Вы уверены? Повреждённые файлы не будут исправлены, и игра может не запуститься до повторной проверки.",
      keep: "Продолжить",
      confirm: "Остановить"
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
    staging: d,
    devPak: s,
    cancelDialog: c
  };
export {
  t as addBuild, e as builds, c as cancelDialog, g as
  default, a as devMode, s as devPak, o as launch, n as location, r as progress, i as setup, d as staging, l as widget
};
