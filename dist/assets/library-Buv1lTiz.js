const e = {
    primary: {
      fullSeason: "Rozdział 2, Sezon 1"
    },
    card: {
      size: "{{size, number}} GB",
      friends_one: "{{count, number}} znajomy",
      friends_few: "{{count, number}} znajomych",
      friends_many: "{{count, number}} znajomych",
      friends_other: "{{count, number}} znajomego",
      setup: "konfiguruj",
      manage: "zarządzaj"
    },
    menu: {
      install: "Zainstaluj",
      installWindowsOnly: "Zainstaluj · tylko Windows",
      import: "Importuj",
      verify: "Zweryfikuj",
      verifyWindowsOnly: "Zweryfikuj · tylko Windows",
      openPath: "Otwórz folder",
      remove: "Usuń"
    },
    header: {
      size: "Rozmiar",
      friendsPlayed: "Grali znajomi"
    },
    myBuilds: "Moje wersje",
    addBuild: "Dodaj wersję"
  },
  i = {
    title: "Konfiguracja Sovereign",
    noteTitle: "Uwaga",
    note: "Import Sovereign oznacza, że masz już na tym urządzeniu zainstalowaną wersję 11.31. Instalacja Sovereign pobierze i skonfiguruje dla ciebie nową kopię.",
    import: "Importuj Sovereign",
    or: "lub",
    install: "Zainstaluj Sovereign",
    continue: "Dalej"
  },
  a = {
    title: "Wybierz miejsce instalacji",
    driveName: "{{name}} ({{mountPoint}})",
    localDisk: "Dysk lokalny",
    recommended: "Zalecany (SSD)",
    free: "{{space, number}} GB wolne",
    or: "lub",
    pathPlaceholder: "Wybierz ścieżkę",
    browse: "Wybierz folder",
    continue: "Dalej"
  },
  n = {
    title: "Dodaj {{name}}",
    titleNew: "Dodaj nową wersję",
    step: "<step/> z {{total, number}}",
    requirementsTitle: "Wymagania",
    requirements: "Aby dodać wersję do biblioteki Sovereign, upewnij się, że wybrana ścieżka zawiera<italic> oba</italic> foldery:<bold> FortniteGame</bold> i<bold> Engine</bold>.",
    pathPlaceholder: "Wybierz ścieżkę",
    browse: "Wybierz folder",
    invalidPath: "Ten folder nie zawiera jednocześnie FortniteGame i Engine.",
    continue: "Dalej",
    mainImageAlt: "Główny",
    addToLibrary: "Dodaj do biblioteki"
  },
  o = {
    active: "Dev aktywny",
    inactive: "Tryb dev"
  },
  t = {
    title: {
      invalidDevice: "Nieprawidłowe urządzenie",
      installing: "Instalowanie Sovereign",
      verifying: "Weryfikowanie Sovereign",
      updating: "Aktualizowanie Sovereign",
      waitingForSpace: "Czekam na miejsce",
      cancelUpdate: "Anuluj aktualizację",
      starting: "Uruchamianie Sovereign",
      close: "Zamknij Sovereign",
      closing: "Zamykanie Sovereign",
      cancel: "Anuluj uruchamianie",
      cancelling: "Anulowanie uruchamiania",
      launch: "Uruchom Sovereign",
      notSupported: "Nieobsługiwane",
      setup: "Konfiguruj Sovereign"
    },
    desc: {
      windowsOnly: "Dostępne tylko w systemie Windows",
      checkingGameFiles: "Sprawdzanie plików gry",
      preparing: "Przygotowywanie do uruchomienia",
      buildInfo: "{{season}} · {{version}}",
      selectBuild: "Wybierz wersję poniżej",
      waitingForSpace: "{{free}} z {{needed}} GB wolne na {{drive}}"
    },
    message: {
      startingDeviceVerification: "Rozpoczynanie weryfikacji urządzenia",
      systemRequirementsCollected: "Zebrano wymagania systemowe",
      hardwareIdentifiersCollected: "Zebrano identyfikatory sprzętu",
      contactingVerificationService: "Łączenie z usługą weryfikacji",
      deviceVerificationCompleted: "Weryfikacja urządzenia zakończona",
      launchRequestStarted: "Rozpoczęto żądanie uruchomienia",
      devModeSkippingChecks: "Tryb dev: pomijanie kontroli Easy Anti-Cheat i plików PAK",
      buildPathValidated: "Sprawdzono ścieżkę wersji i plik wykonywalny",
      downloadingLauncherHelper: "Pobieranie pomocnika launchera Fortnite",
      downloadingAntiCheatHelper: "Pobieranie pomocnika anti-cheatu",
      refreshingDevRuntime: "Odświeżanie środowiska uruchomieniowego (dev)",
      refreshingRuntime: "Odświeżanie środowiska uruchomieniowego",
      checkingVoiceChatRuntime: "Sprawdzanie komponentów czatu głosowego",
      checkingAntiCheatFiles: "Sprawdzanie plików Easy Anti-Cheat",
      antiCheatFilesNotUpdated: "Nie zaktualizowano plików Easy Anti-Cheat: {{error}}",
      scanningGameFiles: "Skanowanie i sprawdzanie plików gry",
      validatingGameFile: "Sprawdzanie pliku gry {{current, number}} z {{total, number}} ({{file}})",
      gameFilesValidated: "Sprawdzanie plików gry zakończone",
      antiCheatAlreadyInstalled: "Usługa Easy Anti-Cheat jest już zainstalowana",
      installingAntiCheat: "Instalowanie usługi Easy Anti-Cheat",
      antiCheatSetupCompleted: "Konfiguracja Easy Anti-Cheat zakończona",
      startingLauncherHelper: "Uruchamianie pomocnika launchera Fortnite",
      requestingLaunchCode: "Pobieranie jednorazowego kodu uruchomienia",
      startingGameProcess: "Uruchamianie procesu gry Sovereign",
      startedSuccessfully: "Sovereign uruchomiono pomyślnie",
      signInFirst: "Zaloguj się przed uruchomieniem Fortnite",
      devModeNotAllowed: "Tryb dev jest dostępny tylko dla właścicieli i administratorów",
      windowsOnly: "Uruchamianie Fortnite jest obsługiwane tylko w systemie Windows.",
      connectionTimedOut: "Przekroczono limit czasu połączenia. Spróbuj ponownie.",
      preparationFailed: "Nie udało się przygotować launchera. Uruchom ponownie Sovereign i spróbuj jeszcze raz.",
      deviceVerificationTimedOut: "Weryfikacja urządzenia przekroczyła limit 120 sekund. Ostatni ukończony krok zapisano w pliku launcher.log.",
      verificationFailed: "Weryfikacja nie powiodła się. Spróbuj ponownie.",
      buildPathMissing: "Ścieżka wersji nie istnieje: {{path}}",
      gameExecutableMissing: "Nie znaleziono pliku wykonywalnego Fortnite w {{path}}",
      launcherHelperMissing: "Nie znaleziono FortniteLauncher.exe",
      antiCheatInstallerMissing: "Nie znaleziono instalatora EasyAntiCheat",
      antiCheatSetupTimedOut: "Konfiguracja Easy Anti-Cheat przekroczyła limit 120 sekund",
      missingPak: "Brak wymaganego pliku PAK: {{file}}",
      updateCancelled: "Aktualizacja anulowana",
      checkingDevPak: "Sprawdzanie paka dev",
      devPakReady: "Pak dev jest aktualny",
      devPakSkipped: "Pominięto pak dev",
      devPakMissing: "Brak opublikowanego paka dev"
    }
  },
  r = {
    transfer: "{{downloaded}} GB / {{total}} GB · {{percent}}",
    fetchingManifest: "Pobieranie manifestu...",
    startingDownload: "Rozpoczynanie pobierania...",
    downloadFailed: "Pobieranie nie powiodło się",
    connectionLost: "Utracono połączenie. Zainstaluj ponownie, aby kontynuować",
    noSpace: "Za mało miejsca: potrzeba {{needed}} GB, wolne {{free}} GB",
    reconnecting: "Ponowne łączenie · {{progress}}",
    downloadComplete: "Pobieranie zakończone!",
    scanningFiles: "Skanowanie plików...",
    verifyFailed: "Weryfikacja nie powiodła się",
    allFilesOk: "Wszystkie pliki OK",
    repairing: "Naprawianie plików: {{bad, number}} / {{total, number}}...",
    repaired_one: "Naprawiono {{count, number}} plik",
    repaired_few: "Naprawiono {{count, number}} pliki",
    repaired_many: "Naprawiono {{count, number}} plików",
    repaired_other: "Naprawiono {{count, number}} pliku"
  },
  l = {
    verifying: "Weryfikowanie 11.31",
    installing: "Instalowanie 11.31",
    paused: "Wstrzymano · {{progress}}",
    preparing: "Przygotowywanie...",
    openLibrary: "{{title}}. Otwórz bibliotekę",
    pause: "Wstrzymaj",
    resume: "Wznów",
    cancel: "Anuluj",
    cancelDownload: "Anuluj pobieranie"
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
    download: "Pak dev: pobierz",
    skip: "Pak dev: pomiń"
  },
  c = {
    install: {
      title: "Anulować instalację?",
      body: "Na pewno? Pobrane w całości pliki zostaną na twoim komputerze. Jeśli później zainstalujesz w tym samym folderze, instalacja ruszy od tego miejsca.",
      keep: "Instaluj dalej",
      confirm: "Anuluj instalację"
    },
    verify: {
      title: "Zatrzymać weryfikację?",
      body: "Na pewno? Uszkodzone pliki nie zostaną naprawione, a gra może się nie uruchomić do czasu ponownej weryfikacji.",
      keep: "Weryfikuj dalej",
      confirm: "Zatrzymaj"
    }
  },
  u = {
    builds: e,
    setup: i,
    location: a,
    addBuild: n,
    devMode: o,
    launch: t,
    progress: r,
    widget: l,
    staging: s,
    devPak: d,
    cancelDialog: c
  };
export {
  n as addBuild, e as builds, c as cancelDialog, u as
  default, o as devMode, d as devPak, t as launch, a as location, r as progress, i as setup, s as staging, l as widget
};
