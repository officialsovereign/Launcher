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
      manage: "gerenciar"
    },
    menu: {
      install: "Instalar",
      installWindowsOnly: "Instalar · Só Windows",
      import: "Importar",
      verify: "Verificar",
      verifyWindowsOnly: "Verificar · Só Windows",
      openPath: "Abrir local",
      remove: "Remover"
    },
    header: {
      size: "Tamanho",
      friendsPlayed: "Amigos que jogaram"
    },
    myBuilds: "Minhas builds",
    addBuild: "Adicionar uma build"
  },
  a = {
    title: "Configurar o Sovereign",
    noteTitle: "Atenção",
    note: "Importar o Sovereign significa que você já tem uma instalação da 11.31 neste dispositivo. Instalar o Sovereign baixa e configura uma cópia nova para você.",
    import: "Importar o Sovereign",
    or: "ou",
    install: "Instalar o Sovereign",
    continue: "Continuar"
  },
  i = {
    title: "Escolha o local de instalação",
    driveName: "{{name}} ({{mountPoint}})",
    localDisk: "Disco local",
    recommended: "Recomendado (SSD)",
    free: "{{space, number}} GB livres",
    or: "ou",
    pathPlaceholder: "Selecione um local",
    browse: "Procurar uma pasta",
    continue: "Continuar"
  },
  o = {
    title: "Adicionar {{name}}",
    titleNew: "Adicionar uma nova build",
    step: "<step/> de {{total, number}}",
    requirementsTitle: "Requisitos",
    requirements: "Para adicionar uma build à sua biblioteca do Sovereign, o local escolhido precisa conter<italic> as duas</italic> pastas,<bold> FortniteGame</bold> e<bold> Engine</bold>.",
    pathPlaceholder: "Selecione um local",
    browse: "Procurar uma pasta",
    invalidPath: "Essa pasta não contém FortniteGame e Engine.",
    continue: "Continuar",
    mainImageAlt: "Principal",
    addToLibrary: "Adicionar à biblioteca"
  },
  n = {
    active: "Dev ativo",
    inactive: "Modo dev"
  },
  t = {
    title: {
      invalidDevice: "Dispositivo inválido",
      installing: "Instalando o Sovereign",
      verifying: "Verificando o Sovereign",
      updating: "Atualizando o Sovereign",
      waitingForSpace: "Aguardando espaço",
      cancelUpdate: "Cancelar atualização",
      starting: "Iniciando o Sovereign",
      close: "Fechar o Sovereign",
      closing: "Fechando o Sovereign",
      cancel: "Cancelar inicialização",
      cancelling: "Cancelando inicialização",
      launch: "Iniciar o Sovereign",
      notSupported: "Não suportado",
      setup: "Configurar o Sovereign"
    },
    desc: {
      windowsOnly: "Disponível apenas no Windows",
      checkingGameFiles: "Verificando os arquivos do jogo",
      preparing: "Preparando para iniciar",
      buildInfo: "{{season}} · {{version}}",
      selectBuild: "Selecione uma build abaixo",
      waitingForSpace: "{{free}} de {{needed}} GB livres em {{drive}}"
    },
    message: {
      startingDeviceVerification: "Iniciando a verificação do dispositivo",
      systemRequirementsCollected: "Requisitos do sistema coletados",
      hardwareIdentifiersCollected: "Identificadores de hardware coletados",
      contactingVerificationService: "Contatando o serviço de verificação",
      deviceVerificationCompleted: "Verificação do dispositivo concluída",
      launchRequestStarted: "Solicitação de inicialização enviada",
      devModeSkippingChecks: "Modo dev: pulando as verificações de Easy Anti-Cheat e PAK",
      buildPathValidated: "Local da build e executável validados",
      downloadingLauncherHelper: "Baixando o auxiliar do launcher do Fortnite",
      downloadingAntiCheatHelper: "Baixando o auxiliar do anti-cheat",
      refreshingDevRuntime: "Atualizando o runtime de inicialização dev",
      refreshingRuntime: "Atualizando o runtime de inicialização",
      checkingVoiceChatRuntime: "Verificando o runtime do chat de voz",
      checkingAntiCheatFiles: "Verificando os arquivos do Easy Anti-Cheat",
      antiCheatFilesNotUpdated: "Arquivos do Easy Anti-Cheat não atualizados: {{error}}",
      scanningGameFiles: "Escaneando e validando os arquivos do jogo",
      validatingGameFile: "Validando o arquivo do jogo {{current, number}} de {{total, number}} ({{file}})",
      gameFilesValidated: "Validação dos arquivos do jogo concluída",
      antiCheatAlreadyInstalled: "Serviço do Easy Anti-Cheat já instalado",
      installingAntiCheat: "Instalando o serviço do Easy Anti-Cheat",
      antiCheatSetupCompleted: "Configuração do Easy Anti-Cheat concluída",
      startingLauncherHelper: "Iniciando o auxiliar do launcher do Fortnite",
      requestingLaunchCode: "Solicitando o código de inicialização de uso único",
      startingGameProcess: "Iniciando o processo do jogo do Sovereign",
      startedSuccessfully: "Sovereign iniciado com sucesso",
      signInFirst: "Entre na sua conta antes de iniciar o Fortnite",
      devModeNotAllowed: "O modo dev é restrito a donos e administradores",
      windowsOnly: "Só é possível iniciar o Fortnite no Windows.",
      connectionTimedOut: "A conexão expirou. Tente novamente.",
      preparationFailed: "Não foi possível concluir a preparação do launcher. Reinicie o Sovereign e tente novamente.",
      deviceVerificationTimedOut: "A verificação do dispositivo expirou após 120 segundos. A última etapa concluída está registrada em launcher.log.",
      verificationFailed: "Falha na verificação. Tente novamente.",
      buildPathMissing: "O local da build não existe: {{path}}",
      gameExecutableMissing: "Executável do Fortnite não encontrado em {{path}}",
      launcherHelperMissing: "FortniteLauncher.exe não encontrado",
      antiCheatInstallerMissing: "Instalador do EasyAntiCheat não encontrado",
      antiCheatSetupTimedOut: "A configuração do Easy Anti-Cheat expirou após 120 segundos",
      missingPak: "PAK obrigatório ausente: {{file}}",
      updateCancelled: "Atualização cancelada",
      checkingDevPak: "Verificando o pak dev",
      devPakReady: "O pak dev está atualizado",
      devPakSkipped: "Pak dev pulado",
      devPakMissing: "Nenhum pak dev publicado"
    }
  },
  r = {
    transfer: "{{downloaded}} GB / {{total}} GB · {{percent}}",
    fetchingManifest: "Obtendo o manifesto...",
    startingDownload: "Iniciando o download...",
    downloadFailed: "Falha no download",
    connectionLost: "Conexão perdida. Instale novamente para continuar",
    noSpace: "Espaço insuficiente: {{needed}} GB necessários, {{free}} GB livres",
    reconnecting: "Reconectando · {{progress}}",
    downloadComplete: "Download concluído!",
    scanningFiles: "Escaneando arquivos...",
    verifyFailed: "Falha na verificação",
    allFilesOk: "Todos os arquivos OK",
    repairing: "Reparando {{bad, number}} / {{total, number}} arquivos...",
    repaired_one: "{{count, number}} arquivo reparado",
    repaired_many: "{{count, number}} arquivos reparados",
    repaired_other: "{{count, number}} arquivos reparados"
  },
  d = {
    verifying: "Verificando a 11.31",
    installing: "Instalando a 11.31",
    paused: "Pausado · {{progress}}",
    preparing: "Preparando...",
    openLibrary: "{{title}}. Abrir biblioteca",
    pause: "Pausar",
    resume: "Retomar",
    cancel: "Cancelar",
    cancelDownload: "Cancelar download"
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
    download: "Pak dev: baixar",
    skip: "Pak dev: pular"
  },
  c = {
    install: {
      title: "Cancelar a instalação?",
      body: "Tem certeza? Os arquivos já baixados ficam no seu PC. Se instalar depois na mesma pasta, continua de onde parou.",
      keep: "Continuar instalando",
      confirm: "Cancelar instalação"
    },
    verify: {
      title: "Parar a verificação?",
      body: "Tem certeza? Os arquivos corrompidos não serão reparados, e o jogo pode não abrir até você verificar de novo.",
      keep: "Continuar verificando",
      confirm: "Parar"
    }
  },
  u = {
    builds: e,
    setup: a,
    location: i,
    addBuild: o,
    devMode: n,
    launch: t,
    progress: r,
    widget: d,
    staging: s,
    devPak: l,
    cancelDialog: c
  };
export {
  o as addBuild, e as builds, c as cancelDialog, u as
  default, n as devMode, l as devPak, t as launch, i as location, r as progress, a as setup, s as staging, d as widget
};
