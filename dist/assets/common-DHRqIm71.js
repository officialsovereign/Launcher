const e = {
    version: "v{{version}}",
    staging: "Staging",
    vbucksIcon: "V-Bucks-Symbol",
    userMenu: {
      settings: "Einstellungen",
      logOut: "Abmelden"
    },
    minimize: "Minimieren",
    close: "Schließen",
    bell: {
      label: "Benachrichtigungen",
      clearAll: "Alle löschen",
      empty: "Noch keine Benachrichtigungen",
      now: "jetzt"
    }
  },
  n = {
    roulette: "Roulette",
    drops: "Drops",
    battles: "Battles",
    account: "Konto",
    redeem: "Einlösen",
    referrals: "Empfehlungen",
    appearance: "Aussehen",
    language: "Sprache",
    home: "Start",
    library: "Bibliothek",
    shop: "Shop",
    casino: "Casino",
    return: "Zurück",
    settings: "Einstellungen",
    support: "Support"
  },
  t = {
    title: "Abmelden?",
    body: "Du musst dich erneut anmelden, um Sovereign auf diesem Gerät zu nutzen.",
    cancel: "Abbrechen",
    confirm: "Abmelden"
  },
  i = {
    maintenance: "Wartungsarbeiten",
    launcherUnavailable: "Launcher nicht verfügbar",
    updateRequired: {
      title: "Update erforderlich",
      body: "Bitte aktualisiere den Launcher auf {{version}} oder neuer."
    },
    dismiss: "Schließen"
  },
  a = {
    defaultTitle: {
      success: "Erledigt",
      gift: "Geschenk erhalten",
      warning: "Achtung",
      error: "Etwas ist schiefgelaufen"
    },
    region: "Benachrichtigungen",
    dismiss: "Benachrichtigung schließen",
    invite: {
      title: "Battle-Einladung",
      message: "{{name}} hat dich zu einem {{format}}-Battle eingeladen",
      join: "Beitreten für",
      view: "Ansehen",
      notEnough: "Nicht genug V-Bucks"
    },
    partyInvite: {
      title: "{{name}} will spielen",
      message: "Gruppeneinladung",
      launch: "Starten",
      mode: {
        solo: "Solo",
        duos: "Duos",
        trios: "Trios",
        squads: "Squads",
        party: "Gruppe"
      }
    },
    noSpace: {
      title: "Nicht genug Speicherplatz auf {{drive}}",
      message: "Lösche einige deiner Dateien, um {{amount}} GB freizugeben. Das Update läuft danach von selbst weiter."
    },
    support: {
      reply: "Neue Antwort auf Ticket #{{number}}",
      closed: "Ticket #{{number}} ist geschlossen",
      closedMessage: "Schreib dort, wenn du noch Hilfe brauchst.",
      open: "Ticket öffnen"
    }
  },
  s = {
    close: "Schließen"
  },
  r = {
    purchase: "Kaufen",
    confirm: "Bestätigen?",
    owned: "Im Besitz"
  },
  u = {
    installFailed: "The launcher update could not be installed. Restart the launcher to try again."
  },
  l = {
    joining: "Du trittst dem Match als Zuschauer bei.",
    expired: "Dieser Zuschauer-Link ist abgelaufen. Starte ihn im Admin-Panel neu.",
    refused: "Dieses Match kann nicht zugeschaut werden."
  },
  c = {
    frame: e,
    nav: n,
    logoutConfirm: t,
    statusBanner: i,
    notification: a,
    modal: s,
    heldButton: r,
    updater: u,
    spectate: l
  };
export {
  c as
  default, e as frame, r as heldButton, t as logoutConfirm, s as modal, n as nav, a as notification, l as spectate, i as statusBanner, u as updater
};
