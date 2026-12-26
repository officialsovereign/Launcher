const e = {
    username: {
      title: "Benutzername",
      description: "Ändere den Anzeigenamen, den andere Spieler sehen",
      change: "Benutzernamen ändern",
      changing: "Benutzername wird geändert …",
      wait: {
        days_one: "Noch {{count}} Tag",
        days_other: "Noch {{count}} Tage",
        hours_one: "Noch {{count}} Stunde",
        hours_other: "Noch {{count}} Stunden",
        minutes_one: "Noch {{count}} Minute",
        minutes_other: "Noch {{count}} Minuten",
        seconds_one: "Noch {{count}} Sekunde",
        seconds_other: "Noch {{count}} Sekunden"
      },
      modal: {
        heading: "Hey <highlight>{{username}},</highlight> bereit für<br/>etwas Neues?",
        placeholder: "Neuer Benutzername",
        ruleLength: "Dein Benutzername muss zwischen 3 und 17 Zeichen lang sein",
        rulePersonalInfo: "Gib niemals persönliche Daten wie deine Adresse oder Telefonnummer an",
        nextChangeOn: "Du kannst deinen Benutzernamen am {{date, datetime}} wieder ändern.",
        agreeUntil: "Mir ist klar, dass ich meinen Benutzernamen erst am {{date, datetime}} wieder ändern kann."
      },
      errors: {
        notAllowed: "Dieser Benutzername ist nicht erlaubt. Verwende 3–17 Buchstaben, Zahlen, Leerzeichen, - oder _.",
        changeFailed: "Dein Benutzername konnte nicht geändert werden. Er ist möglicherweise schon vergeben."
      }
    },
    password: {
      title: "Passwort",
      description: "Ändere das Passwort, mit dem du dich anmeldest",
      lastReset: "Passwort zuletzt geändert am {{date, datetime}}",
      neverChanged: "Du hast dein Passwort noch nicht geändert.",
      currentPlaceholder: "Aktuelles Passwort",
      newPlaceholder: "Neues Passwort",
      confirmPlaceholder: "Neues Passwort bestätigen",
      hint: "Dein neues Passwort muss mindestens 8 Zeichen lang sein",
      change: "Passwort ändern",
      changing: "Passwort wird geändert …",
      errors: {
        mismatch: "Die Passwörter stimmen nicht überein",
        sameAsCurrent: "Darf nicht mit dem aktuellen Passwort übereinstimmen",
        changeFailed: "Dein Passwort konnte nicht aktualisiert werden. Bitte versuche es erneut."
      }
    },
    linked: {
      title: "Verknüpftes Konto",
      description: "Sieh dir die E-Mail-Adresse und Konto-ID an, die mit deinem Konto verknüpft sind",
      show: "Anzeigen",
      hide: "Ausblenden",
      readOnly: "schreibgeschützt",
      email: {
        label: "Discord- & Sovereign-E-Mail",
        show: "Discord- & Sovereign-E-Mail anzeigen",
        hide: "Discord- & Sovereign-E-Mail ausblenden"
      },
      accountId: {
        label: "Sovereign-Konto-ID",
        show: "Sovereign-Konto-ID anzeigen",
        hide: "Sovereign-Konto-ID ausblenden"
      }
    },
    roles: {
      member: "Mitglied"
    },
    logout: {
      title: "Abmelden",
      description: "Melde dich auf diesem Gerät von Sovereign ab",
      button: "Abmelden"
    },
    toast: {
      usernameUpdated: {
        title: "Benutzername aktualisiert",
        message: "Du heißt jetzt {{username}}."
      },
      passwordChanged: {
        title: "Passwort geändert",
        message: "Verwende bei der nächsten Anmeldung dein neues Passwort."
      }
    }
  },
  n = {
    fontStyle: {
      title: "Schriftstil",
      description: "Lege fest, wie Text im Launcher geschrieben wird",
      uppercase: "Großbuchstaben",
      normal: "Normal",
      lowercase: "Kleinbuchstaben"
    },
    holidayLights: {
      title: "Festtagslichter",
      description: "Zeige festliche Lichter im Launcher an"
    },
    scrollbars: {
      title: "Scrollleisten",
      description: "Scrollleisten anzeigen, damit du auch ohne Mausrad scrollen kannst"
    },
    holdToPurchase: {
      title: "Zum Kaufen gedrückt halten",
      description: "Halte die Schaltfläche gedrückt, um Items zu kaufen. Wenn aus, klicke auf Kaufen und dann auf Bestätigen"
    },
    temperature: {
      title: "Temperatureinheit",
      description: "Lege fest, wie Temperaturen im Wetter-Widget angezeigt werden",
      celsius: "Celsius",
      fahrenheit: "Fahrenheit"
    },
    theme: {
      title: "Design",
      description: "Wähle das Farbdesign für den Launcher",
      label: "Design „{{name}}“",
      names: {
        classic: "Klassisch",
        hotChocolate: "Heiße Schokolade",
        winterMorning: "Wintermorgen",
        evergreen: "Immergrün",
        summerNight: "Sommernacht",
        pumpkinSpice: "Kürbisgewürz"
      }
    },
    silverLocked: "Schalte das frei, indem du Silver-Mitglied wirst"
  },
  i = {
    imageAlt: "Fortnite-Symbol"
  },
  t = {
    title: "Code einlösen",
    description: "Gib einen Code ein, um ihn für dein Konto einzulösen",
    redeem: "Einlösen",
    redeeming: "Wird eingelöst …",
    giftButton: "Diesen Gegenstand einem Freund schenken",
    errors: {
      invalidCode: "Gib einen gültigen, einlösbaren Code ein"
    },
    unclaimed: {
      title: "Nicht abgeholte Geschenke",
      description: "Wähle einen Gegenstand aus, um ihn einzulösen oder zu verschenken",
      loading: "Geschenke werden geladen",
      empty: "Du hast keine nicht abgeholten Gegenstände",
      giftedOn: "Geschenkt am {{date}}"
    },
    claimed: {
      title: "Kürzlich abgeholt",
      description: "Sieh dir die Gegenstände an, die du kürzlich eingelöst hast",
      loading: "Geschenke werden geladen",
      empty: "Du hast keine kürzlich abgeholten Gegenstände",
      claimedOn: "Abgeholt am {{date}}"
    }
  },
  s = {
    back: "Einlösen",
    title: "Gegenstand verschenken",
    friend: {
      title: "Freund auswählen",
      description: "Wähle den Freund aus, dem du dieses Geschenk senden möchtest",
      searchPlaceholder: "Freunde suchen",
      friendsSince: "Befreundet seit {{date, datetime}}",
      empty: "Keine Freunde gefunden"
    },
    letter: {
      title: "Nachricht schreiben",
      description_one: "Füge eine persönliche Nachricht mit bis zu {{count}} Zeichen hinzu",
      description_other: "Füge eine persönliche Nachricht mit bis zu {{count}} Zeichen hinzu",
      giftingTo: "Geschenk an: {{username}}",
      selectFriend: "Geschenk an: Freund auswählen",
      messagePlaceholder: "Schreib hier deine Nachricht",
      giftedOn: "Geschenkt am {{date, datetime}}",
      signaturePlaceholder: "Deine Unterschrift"
    },
    deliver: "Geschenk senden",
    delivering: "Wird gesendet …",
    errors: {
      invalidCode: "Gib einen gültigen, einlösbaren Code ein",
      notConfirmed: "Das Geschenk konnte nicht bestätigt werden. Überprüfe deinen Einlöseverlauf, bevor du es erneut versuchst."
    },
    toast: {
      sent: {
        title: "Geschenk gesendet",
        message: "{{item}} ist unterwegs zu {{username}}."
      }
    }
  },
  r = {
    subtitle: {
      offer: "3 Tage kostenlos testen",
      active: "Testphase aktiv",
      coupon: "Exklusives Angebot"
    },
    claim: "Gratis testen",
    claiming: "Wird aktiviert …",
    expiring: "Läuft ab …",
    used: "Testphase genutzt",
    endedTitle: "Gold-Testphase beendet",
    infoLabel: "Mehr zu diesem Angebot",
    info: {
      coupon: "Danke, dass du die kostenlose Testphase ausprobiert hast! Als kleines Dankeschön bekommst du einen exklusiven Rabattcode für 20 % auf Sovereign Gold.",
      trial: "Die Testphase enthält keine V-Bucks und keine Änderungen des Benutzernamens"
    },
    countdown: {
      days: "Noch {{days}} T. {{hours}} Std.",
      hours: "Noch {{hours}} Std. {{minutes}} Min.",
      minutes: "Noch {{minutes}} Min.",
      seconds: "Noch {{seconds}} Sek."
    },
    coupon: {
      copy: "Gutscheincode kopieren",
      copied: "Gutscheincode kopiert",
      clickToCopy: "Zum Kopieren klicken",
      expires: "Läuft ab · {{countdown}}"
    }
  },
  d = {
    code: {
      title: "Dein Empfehlungscode",
      description: "Ein Freund gibt ihn ein und spielt {{minutes}} Minuten. Ihr bekommt beide {{vbucks}} V-Bucks.",
      copy: "Einladung kopieren",
      copied: "Kopiert",
      invite: "Spiel Sovereign mit mir! Gib beim Erstellen deines Kontos meinen Code {{code}} ein und spiel {{minutes}} Minuten. Wir bekommen beide {{vbucks}} V-Bucks."
    },
    none: "Noch keine Freunde geworben",
    friends_one: "{{count}} Freund geworben",
    friends_other: "{{count}} Freunde geworben",
    next_one: "Noch {{count}} Freund bis {{reward}}.",
    next_other: "Noch {{count}} Freunde bis {{reward}}.",
    allDone: "Du hast alle Belohnungen freigeschaltet.",
    reward: {
      gold7d: "Gold für 7 Tage",
      silver: "Silver für immer",
      gold: "Gold für immer"
    },
    length: {
      gold7d: "7 Tage",
      silver: "Für immer",
      gold: "Für immer"
    },
    unlocked: "Freigeschaltet",
    progress: "{{done}} von {{goal}} Freunden",
    minutes: "{{minutes}} von {{goal}} Min.",
    completed: "Abgeschlossen",
    notCounted: "Zählt nicht",
    referredBy: {
      title: "{{name}} hat dich geworben",
      description: "{{minutes}} von {{goal}} Minuten gespielt. Danach bekommt ihr beide {{vbucks}} V-Bucks."
    },
    loadFailed: "Deine Empfehlungen konnten nicht geladen werden."
  },
  o = {
    title: "Sprache",
    description: "Wähle die Sprache für den Launcher"
  },
  a = {
    title: "Support",
    description: "Öffne ein Ticket und schreib hier mit dem Team. Du bekommst eine Benachrichtigung, wenn es antwortet.",
    newTicket: "Neues Ticket",
    back: "Zurück",
    kind: {
      title: "Welche Art von Problem?",
      gameplay: "Gameplay",
      graphics: "Grafik",
      crash: "Absturz oder Einfrieren",
      lag: "Lag oder Verbindung",
      launcher: "Launcher",
      account: "Konto",
      player: "Spieler melden",
      other: "Sonstiges"
    },
    player: {
      title: "Welcher Spieler?",
      placeholder: "Spielername"
    },
    what: {
      title: "Was ist passiert?",
      description: "Was du gemacht hast, was du gesehen hast und ob es in jedem Match passiert.",
      placeholder: "z. B. Der Boden sieht an Hügeln verzerrt und verschwommen aus, vor allem bei Hollows. Seit heute, in jedem Match."
    },
    shot: {
      title: "Bild oder Video",
      optional: "(optional)",
      description: "Dein neuester Fortnite-Screenshot ist schon dabei. Entferne ihn, wenn er nicht passt.",
      add: "Hinzufügen",
      remove: "Entfernen"
    },
    video: {
      hint: "MP4, MOV, WebM oder MKV, bis 90 MB"
    },
    ask: {
      title: "Das braucht das Team von dir",
      logs: "Logs",
      logsHint: "Werden automatisch gesammelt, einfach senden",
      screenshot: "Bild",
      screenshotHint: "Ein Screenshot oder Foto vom Problem",
      video: "Video",
      choose: "Auswählen",
      sent: "Gesendet"
    },
    files: {
      title: "Was gesendet wird",
      description: "Login-Codes und dein Windows-Benutzername werden aus den Logs entfernt, bevor etwas deinen PC verlässt.",
      notFound: "Auf diesem PC nicht gefunden",
      view: "Ansehen",
      specs: {
        name: "PC-Daten",
        description: "Grafikkarte, Treiber, CPU, RAM, Windows"
      },
      game_logs: {
        name: "Spiel-Logs",
        description: "Deine letzten 3 Matches"
      },
      launcher_log: {
        name: "Launcher-Log",
        description: "Anmeldung, Downloads, Spielstart"
      },
      errors: {
        name: "Fehler",
        description: "Aus deinem letzten Spiel, letzten Absturz und dem Launcher"
      },
      settings: {
        name: "Spieleinstellungen",
        description: "Qualität, Auflösung, FPS-Limit"
      },
      versions: {
        name: "Spielversion",
        description: "Welche Sovereign-Dateien du hast"
      }
    },
    footer: "Tickets gehen nur an das Sovereign-Team.",
    create: "Ticket öffnen",
    send: "Senden",
    sending: "Wird gesendet...",
    status: {
      open: "Wartet auf das Team",
      answered: "Beantwortet",
      closed: "Geschlossen"
    },
    ticket: {
      team: "Sovereign Support",
      you: "Du",
      about: "Über {{name}}",
      uploading: "Wird gesendet... lass den Launcher offen.",
      uploadFailed: "Die Dateien sind nicht angekommen.",
      retry: "Erneut versuchen",
      close: "Ticket schließen",
      closedByTeam: "Das Team hat dieses Ticket geschlossen",
      closedByYou: "Du hast dieses Ticket geschlossen",
      reopened: "Ticket wieder geöffnet",
      placeholder: "Antwort schreiben",
      closedHint: "Dieses Ticket ist geschlossen. Schreib hier, um es wieder zu öffnen.",
      ended: "Dieses Ticket ist geschlossen. Öffne ein neues, wenn du noch Hilfe brauchst.",
      addLogs: "Logs anhängen",
      addMedia: "Bild oder Video anhängen"
    },
    errors: {
      invalid_token: "Bitte melde dich erneut an.",
      rate_limited: "Das war viel in kurzer Zeit. Versuch es später erneut.",
      support_unavailable: "Der Support ist gerade ausgeschaltet. Versuch es später erneut.",
      too_many_open: "Du hast schon 3 offene Tickets. Schließe eins oder schreib dort weiter.",
      ticket_closed: "Dieses Ticket ist geschlossen. Öffne ein neues.",
      ticket_full: "Dieses Ticket ist voll. Öffne ein neues.",
      ticket_not_found: "Dieses Ticket gibt es nicht mehr.",
      files_limited: "Du hast viele Dateien gesendet. Die Nachricht ist angekommen, die Dateien nicht. Versuch es in einer Stunde erneut.",
      network: "Keine Verbindung. Prüfe dein Internet und versuch es erneut.",
      generic: "Etwas ist schiefgelaufen. Versuch es erneut.",
      bad_image: "Das Bild konnte nicht geöffnet werden. Wähle ein PNG oder JPG.",
      bad_video: "Dieses Video geht nicht. Wähle MP4, MOV, WebM oder MKV bis 90 MB.",
      videos_limited: "Das waren genug Videos für heute. Versuch es morgen wieder oder schick ein Bild."
    }
  },
  c = {
    account: e,
    appearance: n,
    item: i,
    redeem: t,
    gift: s,
    freeTrial: r,
    referrals: d,
    language: o,
    support: a
  };
export {
  e as account, n as appearance, c as
  default, r as freeTrial, s as gift, i as item, o as language, t as redeem, d as referrals, a as support
};
