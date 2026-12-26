const e = {
    title: "<highlight>Conditions</highlight> de Sovereign",
    lastUpdated: "Dernière mise à jour : {{date, datetime(year: numeric; month: long; day: numeric)}}",
    lead: "Lis ces Conditions avant de continuer. En utilisant Sovereign, tu acceptes les règles, avertissements, informations de confidentialité et contrôles anti-abus ci-dessous.",
    sections: {
      whatIs: {
        title: "1. Ce qu'est Sovereign",
        p1: "Sovereign est un launcher communautaire et un service en ligne indépendants, proposant des comptes, du matchmaking, des services de support au jeu, des récompenses virtuelles, des fonctions de boutique et d'utilisation de codes, des drops, une inscription liée à Discord, des signalements, des outils de modération et d'autres fonctionnalités communautaires.",
        p2: "Sovereign est fourni à des fins de divertissement et d'usage communautaire. Les fonctionnalités peuvent changer, cesser de fonctionner, être réinitialisées, supprimées ou devenir indisponibles à tout moment."
      },
      epicDisclaimer: {
        title: "2. Avertissement concernant Epic Games et Fortnite",
        p1: "Sovereign n'est ni créé, ni sponsorisé, ni approuvé, ni soutenu, ni maintenu, ni publié, ni exploité par Epic Games, Inc. ou l'une de ses sociétés affiliées. Sovereign n'est pas Fortnite et n'est pas un service officiel de Fortnite.",
        p2: "Epic Games, Fortnite, Unreal Engine, les V-Bucks ainsi que les noms, marques, illustrations, éléments de jeu et contenus associés appartiennent à Epic Games ou à ses concédants de licence. Les références qui y sont faites servent uniquement à des fins de compatibilité, d'identification, de contexte communautaire ou de fan, ou de description.",
        p3: "Tu es responsable du respect des conditions applicables à ton compte Epic Games officiel, à ton installation de Fortnite ou aux logiciels Epic."
      },
      communityFunded: {
        title: "3. Financement par la communauté",
        p1: "Sovereign a vocation à fonctionner grâce au financement de la communauté, sans but lucratif privé. Les contributions, packs, parrainages, dons ou fonds similaires sont destinés à être réinvestis dans l'hébergement, la bande passante, la sécurité, le développement, la modération, les outils, les récompenses et la maintenance.",
        p2: "Sauf publication séparée par Sovereign d'informations officielles d'enregistrement, cela ne signifie pas que Sovereign est une association caritative déclarée, un organisme exonéré d'impôts ou une entité à but non lucratif légalement constituée. Les contributions peuvent ne pas être déductibles des impôts."
      },
      accounts: {
        title: "4. Comptes et connexion Discord",
        p1: "Tu peux avoir besoin d'un compte Sovereign et d'un compte Discord lié pour utiliser le service. L'inscription peut utiliser des informations Discord comme ton identifiant d'utilisateur Discord, ton nom d'utilisateur, ton avatar, ton adresse e-mail, tes serveurs, le statut de ton authentification à deux facteurs et des contrôles d'éligibilité.",
        p2: "Tu es responsable de ton compte, de ton mot de passe, de ton appareil, de ton compte Discord lié et de tout ce qui se passe via ton compte. Ne partage, ne vends, ne transfère pas de compte et n'en utilise pas pour contourner des restrictions."
      },
      rules: {
        title: "5. Règles du service",
        p1: "Tu t'engages à ne pas tricher, utiliser de hacks ou d'outils non autorisés, modifier le launcher, falsifier les contrôles d'appareil, contourner les systèmes de sécurité, échapper aux bannissements, exploiter des bugs, attaquer les serveurs, surcharger les points d'accès, harceler d'autres utilisateurs, arnaquer, te faire passer pour un membre du staff, envoyer de faux signalements ou abuser des systèmes de Sovereign.",
        p2: "Toute infraction peut entraîner des avertissements, la perte d'avantages, un matchmaking restreint, des déconnexions, des suspensions, des bannissements ou d'autres mesures de modération."
      },
      deviceIntegrity: {
        title: "6. HWID, intégrité de l'appareil et contrôles anti-abus",
        p1: "Sovereign utilise des contrôles HWID et d'intégrité de l'appareil pour protéger le service contre la triche, le contournement de bannissement, l'usurpation, la falsification, l'abus de comptes multiples, la fraude et les attaques.",
        p2: "Lorsque tu te connectes ou lances le jeu, le launcher et le backend peuvent collecter, générer, comparer, transmettre et stocker des données d'appareil et d'intégrité. Cela peut inclure des empreintes d'appareil, des identifiants matériels, des signaux du firmware et du système d'exploitation, des signaux relatifs aux pilotes, au réseau, aux périphériques et à l'état de sécurité, des indicateurs de falsification et de virtualisation, des instantanés de vérification, des hachages, des résumés, le contexte du compte et de la session, ainsi que des informations sur la version du launcher.",
        p3: "Pour des raisons de sécurité, Sovereign ne publie pas la liste exacte des données collectées, la logique de correspondance, la pondération des champs, les méthodes, les seuils ni les déclencheurs internes de bannissement. Publier ces détails aiderait à contourner les protections.",
        p4: "Sovereign n'a pas vocation à collecter tes documents privés, ton historique de navigation, des mots de passe sans rapport, tes frappes au clavier, des captures d'écran sans rapport ou des enregistrements vocaux ou audio sans rapport."
      },
      data: {
        title: "7. Données que nous utilisons",
        p1: "Selon ton utilisation de Sovereign, nous pouvons traiter des données de compte, des données d'inscription Discord, des données de jeu et de service, des signalements, des récompenses virtuelles, l'activité en boutique, le contexte des contributions, les dossiers de support et de modération, les journaux de connexion, des diagnostics, des données techniques et des données d'intégrité de l'appareil.",
        p2: "Nous utilisons ces données pour fournir le service, authentifier les utilisateurs, gérer le matchmaking, traiter les récompenses et avantages, prévenir les abus, examiner les signalements, modérer la communauté, sécuriser le launcher et le backend, faire respecter ces Conditions et communiquer avec les utilisateurs."
      },
      reports: {
        title: "8. Signalements et modération",
        p1: "Les signalements peuvent inclure l'auteur du signalement, le joueur signalé, le motif, des détails, un horodatage, un identifiant de signalement et les identifiants de compte associés. Ils peuvent être transmis aux systèmes du staff ou à des salons Discord pour examen.",
        p2: "Un signalement marqué comme anonyme peut limiter ce que les autres joueurs voient, mais ne garantit pas l'anonymat vis-à-vis du staff, des administrateurs, des systèmes de sécurité ou des journaux de Sovereign."
      },
      virtualItems: {
        title: "9. Objets virtuels, soldes, récompenses et avantages",
        p1: "Les soldes virtuels, objets, cosmétiques, drops, récompenses, coupons, niveaux d'accès et avantages de Sovereign n'existent qu'au sein de Sovereign, sauf mention contraire explicite.",
        p2: "Ce ne sont pas des V-Bucks officiels d'Epic, ni des achats Fortnite officiels, ni une monnaie légale. Ils n'ont aucune valeur monétaire et ne peuvent pas être échangés contre de l'argent ou des produits officiels d'Epic.",
        p3: "Nous pouvons modifier, rééquilibrer, retirer, faire expirer, réinitialiser ou supprimer des objets virtuels, soldes, avantages, récompenses, coupons ou niveaux d'accès pour des raisons techniques, de modération, juridiques, de sécurité ou opérationnelles."
      },
      payments: {
        title: "10. Contributions et paiements",
        p1: "Sovereign peut utiliser des services tiers comme SellAuth ou d'autres prestataires de paiement pour les packs de soutien, contributions, coupons ou avantages d'accès. Ces tiers peuvent avoir leurs propres conditions, politiques de confidentialité, frais, règles de remboursement, contrôles anti-fraude et procédures de support.",
        p2: "Sauf obligation légale ou politique contraire du prestataire de paiement, les contributions et paiements de packs de soutien sont définitifs. Les avantages d'accès peuvent être refusés ou retirés en cas de rétrofacturation, fraude, abus, triche, contournement de bannissement, violation de ces Conditions ou risque de sécurité."
      },
      retention: {
        title: "11. Conservation et sécurité",
        p1: "Nous conservons les données aussi longtemps que raisonnablement nécessaire pour exploiter Sovereign, fournir les comptes et récompenses, assurer le support, tenir des registres, respecter la loi et protéger le service.",
        p2: "Les données relatives à la sécurité, aux bannissements, à la fraude, à l'intégrité des appareils, aux signalements et à la prévention des abus peuvent être conservées plus longtemps que les données de compte ordinaires lorsque c'est nécessaire pour empêcher les abus répétés ou protéger la communauté."
      },
      liability: {
        title: "12. Disponibilité et responsabilité",
        p1: "Sovereign est fourni en l'état et selon sa disponibilité. Nous pouvons mettre à jour, corriger, interrompre, limiter, migrer, réinitialiser, arrêter ou fermer toute partie du service à tout moment.",
        p2: "Dans toute la mesure permise par la loi, Sovereign et ses exploitants, membres du staff, contributeurs et prestataires ne sont pas responsables des dommages indirects, pertes de données, pertes d'accès, pertes d'objets virtuels, interruptions de service, restrictions de compte, problèmes d'appareil ou actions de tiers liés à ton utilisation de Sovereign."
      },
      changes: {
        title: "13. Modifications et contact",
        p1: "Nous pouvons mettre à jour ces Conditions de temps à autre. Si tu continues à utiliser Sovereign après leur mise à jour, tu acceptes les Conditions mises à jour.",
        p2: "Pour le support, les questions sur ton compte ou la modération, ou les demandes relatives à tes données, utilise le salon Discord ou de support officiel publié par l'équipe Sovereign."
      }
    },
    hint: {
      preview: "Fais défiler les Conditions pour les consulter.",
      atEnd: "Tu as atteint la fin. Tu peux accepter et continuer.",
      scroll: "Fais défiler jusqu'en bas pour pouvoir accepter."
    },
    close: "Fermer",
    logOut: "Se déconnecter",
    accept: "Accepter et continuer"
  },
  s = {
    failedGeneric: "Échec de la vérification. Redémarre Sovereign et réessaie.",
    insufficientData: "Sovereign n'a pas pu collecter suffisamment d'identifiants matériels stables sur ce PC. Redémarre Windows, lance le launcher normalement et réessaie.",
    insufficientDataFound: "Sovereign n'a pas pu collecter suffisamment d'identifiants matériels stables sur ce PC ({{found}}/2 trouvés). Redémarre Windows, lance le launcher normalement et réessaie.",
    vmDetected: "Les machines virtuelles ne sont pas prises en charge par Sovereign.",
    unreachable: "Impossible de joindre le serveur de vérification. Vérifie ta connexion, ton VPN ou ton pare-feu, puis réessaie.",
    rejected: "Le serveur de vérification a refusé cette session. Redémarre Sovereign et réessaie.",
    rejectedReason: "Le serveur de vérification a refusé cette session ({{reason}}). Redémarre Sovereign et réessaie.",
    unexpectedStatus: "Le serveur de vérification a renvoyé une réponse non prise en charge. Mets à jour Sovereign et réessaie.",
    preparationFailed: "La préparation du launcher a échoué. Réessaie.",
    failedDetail: "Échec de la vérification : {{detail}}",
    errorDetail: "Erreur : {{detail}}",
    failedTitle: "Échec de la <highlight>vérification</highlight>",
    retry: "Réessayer",
    logOut: "Se déconnecter"
  },
  t = {
    title: "Préparation du <highlight>launcher…</highlight>",
    descriptionProgress: "Sovereign prépare tout. Cela peut prendre quelques secondes.",
    description: "Patiente pendant que Sovereign prépare ta session.",
    phase: {
      preparingLauncher: "Préparation du launcher",
      checkingReadiness: "Vérification avant lancement",
      finalizingSession: "Finalisation de la session",
      startingLauncher: "Démarrage du launcher"
    }
  },
  i = {
    title: "Exigences de <highlight>sécurité.</highlight>",
    description: "Active ces paramètres de sécurité du firmware avant de lancer Sovereign.",
    pill: {
      ready: "Prêt",
      notSupported: "Non pris en charge",
      required: "Requis"
    },
    tpm: {
      label: "TPM 2.0",
      detected: "Version {{version}}.0 détectée",
      unsupported: "Ton matériel n'a pas de puce TPM compatible : cette exigence est levée.",
      missing: "Non détecté ou désactivé dans le BIOS/UEFI"
    },
    secureBoot: {
      label: "Secure Boot",
      enabled: "Activé",
      unsupported: "Ton système ne prend pas en charge Secure Boot : cette exigence est levée.",
      disabled: "Désactivé. Active Secure Boot dans les paramètres du firmware de ton BIOS/UEFI."
    },
    guideLink: "Ouvrir les guides de configuration",
    retry: "Réessayer",
    logOut: "Se déconnecter"
  },
  n = {
    multiAccountTitle: "Plusieurs <highlight>comptes détectés</highlight>",
    title: "Tu es <highlight>banni.</highlight>",
    multiAccountDescription: "Connecte-toi avec ton compte d'origine. Ne partage pas de compte et n'utilise pas d'autres comptes. Pour obtenir de l'aide, contacte le staff.",
    defaultReason: "Ton appareil a été banni de Sovereign.",
    logOut: "Se déconnecter"
  },
  r = {
    title: "Tu es <highlight>hors ligne.</highlight>",
    description: "Sovereign n'a pas pu établir de connexion Internet. Vérifie ta connexion et réessaie."
  },
  o = {
    title: "Sovereign est <br/> actuellement en <highlight>phase de test</highlight>",
    becomeTester: "Tu veux <br/> devenir testeur ? Clique ici pour en savoir plus",
    loggedInAs: "actuellement connecté en tant que {{username}}",
    logOut: "Se déconnecter"
  },
  a = {
    title: "Le launcher <br/> est en cours de <highlight>mise à jour</highlight>",
    description: "Ne ferme pas le launcher <br/> et patiente, cela peut prendre un moment."
  },
  u = {
    title: "Un ami <br/> <highlight>t’a invité ?</highlight>",
    description: "Saisis son code. Après 90 minutes de jeu, <br/> vous recevez tous les deux 2 500 V-Bucks.",
    placeholder: "Code de parrainage",
    skip: "Passer",
    submit: "Continuer",
    linked: {
      title: "<highlight>{{name}}</highlight> et toi <br/> êtes liés",
      description: "Joue 90 minutes et recevez tous les deux 2 500 V-Bucks. <br/> Suis ta progression dans les paramètres.",
      submit: "C’est parti"
    }
  },
  l = {
    title: "Le Bus de combat <br/> t'attend bientôt, <highlight>{{username}}</highlight>",
    description: "Avant de continuer, assurons-nous que ton compte est <br/> sécurisé. Commence par créer un mot de passe robuste.",
    newPasswordPlaceholder: "Nouveau mot de passe",
    confirmPasswordPlaceholder: "Confirmer le mot de passe",
    submit: "Définir le mot de passe",
    failed: "La mise à jour du mot de passe a échoué."
  },
  c = {
    waitingTitle: "En attente des <br/> <highlight>informations</highlight> de retour",
    waitingDescription: "Termine les étapes <br/> sur la page qui s'est ouverte dans ton navigateur.",
    cancel: "Annuler"
  },
  d = {
    slogan: "<gradient>Forme ton escouade et </gradient><highlight>ravive</highlight><gradient> <br/> la flamme de Fortnite</gradient>",
    description: "Lance-toi avec Sovereign et découvre <br/> les souvenirs que l'avenir te réserve",
    discordButton: "Se connecter avec Discord",
    separator: "ou continuer avec",
    placeholder: {
      email: "E-mail",
      password: "Mot de passe",
      incorrectPassword: "Mot de passe incorrect",
      incorrectEmailOrPassword: "E-mail ou mot de passe incorrect",
      cleared: "..."
    },
    signIn: "Se connecter",
    signingIn: "Connexion…",
    signUp: "Pas encore de compte ? Inscris-toi",
    termsLink: "Conditions d'utilisation"
  },
  p = {
    unableToConnect: "Impossible de se connecter au serveur. Réessaie plus tard.",
    generic: "Une erreur est survenue"
  },
  m = {
    terms: e,
    verification: s,
    preparing: t,
    requirements: i,
    banned: n,
    offline: r,
    testing: o,
    updating: a,
    referral: u,
    newPassword: l,
    discord: c,
    form: d,
    error: p
  };
export {
  n as banned, m as
  default, c as discord, p as error, d as form, l as newPassword, r as offline, t as preparing, u as referral, i as requirements, e as terms, o as testing, a as updating, s as verification
};
