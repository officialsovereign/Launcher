const e = {
    version: "v{{version}}",
    staging: "Staging",
    vbucksIcon: "Icona V-buck",
    userMenu: {
      settings: "Impostazioni",
      logOut: "Esci"
    },
    minimize: "Riduci a icona",
    close: "Chiudi",
    bell: {
      label: "Notifiche",
      clearAll: "Cancella tutto",
      empty: "Ancora nessuna notifica",
      now: "ora"
    }
  },
  i = {
    roulette: "Roulette",
    drops: "Drop",
    battles: "Sfide",
    account: "Account",
    redeem: "Riscatta",
    referrals: "Inviti",
    appearance: "Aspetto",
    language: "Lingua",
    home: "Home",
    library: "Libreria",
    shop: "Negozio",
    casino: "Casinò",
    return: "Indietro",
    settings: "Impostazioni",
    support: "Supporto"
  },
  a = {
    title: "Vuoi uscire?",
    body: "Dovrai accedere di nuovo per usare Sovereign su questo dispositivo.",
    cancel: "Annulla",
    confirm: "Esci"
  },
  o = {
    maintenance: "Manutenzione",
    launcherUnavailable: "Launcher non disponibile",
    updateRequired: {
      title: "Aggiornamento richiesto",
      body: "Aggiorna il launcher alla versione {{version}} o successiva."
    },
    dismiss: "Ignora"
  },
  t = {
    defaultTitle: {
      success: "Fatto",
      gift: "Regalo ricevuto",
      warning: "Attenzione",
      error: "Qualcosa è andato storto"
    },
    region: "Notifiche",
    dismiss: "Ignora notifica",
    invite: {
      title: "Invito a una battaglia",
      message: "{{name}} ti ha invitato a una battaglia {{format}}",
      join: "Partecipa per",
      view: "Vedi",
      notEnough: "V-Buck insufficienti"
    },
    partyInvite: {
      title: "{{name}} vuole giocare",
      message: "Invito al gruppo",
      launch: "Avvia",
      mode: {
        solo: "Singolo",
        duos: "Coppie",
        trios: "Trii",
        squads: "Squadre",
        party: "Gruppo"
      }
    },
    noSpace: {
      title: "Spazio insufficiente su {{drive}}",
      message: "Elimina alcuni dei tuoi file per liberare {{amount}} GB. L'aggiornamento riprenderà da solo."
    },
    support: {
      reply: "Nuova risposta al ticket #{{number}}",
      closed: "Il ticket #{{number}} è chiuso",
      closedMessage: "Scrivi lì se ti serve ancora aiuto.",
      open: "Apri ticket"
    }
  },
  n = {
    close: "Chiudi"
  },
  r = {
    purchase: "Acquista",
    confirm: "Confermi?",
    owned: "Posseduto"
  },
  s = {
    installFailed: "The launcher update could not be installed. Restart the launcher to try again."
  },
  u = {
    joining: "Stai entrando nella partita come spettatore.",
    expired: "Questo link per spettatori è scaduto. Avvialo di nuovo dal pannello di amministrazione.",
    refused: "Impossibile guardare questa partita."
  },
  l = {
    frame: e,
    nav: i,
    logoutConfirm: a,
    statusBanner: o,
    notification: t,
    modal: n,
    heldButton: r,
    updater: s,
    spectate: u
  };
export {
  l as
  default, e as frame, r as heldButton, a as logoutConfirm, n as modal, i as nav, t as notification, u as spectate, o as statusBanner, s as updater
};
