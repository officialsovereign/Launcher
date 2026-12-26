const e = {
    primary: {
      fullSeason: "Chapitre 2 - Saison 1"
    },
    card: {
      size: "{{size, number}} Go",
      friends_one: "{{count, number}} ami",
      friends_many: "{{count, number}} amis",
      friends_other: "{{count, number}} amis",
      setup: "configurer",
      manage: "gérer"
    },
    menu: {
      install: "Installer",
      installWindowsOnly: "Installer · Windows uniquement",
      import: "Importer",
      verify: "Vérifier",
      verifyWindowsOnly: "Vérifier · Windows uniquement",
      openPath: "Ouvrir l'emplacement",
      remove: "Supprimer"
    },
    header: {
      size: "Taille",
      friendsPlayed: "Amis ayant joué"
    },
    myBuilds: "Mes versions",
    addBuild: "Ajouter une version"
  },
  i = {
    title: "Configurer Sovereign",
    noteTitle: "Remarque",
    note: "Importer Sovereign suppose que la version 11.31 est déjà installée sur cet appareil. Installer Sovereign télécharge et configure une nouvelle copie pour toi.",
    import: "Importer Sovereign",
    or: "ou",
    install: "Installer Sovereign",
    continue: "Continuer"
  },
  n = {
    title: "Choisir l'emplacement d'installation",
    driveName: "{{name}} ({{mountPoint}})",
    localDisk: "Disque local",
    recommended: "Recommandé (SSD)",
    free: "{{space, number}} Go libres",
    or: "ou",
    pathPlaceholder: "Sélectionner un emplacement",
    browse: "Parcourir les dossiers",
    continue: "Continuer"
  },
  a = {
    title: "Ajouter {{name}}",
    titleNew: "Ajouter une nouvelle version",
    step: "<step/> sur {{total, number}}",
    requirementsTitle: "Prérequis",
    requirements: "Pour ajouter une version à ta bibliothèque Sovereign, l'emplacement choisi doit contenir<italic> les deux</italic> dossiers<bold> FortniteGame</bold> et<bold> Engine</bold>.",
    pathPlaceholder: "Sélectionner un emplacement",
    browse: "Parcourir les dossiers",
    invalidPath: "Ce dossier ne contient pas à la fois FortniteGame et Engine.",
    continue: "Continuer",
    mainImageAlt: "Image principale",
    addToLibrary: "Ajouter à la bibliothèque"
  },
  t = {
    active: "Dev actif",
    inactive: "Mode dev"
  },
  r = {
    title: {
      invalidDevice: "Appareil non valide",
      installing: "Installation de Sovereign",
      verifying: "Vérification de Sovereign",
      updating: "Mise à jour de Sovereign",
      waitingForSpace: "En attente d'espace",
      cancelUpdate: "Annuler la mise à jour",
      starting: "Démarrage de Sovereign",
      close: "Fermer Sovereign",
      closing: "Fermeture de Sovereign",
      cancel: "Annuler le lancement",
      cancelling: "Annulation du lancement",
      launch: "Lancer Sovereign",
      notSupported: "Non pris en charge",
      setup: "Configurer Sovereign"
    },
    desc: {
      windowsOnly: "Disponible uniquement sur Windows",
      checkingGameFiles: "Vérification des fichiers du jeu",
      preparing: "Préparation du lancement",
      buildInfo: "{{season}} · {{version}}",
      selectBuild: "Sélectionne une version ci-dessous",
      waitingForSpace: "{{free}} Go libres sur {{needed}} Go sur {{drive}}"
    },
    message: {
      startingDeviceVerification: "Démarrage de la vérification de l'appareil",
      systemRequirementsCollected: "Configuration système récupérée",
      hardwareIdentifiersCollected: "Identifiants matériels récupérés",
      contactingVerificationService: "Connexion au service de vérification",
      deviceVerificationCompleted: "Vérification de l'appareil terminée",
      launchRequestStarted: "Demande de lancement envoyée",
      devModeSkippingChecks: "Mode dev : contrôles Easy Anti-Cheat et PAK ignorés",
      buildPathValidated: "Emplacement de la version et exécutable validés",
      downloadingLauncherHelper: "Téléchargement de l'assistant du launcher Fortnite",
      downloadingAntiCheatHelper: "Téléchargement de l'assistant anti-triche",
      refreshingDevRuntime: "Actualisation de l'environnement de lancement dev",
      refreshingRuntime: "Actualisation de l'environnement de lancement",
      checkingVoiceChatRuntime: "Vérification des composants du chat vocal",
      checkingAntiCheatFiles: "Vérification des fichiers Easy Anti-Cheat",
      antiCheatFilesNotUpdated: "Fichiers Easy Anti-Cheat non mis à jour : {{error}}",
      scanningGameFiles: "Analyse et validation des fichiers du jeu",
      validatingGameFile: "Validation du fichier {{current, number}} sur {{total, number}} ({{file}})",
      gameFilesValidated: "Validation des fichiers du jeu terminée",
      antiCheatAlreadyInstalled: "Service Easy Anti-Cheat déjà installé",
      installingAntiCheat: "Installation du service Easy Anti-Cheat",
      antiCheatSetupCompleted: "Configuration d'Easy Anti-Cheat terminée",
      startingLauncherHelper: "Démarrage de l'assistant du launcher Fortnite",
      requestingLaunchCode: "Demande d'un code de lancement à usage unique",
      startingGameProcess: "Démarrage du processus de jeu Sovereign",
      startedSuccessfully: "Sovereign a bien démarré",
      signInFirst: "Connecte-toi avant de lancer Fortnite",
      devModeNotAllowed: "Le mode dev est réservé aux propriétaires et aux admins",
      windowsOnly: "Le lancement de Fortnite n'est possible que sur Windows.",
      connectionTimedOut: "La connexion a expiré. Réessaie.",
      preparationFailed: "La préparation du launcher n'a pas pu aboutir. Redémarre Sovereign et réessaie.",
      deviceVerificationTimedOut: "La vérification de l'appareil a expiré après 120 secondes. La dernière étape terminée est enregistrée dans launcher.log.",
      verificationFailed: "Échec de la vérification. Réessaie.",
      buildPathMissing: "L'emplacement de la version n'existe pas : {{path}}",
      gameExecutableMissing: "Exécutable Fortnite introuvable dans {{path}}",
      launcherHelperMissing: "FortniteLauncher.exe introuvable",
      antiCheatInstallerMissing: "Programme d'installation d'EasyAntiCheat introuvable",
      antiCheatSetupTimedOut: "La configuration d'Easy Anti-Cheat a expiré après 120 secondes",
      missingPak: "PAK requis manquant : {{file}}",
      updateCancelled: "Mise à jour annulée",
      checkingDevPak: "Vérification du pak dev",
      devPakReady: "Le pak dev est à jour",
      devPakSkipped: "Pak dev ignoré",
      devPakMissing: "Aucun pak dev publié"
    }
  },
  o = {
    transfer: "{{downloaded}} Go / {{total}} Go · {{percent}}",
    fetchingManifest: "Récupération du manifeste…",
    startingDownload: "Démarrage du téléchargement…",
    downloadFailed: "Échec du téléchargement",
    connectionLost: "Connexion perdue. Relancez l'installation pour continuer",
    noSpace: "Espace insuffisant : {{needed}} Go requis, {{free}} Go libres",
    reconnecting: "Reconnexion · {{progress}}",
    downloadComplete: "Téléchargement terminé !",
    scanningFiles: "Analyse des fichiers…",
    verifyFailed: "Échec de la vérification",
    allFilesOk: "Tous les fichiers sont OK",
    repairing: "Réparation de {{bad, number}} / {{total, number}} fichiers…",
    repaired_one: "{{count, number}} fichier réparé",
    repaired_many: "{{count, number}} fichiers réparés",
    repaired_other: "{{count, number}} fichiers réparés"
  },
  s = {
    verifying: "Vérification de la 11.31",
    installing: "Installation de la 11.31",
    paused: "En pause · {{progress}}",
    preparing: "Préparation…",
    openLibrary: "{{title}}. Ouvrir la bibliothèque",
    pause: "Pause",
    resume: "Reprendre",
    cancel: "Annuler",
    cancelDownload: "Annuler le téléchargement"
  },
  l = {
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
    download: "Pak dev : télécharger",
    skip: "Pak dev : ignorer"
  },
  c = {
    install: {
      title: "Annuler l'installation ?",
      body: "Tu es sûr ? Les fichiers déjà téléchargés restent sur ton PC. Si tu réinstalles plus tard dans le même dossier, ça reprendra à partir de là.",
      keep: "Continuer",
      confirm: "Annuler l'installation"
    },
    verify: {
      title: "Arrêter la vérification ?",
      body: "Tu es sûr ? Les fichiers endommagés ne seront pas réparés et le jeu risque de ne pas démarrer avant une nouvelle vérification.",
      keep: "Continuer",
      confirm: "Arrêter"
    }
  },
  u = {
    builds: e,
    setup: i,
    location: n,
    addBuild: a,
    devMode: t,
    launch: r,
    progress: o,
    widget: s,
    staging: l,
    devPak: d,
    cancelDialog: c
  };
export {
  a as addBuild, e as builds, c as cancelDialog, u as
  default, t as devMode, d as devPak, r as launch, n as location, o as progress, i as setup, l as staging, s as widget
};
