const e = {
    username: {
      title: "Nom d'utilisateur",
      description: "Modifie le nom d'affichage que voient les autres joueurs",
      change: "Changer de nom d'utilisateur",
      changing: "Changement du nom d'utilisateur…",
      wait: {
        days_one: "Encore {{count}} jour",
        days_many: "Encore {{count}} jours",
        days_other: "Encore {{count}} jours",
        hours_one: "Encore {{count}} heure",
        hours_many: "Encore {{count}} heures",
        hours_other: "Encore {{count}} heures",
        minutes_one: "Encore {{count}} minute",
        minutes_many: "Encore {{count}} minutes",
        minutes_other: "Encore {{count}} minutes",
        seconds_one: "Encore {{count}} seconde",
        seconds_many: "Encore {{count}} secondes",
        seconds_other: "Encore {{count}} secondes"
      },
      modal: {
        heading: "Salut <highlight>{{username}},</highlight> prêt pour<br/>du changement ?",
        placeholder: "Nouveau nom d'utilisateur",
        ruleLength: "Ton nom d'utilisateur doit contenir entre 3 et 17 caractères",
        rulePersonalInfo: "N'indique jamais d'informations personnelles, comme ton adresse ou ton numéro de téléphone",
        nextChangeOn: "Tu pourras de nouveau changer ton nom d'utilisateur le {{date, datetime}}.",
        agreeUntil: "Je comprends que je ne pourrai pas changer mon nom d'utilisateur avant le {{date, datetime}}."
      },
      errors: {
        notAllowed: "Ce nom d'utilisateur n'est pas autorisé. Utilise de 3 à 17 lettres, chiffres, espaces, - ou _.",
        changeFailed: "Impossible de changer ton nom d'utilisateur. Il est peut-être déjà pris."
      }
    },
    password: {
      title: "Mot de passe",
      description: "Change le mot de passe que tu utilises pour te connecter",
      lastReset: "Mot de passe modifié pour la dernière fois le {{date, datetime}}",
      neverChanged: "Tu n'as pas encore changé ton mot de passe.",
      currentPlaceholder: "Mot de passe actuel",
      newPlaceholder: "Nouveau mot de passe",
      confirmPlaceholder: "Confirmer le nouveau mot de passe",
      hint: "Ton nouveau mot de passe doit contenir au moins 8 caractères",
      change: "Changer de mot de passe",
      changing: "Changement du mot de passe…",
      errors: {
        mismatch: "Les mots de passe ne correspondent pas",
        sameAsCurrent: "Doit être différent du mot de passe actuel",
        changeFailed: "Impossible de mettre à jour ton mot de passe. Réessaie."
      }
    },
    linked: {
      title: "Compte lié",
      description: "Consulte l'adresse e-mail et l'ID de compte associés à ton compte",
      show: "Afficher",
      hide: "Masquer",
      readOnly: "lecture seule",
      email: {
        label: "E-mail Discord et Sovereign",
        show: "Afficher l'e-mail Discord et Sovereign",
        hide: "Masquer l'e-mail Discord et Sovereign"
      },
      accountId: {
        label: "ID de compte Sovereign",
        show: "Afficher l'ID de compte Sovereign",
        hide: "Masquer l'ID de compte Sovereign"
      }
    },
    roles: {
      member: "Membre"
    },
    logout: {
      title: "Se déconnecter",
      description: "Déconnecte-toi de Sovereign sur cet appareil",
      button: "Se déconnecter"
    },
    toast: {
      usernameUpdated: {
        title: "Nom d'utilisateur mis à jour",
        message: "Tu t'appelles désormais {{username}}."
      },
      passwordChanged: {
        title: "Mot de passe changé",
        message: "Utilise ton nouveau mot de passe lors de ta prochaine connexion."
      }
    }
  },
  t = {
    fontStyle: {
      title: "Style de police",
      description: "Choisis la casse du texte dans le launcher",
      uppercase: "Majuscules",
      normal: "Normal",
      lowercase: "Minuscules"
    },
    holidayLights: {
      title: "Guirlandes festives",
      description: "Affiche des guirlandes festives dans le launcher"
    },
    scrollbars: {
      title: "Barres de défilement",
      description: "Afficher les barres de défilement pour faire défiler sans molette"
    },
    holdToPurchase: {
      title: "Maintenir pour acheter",
      description: "Maintenez le bouton pour acheter des objets. Désactivé : cliquez sur Acheter, puis sur Confirmer"
    },
    temperature: {
      title: "Unité de température",
      description: "Choisis comment les températures s'affichent dans le widget météo",
      celsius: "Celsius",
      fahrenheit: "Fahrenheit"
    },
    theme: {
      title: "Thème",
      description: "Choisis le thème de couleurs du launcher",
      label: "Thème {{name}}",
      names: {
        classic: "Classique",
        hotChocolate: "Chocolat chaud",
        winterMorning: "Matin d'hiver",
        evergreen: "Sapin",
        summerNight: "Nuit d'été",
        pumpkinSpice: "Épices de citrouille"
      }
    },
    silverLocked: "Débloque-le en devenant membre Silver"
  },
  i = {
    imageAlt: "Icône Fortnite"
  },
  o = {
    title: "Utiliser un code",
    description: "Saisis un code pour l'utiliser sur ton compte",
    redeem: "Valider",
    redeeming: "Validation…",
    giftButton: "Offrir cet objet à un ami",
    errors: {
      invalidCode: "Saisis un code valide pouvant être utilisé"
    },
    unclaimed: {
      title: "Cadeaux non récupérés",
      description: "Sélectionne un objet pour l'utiliser ou l'offrir",
      loading: "Chargement des cadeaux",
      empty: "Tu n'as aucun objet non récupéré",
      giftedOn: "Offert le {{date}}"
    },
    claimed: {
      title: "Récupérés récemment",
      description: "Consulte les objets que tu as récupérés récemment",
      loading: "Chargement des cadeaux",
      empty: "Tu n'as récupéré aucun objet récemment",
      claimedOn: "Récupéré le {{date}}"
    }
  },
  s = {
    back: "Utiliser un code",
    title: "Offrir un objet",
    friend: {
      title: "Choisis un ami",
      description: "Sélectionne l'ami à qui tu veux offrir ce cadeau",
      searchPlaceholder: "Rechercher des amis",
      friendsSince: "Amis depuis le {{date, datetime}}",
      empty: "Aucun ami trouvé"
    },
    letter: {
      title: "Écris un message",
      description_one: "Ajoute un message personnel de {{count}} caractère maximum",
      description_many: "Ajoute un message personnel de {{count}} caractères maximum",
      description_other: "Ajoute un message personnel de {{count}} caractères maximum",
      giftingTo: "Cadeau pour : {{username}}",
      selectFriend: "Cadeau pour : choisis un ami",
      messagePlaceholder: "Écris ton message ici",
      giftedOn: "Offert le {{date, datetime}}",
      signaturePlaceholder: "Ta signature"
    },
    deliver: "Envoyer le cadeau",
    delivering: "Envoi…",
    errors: {
      invalidCode: "Saisis un code valide pouvant être utilisé",
      notConfirmed: "Le cadeau n'a pas pu être confirmé. Vérifie ton historique avant de réessayer."
    },
    toast: {
      sent: {
        title: "Cadeau envoyé",
        message: "{{item}} est en route vers {{username}}."
      }
    }
  },
  n = {
    subtitle: {
      offer: "Essai gratuit de 3 jours",
      active: "Essai en cours",
      coupon: "Offre exclusive"
    },
    claim: "Essayer gratuitement",
    claiming: "Activation…",
    expiring: "Expiration…",
    used: "Essai utilisé",
    endedTitle: "Essai Gold terminé",
    infoLabel: "En savoir plus sur cette offre",
    info: {
      coupon: "Merci d'avoir testé l'essai gratuit ! Pour te remercier, voici un code de réduction exclusif de 20 % sur Sovereign Gold.",
      trial: "L'essai n'inclut ni V-Bucks ni changement de nom d'utilisateur"
    },
    countdown: {
      days: "Il reste {{days}} j {{hours}} h",
      hours: "Il reste {{hours}} h {{minutes}} min",
      minutes: "Il reste {{minutes}} min",
      seconds: "Il reste {{seconds}} s"
    },
    coupon: {
      copy: "Copier le code promo",
      copied: "Code promo copié",
      clickToCopy: "Clique pour copier",
      expires: "Expire · {{countdown}}"
    }
  },
  r = {
    code: {
      title: "Ton code de parrainage",
      description: "Un ami le saisit et joue {{minutes}} minutes. Vous recevez tous les deux {{vbucks}} V-Bucks.",
      copy: "Copier l'invitation",
      copied: "Copiée",
      invite: "Joue à Sovereign avec moi ! Saisis mon code {{code}} en créant ton compte et joue {{minutes}} minutes. On reçoit tous les deux {{vbucks}} V-Bucks."
    },
    none: "Aucun ami parrainé pour l'instant",
    friends_one: "{{count}} ami parrainé",
    friends_many: "{{count}} d'amis parrainés",
    friends_other: "{{count}} amis parrainés",
    next_one: "Encore {{count}} ami pour débloquer {{reward}}.",
    next_many: "Encore {{count}} d'amis pour débloquer {{reward}}.",
    next_other: "Encore {{count}} amis pour débloquer {{reward}}.",
    allDone: "Tu as débloqué toutes les récompenses.",
    reward: {
      gold7d: "Gold pendant 7 jours",
      silver: "Silver à vie",
      gold: "Gold à vie"
    },
    length: {
      gold7d: "7 jours",
      silver: "À vie",
      gold: "À vie"
    },
    unlocked: "Débloqué",
    progress: "{{done}} amis sur {{goal}}",
    minutes: "{{minutes}} min sur {{goal}}",
    completed: "Terminé",
    notCounted: "Non compté",
    referredBy: {
      title: "{{name}} t'a parrainé",
      description: "{{minutes}} minutes jouées sur {{goal}}. Ensuite, vous recevez tous les deux {{vbucks}} V-Bucks."
    },
    loadFailed: "Impossible de charger tes parrainages."
  },
  a = {
    title: "Langue",
    description: "Choisis la langue du launcher"
  },
  u = {
    title: "Support",
    description: "Ouvre un ticket et parle avec l'équipe ici. Tu reçois une notification quand elle répond.",
    newTicket: "Nouveau ticket",
    back: "Retour",
    kind: {
      title: "Quel genre de problème ?",
      gameplay: "Gameplay",
      graphics: "Graphismes",
      crash: "Plantage ou gel",
      lag: "Lag ou connexion",
      launcher: "Launcher",
      account: "Compte",
      player: "Signaler un joueur",
      other: "Autre"
    },
    player: {
      title: "Quel joueur ?",
      placeholder: "Nom du joueur"
    },
    what: {
      title: "Que s'est-il passé ?",
      description: "Ce que tu faisais, ce que tu as vu, et si ça arrive à chaque partie.",
      placeholder: "ex. Le sol paraît étiré et flou sur les collines, surtout près de Hollows. Depuis aujourd'hui, à chaque partie."
    },
    shot: {
      title: "Image ou vidéo",
      optional: "(facultatif)",
      description: "Ta dernière capture d'écran Fortnite est déjà ajoutée. Retire-la si ce n'est pas la bonne.",
      add: "Ajouter",
      remove: "Retirer"
    },
    video: {
      hint: "MP4, MOV, WebM ou MKV, jusqu'à 90 Mo"
    },
    ask: {
      title: "L'équipe a besoin de ceci",
      logs: "Journaux",
      logsHint: "Récupérés pour toi, appuie sur Envoyer",
      screenshot: "Image",
      screenshotHint: "Une capture ou une photo du problème",
      video: "Vidéo",
      choose: "Choisir",
      sent: "Envoyé"
    },
    files: {
      title: "Ce qui est envoyé",
      description: "Les codes de connexion et ton nom d'utilisateur Windows sont retirés des journaux avant que quoi que ce soit quitte ton PC.",
      notFound: "Introuvable sur ce PC",
      view: "Voir",
      specs: {
        name: "Infos PC",
        description: "Carte graphique, pilote, CPU, RAM, Windows"
      },
      game_logs: {
        name: "Journaux de jeu",
        description: "Tes 3 dernières parties"
      },
      launcher_log: {
        name: "Journal du launcher",
        description: "Connexion, téléchargements, lancement du jeu"
      },
      errors: {
        name: "Erreurs",
        description: "De ta dernière partie, ton dernier plantage et du launcher"
      },
      settings: {
        name: "Paramètres du jeu",
        description: "Qualité, résolution, limite d'IPS"
      },
      versions: {
        name: "Version du jeu",
        description: "Les fichiers Sovereign que tu as"
      }
    },
    footer: "Les tickets vont uniquement à l'équipe Sovereign.",
    create: "Ouvrir le ticket",
    send: "Envoyer",
    sending: "Envoi...",
    status: {
      open: "En attente de l'équipe",
      answered: "Répondu",
      closed: "Fermé"
    },
    ticket: {
      team: "Support Sovereign",
      you: "Toi",
      about: "À propos de {{name}}",
      uploading: "Envoi... laisse le launcher ouvert.",
      uploadFailed: "Les fichiers ne sont pas arrivés.",
      retry: "Réessayer",
      close: "Fermer le ticket",
      closedByTeam: "L'équipe a fermé ce ticket",
      closedByYou: "Tu as fermé ce ticket",
      reopened: "Ticket rouvert",
      placeholder: "Écris une réponse",
      closedHint: "Ce ticket est fermé. Écris ici pour le rouvrir.",
      ended: "Ce ticket est fermé. Ouvres-en un nouveau si tu as encore besoin d'aide.",
      addLogs: "Ajouter les journaux",
      addMedia: "Ajouter une image ou une vidéo"
    },
    errors: {
      invalid_token: "Reconnecte-toi.",
      rate_limited: "Ça fait beaucoup en peu de temps. Réessaie plus tard.",
      support_unavailable: "Le support est désactivé pour le moment. Réessaie plus tard.",
      too_many_open: "Tu as déjà 3 tickets ouverts. Fermes-en un ou écris dedans.",
      ticket_closed: "Ce ticket est fermé. Ouvres-en un nouveau.",
      ticket_full: "Ce ticket est plein. Ouvres-en un nouveau.",
      ticket_not_found: "Ce ticket n'existe plus.",
      files_limited: "Tu as envoyé beaucoup de fichiers. Le message est arrivé, mais pas les fichiers. Réessaie dans une heure.",
      network: "Pas de connexion. Vérifie ton internet et réessaie.",
      generic: "Un problème est survenu. Réessaie.",
      bad_image: "Impossible d'ouvrir cette image. Choisis un PNG ou un JPG.",
      bad_video: "Cette vidéo ne convient pas. Choisis un MP4, MOV, WebM ou MKV de 90 Mo maximum.",
      videos_limited: "Assez de vidéos pour aujourd'hui. Réessaie demain ou envoie une image."
    }
  },
  d = {
    account: e,
    appearance: t,
    item: i,
    redeem: o,
    gift: s,
    freeTrial: n,
    referrals: r,
    language: a,
    support: u
  };
export {
  e as account, t as appearance, d as
  default, n as freeTrial, s as gift, i as item, a as language, o as redeem, r as referrals, u as support
};
