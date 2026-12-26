const e = {
    primary: {
      fullSeason: "Capitolo 2 - Stagione 1"
    },
    card: {
      size: "{{size, number}} GB",
      friends_one: "{{count, number}} amico",
      friends_many: "{{count, number}} amici",
      friends_other: "{{count, number}} amici",
      setup: "configura",
      manage: "gestisci"
    },
    menu: {
      install: "Installa",
      installWindowsOnly: "Installa · Solo Windows",
      import: "Importa",
      verify: "Verifica",
      verifyWindowsOnly: "Verifica · Solo Windows",
      openPath: "Apri percorso",
      remove: "Rimuovi"
    },
    header: {
      size: "Dimensioni",
      friendsPlayed: "Amici che hanno giocato"
    },
    myBuilds: "Le mie build",
    addBuild: "Aggiungi una build"
  },
  i = {
    title: "Configura Sovereign",
    noteTitle: "Nota bene",
    note: "Importare Sovereign significa che hai già un'installazione della 11.31 su questo dispositivo. Installare Sovereign scarica e configura una copia nuova per te.",
    import: "Importa Sovereign",
    or: "oppure",
    install: "Installa Sovereign",
    continue: "Continua"
  },
  a = {
    title: "Scegli il percorso di installazione",
    driveName: "{{name}} ({{mountPoint}})",
    localDisk: "Disco locale",
    recommended: "Consigliato (SSD)",
    free: "{{space, number}} GB liberi",
    or: "oppure",
    pathPlaceholder: "Seleziona un percorso",
    browse: "Sfoglia cartelle",
    continue: "Continua"
  },
  n = {
    title: "Aggiungi {{name}}",
    titleNew: "Aggiungi una nuova build",
    step: "<step/> di {{total, number}}",
    requirementsTitle: "Requisiti",
    requirements: "Per aggiungere una build alla tua libreria Sovereign, assicurati che il percorso scelto contenga<italic> entrambe</italic> le cartelle,<bold> FortniteGame</bold> e<bold> Engine</bold>.",
    pathPlaceholder: "Seleziona un percorso",
    browse: "Sfoglia cartelle",
    invalidPath: "Quella cartella non contiene sia FortniteGame che Engine.",
    continue: "Continua",
    mainImageAlt: "Principale",
    addToLibrary: "Aggiungi alla libreria"
  },
  o = {
    active: "Dev attiva",
    inactive: "Modalità dev"
  },
  t = {
    title: {
      invalidDevice: "Dispositivo non valido",
      installing: "Installazione di Sovereign",
      verifying: "Verifica di Sovereign",
      updating: "Aggiornamento di Sovereign",
      waitingForSpace: "In attesa di spazio",
      cancelUpdate: "Annulla aggiornamento",
      starting: "Avvio di Sovereign",
      close: "Chiudi Sovereign",
      closing: "Chiusura di Sovereign",
      cancel: "Annulla avvio",
      cancelling: "Annullamento avvio",
      launch: "Avvia Sovereign",
      notSupported: "Non supportato",
      setup: "Configura Sovereign"
    },
    desc: {
      windowsOnly: "Disponibile solo su Windows",
      checkingGameFiles: "Controllo dei file di gioco",
      preparing: "Preparazione all'avvio",
      buildInfo: "{{season}} · {{version}}",
      selectBuild: "Seleziona una build qui sotto",
      waitingForSpace: "{{free}} GB liberi su {{needed}} GB in {{drive}}"
    },
    message: {
      startingDeviceVerification: "Avvio della verifica del dispositivo",
      systemRequirementsCollected: "Requisiti di sistema raccolti",
      hardwareIdentifiersCollected: "Identificatori hardware raccolti",
      contactingVerificationService: "Connessione al servizio di verifica",
      deviceVerificationCompleted: "Verifica del dispositivo completata",
      launchRequestStarted: "Richiesta di avvio inviata",
      devModeSkippingChecks: "Modalità dev: controlli Easy Anti-Cheat e PAK saltati",
      buildPathValidated: "Percorso della build ed eseguibile convalidati",
      downloadingLauncherHelper: "Download dell'helper del launcher di Fortnite",
      downloadingAntiCheatHelper: "Download dell'helper anti-cheat",
      refreshingDevRuntime: "Aggiornamento del runtime di avvio dev",
      refreshingRuntime: "Aggiornamento del runtime di avvio",
      checkingVoiceChatRuntime: "Controllo del runtime della chat vocale",
      checkingAntiCheatFiles: "Controllo dei file di Easy Anti-Cheat",
      antiCheatFilesNotUpdated: "File di Easy Anti-Cheat non aggiornati: {{error}}",
      scanningGameFiles: "Scansione e convalida dei file di gioco",
      validatingGameFile: "Convalida del file di gioco {{current, number}} di {{total, number}} ({{file}})",
      gameFilesValidated: "Convalida dei file di gioco completata",
      antiCheatAlreadyInstalled: "Servizio Easy Anti-Cheat già installato",
      installingAntiCheat: "Installazione del servizio Easy Anti-Cheat",
      antiCheatSetupCompleted: "Configurazione di Easy Anti-Cheat completata",
      startingLauncherHelper: "Avvio dell'helper del launcher di Fortnite",
      requestingLaunchCode: "Richiesta del codice di avvio monouso",
      startingGameProcess: "Avvio del processo di gioco di Sovereign",
      startedSuccessfully: "Sovereign avviato correttamente",
      signInFirst: "Accedi prima di avviare Fortnite",
      devModeNotAllowed: "La modalità dev è riservata a proprietari e amministratori",
      windowsOnly: "L'avvio di Fortnite è supportato solo su Windows.",
      connectionTimedOut: "Connessione scaduta. Riprova.",
      preparationFailed: "Impossibile completare la preparazione del launcher. Riavvia Sovereign e riprova.",
      deviceVerificationTimedOut: "La verifica del dispositivo è scaduta dopo 120 secondi. L'ultimo passaggio completato è registrato in launcher.log.",
      verificationFailed: "Verifica non riuscita. Riprova.",
      buildPathMissing: "Il percorso della build non esiste: {{path}}",
      gameExecutableMissing: "Eseguibile di Fortnite non trovato in {{path}}",
      launcherHelperMissing: "FortniteLauncher.exe non trovato",
      antiCheatInstallerMissing: "Programma di installazione di EasyAntiCheat non trovato",
      antiCheatSetupTimedOut: "La configurazione di Easy Anti-Cheat è scaduta dopo 120 secondi",
      missingPak: "PAK richiesto mancante: {{file}}",
      updateCancelled: "Aggiornamento annullato",
      checkingDevPak: "Controllo del pak dev",
      devPakReady: "Il pak dev è aggiornato",
      devPakSkipped: "Pak dev saltato",
      devPakMissing: "Nessun pak dev pubblicato"
    }
  },
  l = {
    transfer: "{{downloaded}} GB / {{total}} GB · {{percent}}",
    fetchingManifest: "Recupero del manifest...",
    startingDownload: "Avvio del download...",
    downloadFailed: "Download non riuscito",
    connectionLost: "Connessione persa. Installa di nuovo per continuare",
    noSpace: "Spazio insufficiente: servono {{needed}} GB, liberi {{free}} GB",
    reconnecting: "Riconnessione · {{progress}}",
    downloadComplete: "Download completato!",
    scanningFiles: "Scansione dei file...",
    verifyFailed: "Verifica non riuscita",
    allFilesOk: "Tutti i file sono a posto",
    repairing: "Riparazione di {{bad, number}} / {{total, number}} file...",
    repaired_one: "{{count, number}} file riparato",
    repaired_many: "{{count, number}} file riparati",
    repaired_other: "{{count, number}} file riparati"
  },
  r = {
    verifying: "Verifica della 11.31",
    installing: "Installazione della 11.31",
    paused: "In pausa · {{progress}}",
    preparing: "Preparazione...",
    openLibrary: "{{title}}. Apri la libreria",
    pause: "Pausa",
    resume: "Riprendi",
    cancel: "Annulla",
    cancelDownload: "Annulla download"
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
    download: "Pak dev: scarica",
    skip: "Pak dev: salta"
  },
  c = {
    install: {
      title: "Annullare l'installazione?",
      body: "Confermi? I file già scaricati restano sul tuo PC. Se installi più tardi nella stessa cartella, si riprende da lì.",
      keep: "Continua",
      confirm: "Annulla installazione"
    },
    verify: {
      title: "Interrompere la verifica?",
      body: "Confermi? I file danneggiati non verranno riparati e il gioco potrebbe non avviarsi finché non ripeti la verifica.",
      keep: "Continua",
      confirm: "Interrompi"
    }
  },
  g = {
    builds: e,
    setup: i,
    location: a,
    addBuild: n,
    devMode: o,
    launch: t,
    progress: l,
    widget: r,
    staging: s,
    devPak: d,
    cancelDialog: c
  };
export {
  n as addBuild, e as builds, c as cancelDialog, g as
  default, o as devMode, d as devPak, t as launch, a as location, l as progress, i as setup, s as staging, r as widget
};
