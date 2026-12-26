const e = {
    primary: {
      fullSeason: "Chapter 2 Season 1"
    },
    card: {
      size: "{{size, number}} GB",
      friends_one: "{{count, number}} Friend",
      friends_other: "{{count, number}} Friends",
      setup: "setup",
      manage: "manage"
    },
    menu: {
      install: "Install",
      installWindowsOnly: "Install · Windows only",
      import: "Import",
      verify: "Verify",
      verifyWindowsOnly: "Verify · Windows only",
      openPath: "Open Path",
      remove: "Remove"
    },
    header: {
      size: "Size",
      friendsPlayed: "Friends played"
    },
    myBuilds: "My Builds",
    addBuild: "Add a build"
  },
  i = {
    title: "Setup Sovereign",
    noteTitle: "Please note",
    note: "Importing Sovereign means you already have an installation of 11.31 on this device. Installing Sovereign downloads and sets up a fresh copy for you.",
    import: "Import Sovereign",
    or: "or",
    install: "Install Sovereign",
    continue: "Continue"
  },
  n = {
    title: "Choose installation location",
    driveName: "{{name}} ({{mountPoint}})",
    localDisk: "Local Disk",
    recommended: "Recommended (SSD)",
    free: "{{space, number}}GB Free",
    or: "or",
    pathPlaceholder: "Select a path",
    browse: "Browse for a folder",
    continue: "Continue"
  },
  t = {
    title: "Add {{name}}",
    titleNew: "Add a new build",
    step: "<step/> of {{total, number}}",
    requirementsTitle: "Requirements",
    requirements: "In order to add a build to your Sovereign library, you must ensure your chosen path includes<italic> both</italic> folders,<bold> FortniteGame</bold> &<bold> Engine</bold>.",
    pathPlaceholder: "Select a path",
    browse: "Browse for a folder",
    invalidPath: "That folder doesn't contain both FortniteGame and Engine.",
    continue: "Continue",
    mainImageAlt: "Main",
    addToLibrary: "Add to library"
  },
  a = {
    active: "Dev Active",
    inactive: "Dev Mode"
  },
  o = {
    title: {
      invalidDevice: "Invalid Device",
      installing: "Installing Sovereign",
      verifying: "Verifying Sovereign",
      updating: "Updating Sovereign",
      waitingForSpace: "Waiting for Space",
      cancelUpdate: "Cancel Update",
      starting: "Starting Sovereign",
      close: "Close Sovereign",
      closing: "Closing Sovereign",
      cancel: "Cancel Launch",
      cancelling: "Canceling Launch",
      launch: "Launch Sovereign",
      notSupported: "Not Supported",
      setup: "Setup Sovereign"
    },
    desc: {
      windowsOnly: "Only available on Windows",
      checkingGameFiles: "Checking game files",
      preparing: "Preparing launch",
      buildInfo: "{{season}} · {{version}}",
      selectBuild: "Select a build below",
      waitingForSpace: "{{free}} of {{needed}} GB free on {{drive}}"
    },
    message: {
      startingDeviceVerification: "Starting device verification",
      systemRequirementsCollected: "System requirements collected",
      hardwareIdentifiersCollected: "Hardware identifiers collected",
      contactingVerificationService: "Contacting verification service",
      deviceVerificationCompleted: "Device verification completed",
      launchRequestStarted: "Launch request started",
      devModeSkippingChecks: "Dev mode: skipping Easy Anti-Cheat and PAK checks",
      buildPathValidated: "Build path and executable validated",
      downloadingLauncherHelper: "Downloading Fortnite launcher helper",
      downloadingAntiCheatHelper: "Downloading anti-cheat helper",
      refreshingDevRuntime: "Refreshing dev launch runtime",
      refreshingRuntime: "Refreshing launch runtime",
      checkingVoiceChatRuntime: "Checking voice chat runtime",
      checkingAntiCheatFiles: "Checking Easy Anti-Cheat files",
      antiCheatFilesNotUpdated: "Easy Anti-Cheat files not updated: {{error}}",
      scanningGameFiles: "Scanning and validating game files",
      validatingGameFile: "Validating game file {{current, number}} of {{total, number}} ({{file}})",
      gameFilesValidated: "Game file validation completed",
      antiCheatAlreadyInstalled: "Easy Anti-Cheat service already installed",
      installingAntiCheat: "Installing Easy Anti-Cheat service",
      antiCheatSetupCompleted: "Easy Anti-Cheat setup completed",
      startingLauncherHelper: "Starting Fortnite launcher helper",
      requestingLaunchCode: "Requesting one-time launch code",
      startingGameProcess: "Starting Sovereign game process",
      startedSuccessfully: "Sovereign started successfully",
      signInFirst: "Sign in before launching Fortnite",
      devModeNotAllowed: "Dev mode is limited to owners and admins",
      windowsOnly: "Fortnite launching is only supported on Windows.",
      connectionTimedOut: "Connection timed out. Please try again.",
      preparationFailed: "Launcher preparation could not complete. Please restart Sovereign and try again.",
      deviceVerificationTimedOut: "Device verification timed out after 120 seconds. The last completed step is recorded in launcher.log.",
      verificationFailed: "Verification failed. Please retry.",
      buildPathMissing: "Build path does not exist: {{path}}",
      gameExecutableMissing: "Fortnite executable not found at {{path}}",
      launcherHelperMissing: "FortniteLauncher.exe not found",
      antiCheatInstallerMissing: "EasyAntiCheat installer not found",
      antiCheatSetupTimedOut: "Easy Anti-Cheat setup timed out after 120 seconds",
      missingPak: "Missing required PAK: {{file}}",
      updateCancelled: "Update cancelled",
      checkingDevPak: "Checking the dev pak",
      devPakReady: "Dev pak is up to date",
      devPakSkipped: "Dev pak skipped",
      devPakMissing: "No dev pak is published"
    }
  },
  l = {
    transfer: "{{downloaded}}GB / {{total}}GB · {{percent}}",
    fetchingManifest: "Fetching manifest...",
    startingDownload: "Starting download...",
    downloadFailed: "Download failed",
    connectionLost: "Connection lost. Install again to continue",
    noSpace: "Not enough space: {{needed}} GB needed, {{free}} GB free",
    reconnecting: "Reconnecting · {{progress}}",
    downloadComplete: "Download complete!",
    scanningFiles: "Scanning files...",
    verifyFailed: "Verify failed",
    allFilesOk: "All files OK",
    repairing: "Repairing {{bad, number}} / {{total, number}} files...",
    repaired_one: "Repaired {{count, number}} file",
    repaired_other: "Repaired {{count, number}} files"
  },
  r = {
    verifying: "Verifying 11.31",
    installing: "Installing 11.31",
    paused: "Paused · {{progress}}",
    preparing: "Preparing...",
    openLibrary: "{{title}}. Open Library",
    pause: "Pause",
    resume: "Resume",
    cancel: "Cancel",
    cancelDownload: "Cancel download"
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
    download: "Dev Pak: Download",
    skip: "Dev Pak: Skip"
  },
  c = {
    install: {
      title: "Cancel the install?",
      body: "Are you sure? Files that finished downloading stay on your PC. Install to the same folder later and it picks up from there.",
      keep: "Keep installing",
      confirm: "Cancel install"
    },
    verify: {
      title: "Stop verifying?",
      body: "Are you sure? Broken files won't be fixed, and the game may not start until you verify again.",
      keep: "Keep verifying",
      confirm: "Stop verifying"
    }
  },
  g = {
    builds: e,
    setup: i,
    location: n,
    addBuild: t,
    devMode: a,
    launch: o,
    progress: l,
    widget: r,
    staging: d,
    devPak: s,
    cancelDialog: c
  };
export {
  t as addBuild, e as builds, c as cancelDialog, g as
  default, a as devMode, s as devPak, o as launch, n as location, l as progress, i as setup, d as staging, r as widget
};
