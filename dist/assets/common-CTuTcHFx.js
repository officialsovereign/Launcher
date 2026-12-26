const e = {
    version: "v{{version}}",
    staging: "Staging",
    vbucksIcon: "Ikona V-dolców",
    userMenu: {
      settings: "Ustawienia",
      logOut: "Wyloguj się"
    },
    minimize: "Minimalizuj",
    close: "Zamknij",
    bell: {
      label: "Powiadomienia",
      clearAll: "Wyczyść wszystko",
      empty: "Brak powiadomień",
      now: "teraz"
    }
  },
  a = {
    roulette: "Ruletka",
    drops: "Dropy",
    battles: "Bitwy",
    account: "Konto",
    redeem: "Zrealizuj",
    referrals: "Polecenia",
    appearance: "Wygląd",
    language: "Język",
    home: "Start",
    library: "Biblioteka",
    shop: "Sklep",
    casino: "Kasyno",
    return: "Wróć",
    settings: "Ustawienia",
    support: "Pomoc"
  },
  o = {
    title: "Wylogować się?",
    body: "Aby korzystać z Sovereign na tym urządzeniu, trzeba będzie zalogować się ponownie.",
    cancel: "Anuluj",
    confirm: "Wyloguj się"
  },
  i = {
    maintenance: "Przerwa techniczna",
    launcherUnavailable: "Launcher niedostępny",
    updateRequired: {
      title: "Wymagana aktualizacja",
      body: "Zaktualizuj launcher do wersji {{version}} lub nowszej."
    },
    dismiss: "Zamknij"
  },
  n = {
    defaultTitle: {
      success: "Gotowe",
      gift: "Otrzymano prezent",
      warning: "Uwaga",
      error: "Coś poszło nie tak"
    },
    region: "Powiadomienia",
    dismiss: "Zamknij powiadomienie",
    invite: {
      title: "Zaproszenie do bitwy",
      message: "{{name}} zaprasza cię do bitwy {{format}}",
      join: "Dołącz za",
      view: "Zobacz",
      notEnough: "Za mało V-dolców"
    },
    partyInvite: {
      title: "{{name}} chce zagrać",
      message: "Zaproszenie do drużyny",
      launch: "Uruchom",
      mode: {
        solo: "Solo",
        duos: "Duety",
        trios: "Trójki",
        squads: "Oddziały",
        party: "Drużyna"
      }
    },
    noSpace: {
      title: "Za mało miejsca na {{drive}}",
      message: "Usuń część swoich plików, aby zwolnić {{amount}} GB. Aktualizacja wznowi się sama."
    },
    support: {
      reply: "Nowa odpowiedź w zgłoszeniu #{{number}}",
      closed: "Zgłoszenie #{{number}} jest zamknięte",
      closedMessage: "Napisz w nim, jeśli nadal potrzebujesz pomocy.",
      open: "Otwórz zgłoszenie"
    }
  },
  t = {
    close: "Zamknij"
  },
  s = {
    purchase: "Kup",
    confirm: "Potwierdzić?",
    owned: "Posiadane"
  },
  r = {
    installFailed: "The launcher update could not be installed. Restart the launcher to try again."
  },
  l = {
    joining: "Dołączanie do meczu jako widz.",
    expired: "Ten link dla widza wygasł. Uruchom go ponownie z panelu administratora.",
    refused: "Nie można oglądać tego meczu."
  },
  u = {
    frame: e,
    nav: a,
    logoutConfirm: o,
    statusBanner: i,
    notification: n,
    modal: t,
    heldButton: s,
    updater: r,
    spectate: l
  };
export {
  u as
  default, e as frame, s as heldButton, o as logoutConfirm, t as modal, a as nav, n as notification, l as spectate, i as statusBanner, r as updater
};
