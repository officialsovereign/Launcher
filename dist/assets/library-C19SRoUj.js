const e = {
    primary: {
      fullSeason: "Kapitel 2 – Saison 1"
    },
    card: {
      size: "{{size, number}} GB",
      friends_one: "{{count, number}} Freund",
      friends_other: "{{count, number}} Freunde",
      setup: "Einrichten",
      manage: "Verwalten"
    },
    menu: {
      install: "Installieren",
      installWindowsOnly: "Installieren · nur Windows",
      import: "Importieren",
      verify: "Überprüfen",
      verifyWindowsOnly: "Überprüfen · nur Windows",
      openPath: "Pfad öffnen",
      remove: "Entfernen"
    },
    header: {
      size: "Größe",
      friendsPlayed: "Gespielt von Freunden"
    },
    myBuilds: "Meine Builds",
    addBuild: "Build hinzufügen"
  },
  n = {
    title: "Sovereign einrichten",
    noteTitle: "Bitte beachte",
    note: "Beim Importieren von Sovereign wird vorausgesetzt, dass 11.31 bereits auf diesem Gerät installiert ist. Beim Installieren wird eine neue Kopie für dich heruntergeladen und eingerichtet.",
    import: "Sovereign importieren",
    or: "oder",
    install: "Sovereign installieren",
    continue: "Weiter"
  },
  i = {
    title: "Installationsort wählen",
    driveName: "{{name}} ({{mountPoint}})",
    localDisk: "Lokaler Datenträger",
    recommended: "Empfohlen (SSD)",
    free: "{{space, number}} GB frei",
    or: "oder",
    pathPlaceholder: "Pfad auswählen",
    browse: "Ordner durchsuchen",
    continue: "Weiter"
  },
  t = {
    title: "{{name}} hinzufügen",
    titleNew: "Neuen Build hinzufügen",
    step: "<step/> von {{total, number}}",
    requirementsTitle: "Voraussetzungen",
    requirements: "Um einen Build zu deiner Sovereign-Bibliothek hinzuzufügen, muss der gewählte Pfad<italic> beide</italic> Ordner enthalten:<bold> FortniteGame</bold> und<bold> Engine</bold>.",
    pathPlaceholder: "Pfad auswählen",
    browse: "Ordner durchsuchen",
    invalidPath: "Dieser Ordner enthält nicht sowohl FortniteGame als auch Engine.",
    continue: "Weiter",
    mainImageAlt: "Hauptbild",
    addToLibrary: "Zur Bibliothek hinzufügen"
  },
  r = {
    active: "Dev aktiv",
    inactive: "Dev-Modus"
  },
  a = {
    title: {
      invalidDevice: "Ungültiges Gerät",
      installing: "Sovereign wird installiert",
      verifying: "Sovereign wird überprüft",
      updating: "Sovereign wird aktualisiert",
      waitingForSpace: "Warte auf Speicherplatz",
      cancelUpdate: "Update abbrechen",
      starting: "Sovereign wird gestartet",
      close: "Sovereign schließen",
      closing: "Sovereign wird geschlossen",
      cancel: "Start abbrechen",
      cancelling: "Start wird abgebrochen",
      launch: "Sovereign starten",
      notSupported: "Nicht unterstützt",
      setup: "Sovereign einrichten"
    },
    desc: {
      windowsOnly: "Nur unter Windows verfügbar",
      checkingGameFiles: "Spieldateien werden geprüft",
      preparing: "Start wird vorbereitet",
      buildInfo: "{{season}} · {{version}}",
      selectBuild: "Wähle unten einen Build aus",
      waitingForSpace: "{{free}} von {{needed}} GB frei auf {{drive}}"
    },
    message: {
      startingDeviceVerification: "Geräteverifizierung wird gestartet",
      systemRequirementsCollected: "Systemanforderungen erfasst",
      hardwareIdentifiersCollected: "Hardwarekennungen erfasst",
      contactingVerificationService: "Verifizierungsdienst wird kontaktiert",
      deviceVerificationCompleted: "Geräteverifizierung abgeschlossen",
      launchRequestStarted: "Startanfrage gesendet",
      devModeSkippingChecks: "Dev-Modus: Easy Anti-Cheat- und PAK-Prüfungen werden übersprungen",
      buildPathValidated: "Build-Pfad und ausführbare Datei überprüft",
      downloadingLauncherHelper: "Fortnite-Launcher-Hilfsprogramm wird heruntergeladen",
      downloadingAntiCheatHelper: "Anti-Cheat-Hilfsprogramm wird heruntergeladen",
      refreshingDevRuntime: "Dev-Startumgebung wird aktualisiert",
      refreshingRuntime: "Startumgebung wird aktualisiert",
      checkingVoiceChatRuntime: "Sprachchat-Komponenten werden geprüft",
      checkingAntiCheatFiles: "Easy Anti-Cheat-Dateien werden geprüft",
      antiCheatFilesNotUpdated: "Easy Anti-Cheat-Dateien nicht aktualisiert: {{error}}",
      scanningGameFiles: "Spieldateien werden gescannt und überprüft",
      validatingGameFile: "Spieldatei {{current, number}} von {{total, number}} wird überprüft ({{file}})",
      gameFilesValidated: "Überprüfung der Spieldateien abgeschlossen",
      antiCheatAlreadyInstalled: "Easy Anti-Cheat-Dienst bereits installiert",
      installingAntiCheat: "Easy Anti-Cheat-Dienst wird installiert",
      antiCheatSetupCompleted: "Einrichtung von Easy Anti-Cheat abgeschlossen",
      startingLauncherHelper: "Fortnite-Launcher-Hilfsprogramm wird gestartet",
      requestingLaunchCode: "Einmaliger Startcode wird angefordert",
      startingGameProcess: "Spielprozess von Sovereign wird gestartet",
      startedSuccessfully: "Sovereign wurde erfolgreich gestartet",
      signInFirst: "Melde dich an, bevor du Fortnite startest",
      devModeNotAllowed: "Der Dev-Modus ist nur für Owner und Admins verfügbar",
      windowsOnly: "Fortnite kann nur unter Windows gestartet werden.",
      connectionTimedOut: "Zeitüberschreitung der Verbindung. Bitte versuche es erneut.",
      preparationFailed: "Die Vorbereitung des Launchers konnte nicht abgeschlossen werden. Bitte starte Sovereign neu und versuche es erneut.",
      deviceVerificationTimedOut: "Zeitüberschreitung bei der Geräteverifizierung nach 120 Sekunden. Der letzte abgeschlossene Schritt steht in launcher.log.",
      verificationFailed: "Verifizierung fehlgeschlagen. Bitte versuche es erneut.",
      buildPathMissing: "Build-Pfad existiert nicht: {{path}}",
      gameExecutableMissing: "Fortnite-Programmdatei nicht gefunden unter {{path}}",
      launcherHelperMissing: "FortniteLauncher.exe nicht gefunden",
      antiCheatInstallerMissing: "Installationsprogramm von EasyAntiCheat nicht gefunden",
      antiCheatSetupTimedOut: "Zeitüberschreitung bei der Einrichtung von Easy Anti-Cheat nach 120 Sekunden",
      missingPak: "Erforderliche PAK-Datei fehlt: {{file}}",
      updateCancelled: "Update abgebrochen",
      checkingDevPak: "Dev-Pak wird geprüft",
      devPakReady: "Dev-Pak ist aktuell",
      devPakSkipped: "Dev-Pak übersprungen",
      devPakMissing: "Kein Dev-Pak veröffentlicht"
    }
  },
  s = {
    transfer: "{{downloaded}} GB / {{total}} GB · {{percent}}",
    fetchingManifest: "Manifest wird abgerufen …",
    startingDownload: "Download wird gestartet …",
    downloadFailed: "Download fehlgeschlagen",
    connectionLost: "Verbindung verloren. Zum Fortsetzen erneut installieren",
    noSpace: "Zu wenig Speicherplatz: {{needed}} GB nötig, {{free}} GB frei",
    reconnecting: "Verbindung wird wiederhergestellt · {{progress}}",
    downloadComplete: "Download abgeschlossen!",
    scanningFiles: "Dateien werden gescannt …",
    verifyFailed: "Überprüfung fehlgeschlagen",
    allFilesOk: "Alle Dateien OK",
    repairing: "{{bad, number}} / {{total, number}} Dateien werden repariert …",
    repaired_one: "{{count, number}} Datei repariert",
    repaired_other: "{{count, number}} Dateien repariert"
  },
  d = {
    verifying: "11.31 wird überprüft",
    installing: "11.31 wird installiert",
    paused: "Pausiert · {{progress}}",
    preparing: "Wird vorbereitet …",
    openLibrary: "{{title}}. Bibliothek öffnen",
    pause: "Pausieren",
    resume: "Fortsetzen",
    cancel: "Abbrechen",
    cancelDownload: "Download abbrechen"
  },
  o = {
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
    download: "Dev-Pak: Laden",
    skip: "Dev-Pak: Überspringen"
  },
  g = {
    install: {
      title: "Installation abbrechen?",
      body: "Bist du sicher? Fertig heruntergeladene Dateien bleiben auf deinem PC. Installierst du später in denselben Ordner, geht es dort weiter.",
      keep: "Weiter installieren",
      confirm: "Abbrechen"
    },
    verify: {
      title: "Überprüfung beenden?",
      body: "Bist du sicher? Defekte Dateien werden nicht repariert, und das Spiel startet vielleicht erst nach einer neuen Überprüfung.",
      keep: "Weiter überprüfen",
      confirm: "Beenden"
    }
  },
  u = {
    builds: e,
    setup: n,
    location: i,
    addBuild: t,
    devMode: r,
    launch: a,
    progress: s,
    widget: d,
    staging: o,
    devPak: l,
    cancelDialog: g
  };
export {
  t as addBuild, e as builds, g as cancelDialog, u as
  default, r as devMode, l as devPak, a as launch, i as location, s as progress, n as setup, o as staging, d as widget
};
