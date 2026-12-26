const e = {
    username: {
      title: "Nome utente",
      description: "Cambia il nome visualizzato dagli altri giocatori",
      change: "Cambia nome utente",
      changing: "Modifica del nome utente...",
      wait: {
        days_one: "Attendi {{count}} giorno",
        days_many: "Attendi {{count}} giorni",
        days_other: "Attendi {{count}} giorni",
        hours_one: "Attendi {{count}} ora",
        hours_many: "Attendi {{count}} ore",
        hours_other: "Attendi {{count}} ore",
        minutes_one: "Attendi {{count}} minuto",
        minutes_many: "Attendi {{count}} minuti",
        minutes_other: "Attendi {{count}} minuti",
        seconds_one: "Attendi {{count}} secondo",
        seconds_many: "Attendi {{count}} secondi",
        seconds_other: "Attendi {{count}} secondi"
      },
      modal: {
        heading: "Ehi <highlight>{{username}},</highlight> pronto a<br/>cambiare qualcosa?",
        placeholder: "Nuovo nome utente",
        ruleLength: "Il nome utente deve avere da 3 a 17 caratteri",
        rulePersonalInfo: "Non includere mai informazioni personali, come il tuo indirizzo o numero di telefono",
        nextChangeOn: "Potrai cambiare di nuovo il tuo nome utente il {{date, datetime}}.",
        agreeUntil: "Capisco che non potrò cambiare di nuovo il mio nome utente fino al {{date, datetime}}."
      },
      errors: {
        notAllowed: "Questo nome utente non è consentito. Usa da 3 a 17 lettere, numeri, spazi, - o _.",
        changeFailed: "Impossibile cambiare il nome utente. Potrebbe essere già in uso."
      }
    },
    password: {
      title: "Password",
      description: "Cambia la password che usi per accedere",
      lastReset: "Ultima reimpostazione della password: {{date, datetime}}",
      neverChanged: "Non hai ancora cambiato la password.",
      currentPlaceholder: "Password attuale",
      newPlaceholder: "Nuova password",
      confirmPlaceholder: "Conferma la nuova password",
      hint: "La nuova password deve avere almeno 8 caratteri",
      change: "Cambia password",
      changing: "Modifica della password...",
      errors: {
        mismatch: "Le password non coincidono",
        sameAsCurrent: "Non può essere uguale alla password attuale",
        changeFailed: "Impossibile aggiornare la password. Riprova."
      }
    },
    linked: {
      title: "Account collegato",
      description: "Visualizza l'email e l'ID dell'account collegati al tuo account",
      show: "Mostra",
      hide: "Nascondi",
      readOnly: "sola lettura",
      email: {
        label: "E-mail Discord e Sovereign",
        show: "Mostra l'email Discord e Sovereign",
        hide: "Nascondi l'email Discord e Sovereign"
      },
      accountId: {
        label: "ID account Sovereign",
        show: "Mostra l'ID account Sovereign",
        hide: "Nascondi l'ID account Sovereign"
      }
    },
    roles: {
      member: "Membro"
    },
    logout: {
      title: "Esci",
      description: "Esci da Sovereign su questo dispositivo",
      button: "Esci"
    },
    toast: {
      usernameUpdated: {
        title: "Nome utente aggiornato",
        message: "Ora sei {{username}}."
      },
      passwordChanged: {
        title: "Password cambiata",
        message: "Usa la nuova password al prossimo accesso."
      }
    }
  },
  i = {
    fontStyle: {
      title: "Stile del testo",
      description: "Scegli come usare le maiuscole nel launcher",
      uppercase: "Testo maiuscolo",
      normal: "Testo normale",
      lowercase: "Testo minuscolo"
    },
    holidayLights: {
      title: "Luci delle feste",
      description: "Mostra luci festive nel launcher"
    },
    scrollbars: {
      title: "Barre di scorrimento",
      description: "Mostra le barre di scorrimento per scorrere anche senza rotellina del mouse"
    },
    holdToPurchase: {
      title: "Tieni premuto per acquistare",
      description: "Tieni premuto il pulsante per acquistare oggetti. Se disattivato, fai clic su Acquista e poi su Conferma"
    },
    temperature: {
      title: "Unità di temperatura",
      description: "Scegli come mostrare le temperature nel widget meteo",
      celsius: "Celsius",
      fahrenheit: "Fahrenheit"
    },
    theme: {
      title: "Tema",
      description: "Scegli il tema di colori del launcher",
      label: "Tema {{name}}",
      names: {
        classic: "Classico",
        hotChocolate: "Cioccolata calda",
        winterMorning: "Mattino d'inverno",
        evergreen: "Sempreverde",
        summerNight: "Notte d'estate",
        pumpkinSpice: "Spezie di zucca"
      }
    },
    silverLocked: "Sbloccalo diventando membro Silver"
  },
  o = {
    imageAlt: "Icona di Fortnite"
  },
  a = {
    title: "Riscatta un codice",
    description: "Inserisci un codice per riscattarlo sul tuo account",
    redeem: "Riscatta",
    redeeming: "Riscatto in corso...",
    giftButton: "Regala questo oggetto a un amico",
    errors: {
      invalidCode: "Inserisci un codice valido che possa essere riscattato"
    },
    unclaimed: {
      title: "Regali non riscattati",
      description: "Seleziona un oggetto per riscattarlo o inviarlo come regalo",
      loading: "Caricamento dei regali",
      empty: "Non hai oggetti non riscattati",
      giftedOn: "Regalato il {{date}}"
    },
    claimed: {
      title: "Riscattati di recente",
      description: "Visualizza gli oggetti che hai riscattato di recente",
      loading: "Caricamento dei regali",
      empty: "Non hai oggetti riscattati di recente",
      claimedOn: "Riscattato il {{date}}"
    }
  },
  t = {
    back: "Riscatta",
    title: "Regala un oggetto",
    friend: {
      title: "Scegli un amico",
      description: "Seleziona l'amico a cui vuoi inviare questo regalo",
      searchPlaceholder: "Cerca amici",
      friendsSince: "Amici dal {{date, datetime}}",
      empty: "Nessun amico trovato"
    },
    letter: {
      title: "Scrivi un messaggio",
      description_one: "Aggiungi un messaggio personale di massimo {{count}} carattere",
      description_many: "Aggiungi un messaggio personale di massimo {{count}} caratteri",
      description_other: "Aggiungi un messaggio personale di massimo {{count}} caratteri",
      giftingTo: "Regalo per: {{username}}",
      selectFriend: "Regalo per: seleziona un amico",
      messagePlaceholder: "Scrivi qui il tuo messaggio",
      giftedOn: "Regalato il {{date, datetime}}",
      signaturePlaceholder: "La tua firma"
    },
    deliver: "Consegna regalo",
    delivering: "Consegna in corso...",
    errors: {
      invalidCode: "Inserisci un codice valido che possa essere riscattato",
      notConfirmed: "Impossibile confermare il regalo. Controlla la cronologia dei riscatti prima di riprovare."
    },
    toast: {
      sent: {
        title: "Regalo inviato",
        message: "{{item}} sta arrivando a {{username}}."
      }
    }
  },
  n = {
    subtitle: {
      offer: "Prova gratuita di 3 giorni",
      active: "Prova attiva",
      coupon: "Offerta esclusiva"
    },
    claim: "Attiva la prova gratuita",
    claiming: "Attivazione…",
    expiring: "In scadenza…",
    used: "Prova già usata",
    endedTitle: "Prova Gold terminata",
    infoLabel: "Maggiori informazioni sull'offerta",
    info: {
      coupon: "Grazie per aver provato la prova gratuita! Come segno di riconoscenza, ecco un codice sconto esclusivo del 20% su Sovereign Gold.",
      trial: "La prova non include V-buck né cambi del nome utente"
    },
    countdown: {
      days: "{{days}}g {{hours}}h rimanenti",
      hours: "{{hours}}h {{minutes}}m rimanenti",
      minutes: "{{minutes}}m rimanenti",
      seconds: "{{seconds}}s rimanenti"
    },
    coupon: {
      copy: "Copia codice coupon",
      copied: "Codice coupon copiato",
      clickToCopy: "Clicca per copiare",
      expires: "Scadenza: {{countdown}}"
    }
  },
  r = {
    code: {
      title: "Il tuo codice invito",
      description: "Un amico lo inserisce e gioca {{minutes}} minuti. Ricevete entrambi {{vbucks}} V-Buck.",
      copy: "Copia invito",
      copied: "Copiato",
      invite: "Gioca a Sovereign con me! Inserisci il mio codice {{code}} quando crei l'account e gioca {{minutes}} minuti. Riceviamo entrambi {{vbucks}} V-Buck."
    },
    none: "Nessun amico invitato finora",
    friends_one: "{{count}} amico invitato",
    friends_many: "{{count}} di amici invitati",
    friends_other: "{{count}} amici invitati",
    next_one: "Ancora {{count}} amico per sbloccare {{reward}}.",
    next_many: "Ancora {{count}} di amici per sbloccare {{reward}}.",
    next_other: "Ancora {{count}} amici per sbloccare {{reward}}.",
    allDone: "Hai sbloccato tutte le ricompense.",
    reward: {
      gold7d: "Gold per 7 giorni",
      silver: "Silver per sempre",
      gold: "Gold per sempre"
    },
    length: {
      gold7d: "7 giorni",
      silver: "Per sempre",
      gold: "Per sempre"
    },
    unlocked: "Sbloccato",
    progress: "{{done}} amici su {{goal}}",
    minutes: "{{minutes}} min su {{goal}}",
    completed: "Completato",
    notCounted: "Non valido",
    referredBy: {
      title: "{{name}} ti ha invitato",
      description: "{{minutes}} minuti giocati su {{goal}}. Poi ricevete entrambi {{vbucks}} V-Buck."
    },
    loadFailed: "Impossibile caricare i tuoi inviti."
  },
  s = {
    title: "Lingua",
    description: "Scegli la lingua del launcher"
  },
  c = {
    title: "Supporto",
    description: "Apri un ticket e parla con il team qui. Ricevi una notifica quando rispondono.",
    newTicket: "Nuovo ticket",
    back: "Indietro",
    kind: {
      title: "Che tipo di problema?",
      gameplay: "Gameplay",
      graphics: "Grafica",
      crash: "Crash o blocco",
      lag: "Lag o connessione",
      launcher: "Launcher",
      account: "Account",
      player: "Segnala un giocatore",
      other: "Altro"
    },
    player: {
      title: "Quale giocatore?",
      placeholder: "Nome del giocatore"
    },
    what: {
      title: "Cosa è successo?",
      description: "Cosa stavi facendo, cosa hai visto e se succede in ogni partita.",
      placeholder: "es. Il terreno sulle colline sembra stirato e sfocato, soprattutto vicino a Hollows. Da oggi, in ogni partita."
    },
    shot: {
      title: "Immagine o video",
      optional: "(facoltativo)",
      description: "Il tuo screenshot di Fortnite più recente è già aggiunto. Rimuovilo se non è quello giusto.",
      add: "Aggiungi",
      remove: "Rimuovi"
    },
    video: {
      hint: "MP4, MOV, WebM o MKV, fino a 90 MB"
    },
    ask: {
      title: "Il team ha bisogno di questo",
      logs: "Log",
      logsHint: "Raccolti per te, premi solo Invia",
      screenshot: "Immagine",
      screenshotHint: "Uno screenshot o una foto del problema",
      video: "Video",
      choose: "Scegli",
      sent: "Inviato"
    },
    files: {
      title: "Cosa viene inviato",
      description: "I codici di accesso e il tuo nome utente di Windows vengono rimossi dai log prima che qualcosa lasci il PC.",
      notFound: "Non trovato su questo PC",
      view: "Vedi",
      specs: {
        name: "Dati del PC",
        description: "Scheda video, driver, CPU, RAM, Windows"
      },
      game_logs: {
        name: "Log di gioco",
        description: "Le tue ultime 3 partite"
      },
      launcher_log: {
        name: "Log del launcher",
        description: "Accesso, download, avvio del gioco"
      },
      errors: {
        name: "Errori",
        description: "Dalla tua ultima partita, dall'ultimo crash e dal launcher"
      },
      settings: {
        name: "Impostazioni di gioco",
        description: "Qualità, risoluzione, limite FPS"
      },
      versions: {
        name: "Versione del gioco",
        description: "Quali file Sovereign hai"
      }
    },
    footer: "I ticket arrivano solo al team di Sovereign.",
    create: "Apri ticket",
    send: "Invia",
    sending: "Invio...",
    status: {
      open: "In attesa del team",
      answered: "Risposto",
      closed: "Chiuso"
    },
    ticket: {
      team: "Supporto Sovereign",
      you: "Tu",
      about: "Riguarda {{name}}",
      uploading: "Invio... tieni aperto il launcher.",
      uploadFailed: "I file non sono arrivati.",
      retry: "Riprova",
      close: "Chiudi ticket",
      closedByTeam: "Il team ha chiuso questo ticket",
      closedByYou: "Hai chiuso questo ticket",
      reopened: "Ticket riaperto",
      placeholder: "Scrivi una risposta",
      closedHint: "Questo ticket è chiuso. Scrivi qui per riaprirlo.",
      ended: "Questo ticket è chiuso. Aprine uno nuovo se ti serve ancora aiuto.",
      addLogs: "Aggiungi log",
      addMedia: "Aggiungi immagine o video"
    },
    errors: {
      invalid_token: "Accedi di nuovo.",
      rate_limited: "Hai inviato molto in poco tempo. Riprova più tardi.",
      support_unavailable: "Il supporto è disattivato al momento. Riprova più tardi.",
      too_many_open: "Hai già 3 ticket aperti. Chiudine uno o scrivi lì.",
      ticket_closed: "Questo ticket è chiuso. Aprine uno nuovo.",
      ticket_full: "Questo ticket è pieno. Aprine uno nuovo.",
      ticket_not_found: "Questo ticket non esiste più.",
      files_limited: "Hai inviato molti file. Il messaggio è arrivato, i file no. Riprova tra un'ora.",
      network: "Nessuna connessione. Controlla internet e riprova.",
      generic: "Qualcosa è andato storto. Riprova.",
      bad_image: "Impossibile aprire l'immagine. Scegli un PNG o JPG.",
      bad_video: "Questo video non va bene. Scegli un MP4, MOV, WebM o MKV fino a 90 MB.",
      videos_limited: "Abbastanza video per oggi. Riprova domani o invia un'immagine."
    }
  },
  l = {
    account: e,
    appearance: i,
    item: o,
    redeem: a,
    gift: t,
    freeTrial: n,
    referrals: r,
    language: s,
    support: c
  };
export {
  e as account, i as appearance, l as
  default, n as freeTrial, t as gift, o as item, s as language, a as redeem, r as referrals, c as support
};
