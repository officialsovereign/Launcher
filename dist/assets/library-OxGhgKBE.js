const e = {
    primary: {
      fullSeason: "Capítulo 2 - Temporada 1"
    },
    card: {
      size: "{{size, number}} GB",
      friends_one: "{{count, number}} amigo",
      friends_many: "{{count, number}} amigos",
      friends_other: "{{count, number}} amigos",
      setup: "configurar",
      manage: "gestionar"
    },
    menu: {
      install: "Instalar",
      installWindowsOnly: "Instalar · Solo Windows",
      import: "Importar",
      verify: "Verificar",
      verifyWindowsOnly: "Verificar · Solo Windows",
      openPath: "Abrir ruta",
      remove: "Quitar"
    },
    header: {
      size: "Tamaño",
      friendsPlayed: "Amigos que han jugado"
    },
    myBuilds: "Mis versiones",
    addBuild: "Añadir una versión"
  },
  a = {
    title: "Configurar Sovereign",
    noteTitle: "Ten en cuenta",
    note: "Importar Sovereign significa que ya tienes una instalación de la 11.31 en este dispositivo. Instalar Sovereign descarga y prepara una copia nueva por ti.",
    import: "Importar Sovereign",
    or: "o",
    install: "Instalar Sovereign",
    continue: "Continuar"
  },
  i = {
    title: "Elige la ubicación de instalación",
    driveName: "{{name}} ({{mountPoint}})",
    localDisk: "Disco local",
    recommended: "Recomendado (SSD)",
    free: "{{space, number}} GB libres",
    or: "o",
    pathPlaceholder: "Selecciona una ruta",
    browse: "Buscar una carpeta",
    continue: "Continuar"
  },
  n = {
    title: "Añadir {{name}}",
    titleNew: "Añadir una versión nueva",
    step: "<step/> de {{total, number}}",
    requirementsTitle: "Requisitos",
    requirements: "Para añadir una versión a tu biblioteca de Sovereign, asegúrate de que la ruta elegida contiene<italic> ambas</italic> carpetas:<bold> FortniteGame</bold> y<bold> Engine</bold>.",
    pathPlaceholder: "Selecciona una ruta",
    browse: "Buscar una carpeta",
    invalidPath: "Esa carpeta no contiene FortniteGame y Engine a la vez.",
    continue: "Continuar",
    mainImageAlt: "Principal",
    addToLibrary: "Añadir a la biblioteca"
  },
  o = {
    active: "Dev activo",
    inactive: "Modo dev"
  },
  t = {
    title: {
      invalidDevice: "Dispositivo no válido",
      installing: "Instalando Sovereign",
      verifying: "Verificando Sovereign",
      updating: "Actualizando Sovereign",
      waitingForSpace: "Esperando espacio",
      cancelUpdate: "Cancelar actualización",
      starting: "Iniciando Sovereign",
      close: "Cerrar Sovereign",
      closing: "Cerrando Sovereign",
      cancel: "Cancelar inicio",
      cancelling: "Cancelando inicio",
      launch: "Jugar a Sovereign",
      notSupported: "No compatible",
      setup: "Configurar Sovereign"
    },
    desc: {
      windowsOnly: "Solo disponible en Windows",
      checkingGameFiles: "Comprobando archivos del juego",
      preparing: "Preparando el inicio",
      buildInfo: "{{season}} · {{version}}",
      selectBuild: "Selecciona una versión abajo",
      waitingForSpace: "{{free}} de {{needed}} GB libres en {{drive}}"
    },
    message: {
      startingDeviceVerification: "Iniciando la verificación del dispositivo",
      systemRequirementsCollected: "Requisitos del sistema recopilados",
      hardwareIdentifiersCollected: "Identificadores de hardware recopilados",
      contactingVerificationService: "Contactando con el servicio de verificación",
      deviceVerificationCompleted: "Verificación del dispositivo completada",
      launchRequestStarted: "Solicitud de inicio en curso",
      devModeSkippingChecks: "Modo dev: omitiendo las comprobaciones de Easy Anti-Cheat y PAK",
      buildPathValidated: "Ruta de la versión y ejecutable validados",
      downloadingLauncherHelper: "Descargando el asistente del launcher de Fortnite",
      downloadingAntiCheatHelper: "Descargando el asistente antitrampas",
      refreshingDevRuntime: "Actualizando el entorno de inicio dev",
      refreshingRuntime: "Actualizando el entorno de inicio",
      checkingVoiceChatRuntime: "Comprobando el entorno del chat de voz",
      checkingAntiCheatFiles: "Comprobando los archivos de Easy Anti-Cheat",
      antiCheatFilesNotUpdated: "No se han actualizado los archivos de Easy Anti-Cheat: {{error}}",
      scanningGameFiles: "Analizando y validando los archivos del juego",
      validatingGameFile: "Validando archivo del juego {{current, number}} de {{total, number}} ({{file}})",
      gameFilesValidated: "Validación de los archivos del juego completada",
      antiCheatAlreadyInstalled: "El servicio Easy Anti-Cheat ya está instalado",
      installingAntiCheat: "Instalando el servicio Easy Anti-Cheat",
      antiCheatSetupCompleted: "Configuración de Easy Anti-Cheat completada",
      startingLauncherHelper: "Iniciando el asistente del launcher de Fortnite",
      requestingLaunchCode: "Solicitando un código de inicio de un solo uso",
      startingGameProcess: "Iniciando el proceso del juego de Sovereign",
      startedSuccessfully: "Sovereign se ha iniciado correctamente",
      signInFirst: "Inicia sesión antes de abrir Fortnite",
      devModeNotAllowed: "El modo dev está limitado a propietarios y administradores",
      windowsOnly: "Solo se puede iniciar Fortnite en Windows.",
      connectionTimedOut: "Se ha agotado el tiempo de conexión. Inténtalo de nuevo.",
      preparationFailed: "No se ha podido completar la preparación del launcher. Reinicia Sovereign e inténtalo de nuevo.",
      deviceVerificationTimedOut: "La verificación del dispositivo ha superado el tiempo límite de 120 segundos. El último paso completado se ha registrado en launcher.log.",
      verificationFailed: "La verificación ha fallado. Inténtalo de nuevo.",
      buildPathMissing: "La ruta de la versión no existe: {{path}}",
      gameExecutableMissing: "No se ha encontrado el ejecutable de Fortnite en {{path}}",
      launcherHelperMissing: "No se ha encontrado FortniteLauncher.exe",
      antiCheatInstallerMissing: "No se ha encontrado el instalador de EasyAntiCheat",
      antiCheatSetupTimedOut: "La configuración de Easy Anti-Cheat ha superado el tiempo límite de 120 segundos",
      missingPak: "Falta un PAK necesario: {{file}}",
      updateCancelled: "Actualización cancelada",
      checkingDevPak: "Comprobando el pak dev",
      devPakReady: "El pak dev está actualizado",
      devPakSkipped: "Pak dev omitido",
      devPakMissing: "No hay ningún pak dev publicado"
    }
  },
  r = {
    transfer: "{{downloaded}} GB / {{total}} GB · {{percent}}",
    fetchingManifest: "Obteniendo el manifiesto...",
    startingDownload: "Iniciando la descarga...",
    downloadFailed: "La descarga ha fallado",
    connectionLost: "Conexión perdida. Vuelve a instalar para continuar",
    noSpace: "Espacio insuficiente: se necesitan {{needed}} GB, hay {{free}} GB libres",
    reconnecting: "Reconectando · {{progress}}",
    downloadComplete: "¡Descarga completada!",
    scanningFiles: "Analizando archivos...",
    verifyFailed: "La verificación ha fallado",
    allFilesOk: "Todos los archivos están bien",
    repairing: "Reparando {{bad, number}} / {{total, number}} archivos...",
    repaired_one: "{{count, number}} archivo reparado",
    repaired_many: "{{count, number}} archivos reparados",
    repaired_other: "{{count, number}} archivos reparados"
  },
  d = {
    verifying: "Verificando la 11.31",
    installing: "Instalando la 11.31",
    paused: "En pausa · {{progress}}",
    preparing: "Preparando...",
    openLibrary: "{{title}}. Abrir la biblioteca",
    pause: "Pausar",
    resume: "Reanudar",
    cancel: "Cancelar",
    cancelDownload: "Cancelar la descarga"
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
  l = {
    download: "Pak dev: Descargar",
    skip: "Pak dev: Omitir"
  },
  c = {
    install: {
      title: "¿Cancelar la instalación?",
      body: "¿Seguro? Los archivos ya descargados se quedan en tu PC. Si instalas más tarde en la misma carpeta, continuará desde ahí.",
      keep: "Seguir instalando",
      confirm: "Cancelar instalación"
    },
    verify: {
      title: "¿Detener la verificación?",
      body: "¿Seguro? Los archivos dañados no se repararán y puede que el juego no arranque hasta que vuelvas a verificar.",
      keep: "Seguir verificando",
      confirm: "Detener"
    }
  },
  u = {
    builds: e,
    setup: a,
    location: i,
    addBuild: n,
    devMode: o,
    launch: t,
    progress: r,
    widget: d,
    staging: s,
    devPak: l,
    cancelDialog: c
  };
export {
  n as addBuild, e as builds, c as cancelDialog, u as
  default, o as devMode, l as devPak, t as launch, i as location, r as progress, a as setup, s as staging, d as widget
};
