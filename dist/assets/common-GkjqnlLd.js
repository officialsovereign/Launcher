const e = {
    version: "v{{version}}",
    staging: "Staging",
    vbucksIcon: "Icône V-Bucks",
    userMenu: {
      settings: "Paramètres",
      logOut: "Se déconnecter"
    },
    minimize: "Réduire",
    close: "Fermer",
    bell: {
      label: "Notifications",
      clearAll: "Tout effacer",
      empty: "Aucune notification pour le moment",
      now: "maintenant"
    }
  },
  r = {
    roulette: "Roulette",
    drops: "Drops",
    battles: "Combats",
    account: "Compte",
    redeem: "Utiliser un code",
    referrals: "Parrainage",
    appearance: "Apparence",
    language: "Langue",
    home: "Accueil",
    library: "Bibliothèque",
    shop: "Boutique",
    casino: "Casino",
    return: "Retour",
    settings: "Paramètres",
    support: "Support"
  },
  t = {
    title: "Se déconnecter ?",
    body: "Tu devras te reconnecter pour utiliser Sovereign sur cet appareil.",
    cancel: "Annuler",
    confirm: "Se déconnecter"
  },
  n = {
    maintenance: "Maintenance",
    launcherUnavailable: "Launcher indisponible",
    updateRequired: {
      title: "Mise à jour requise",
      body: "Mets à jour le launcher vers la version {{version}} ou plus récente."
    },
    dismiss: "Ignorer"
  },
  i = {
    defaultTitle: {
      success: "Terminé",
      gift: "Cadeau reçu",
      warning: "Attention",
      error: "Une erreur est survenue"
    },
    region: "Notifications",
    dismiss: "Ignorer la notification",
    invite: {
      title: "Invitation à une bataille",
      message: "{{name}} t'invite à une bataille {{format}}",
      join: "Rejoindre pour",
      view: "Voir",
      notEnough: "Pas assez de V-Bucks"
    },
    partyInvite: {
      title: "{{name}} veut jouer",
      message: "Invitation de groupe",
      launch: "Lancer",
      mode: {
        solo: "Solo",
        duos: "Duos",
        trios: "Trios",
        squads: "Sections",
        party: "Groupe"
      }
    },
    noSpace: {
      title: "Pas assez d'espace sur {{drive}}",
      message: "Supprime quelques-uns de tes fichiers pour libérer {{amount}} Go. La mise à jour reprendra toute seule."
    },
    support: {
      reply: "Nouvelle réponse au ticket #{{number}}",
      closed: "Le ticket #{{number}} est fermé",
      closedMessage: "Écris dedans si tu as encore besoin d'aide.",
      open: "Ouvrir le ticket"
    }
  },
  a = {
    close: "Fermer"
  },
  o = {
    purchase: "Acheter",
    confirm: "Confirmer ?",
    owned: "Possédé"
  },
  s = {
    installFailed: "The launcher update could not be installed. Restart the launcher to try again."
  },
  u = {
    joining: "Tu rejoins la partie en tant que spectateur.",
    expired: "Ce lien spectateur a expiré. Relance-le depuis le panneau d'administration.",
    refused: "Impossible de regarder cette partie."
  },
  l = {
    frame: e,
    nav: r,
    logoutConfirm: t,
    statusBanner: n,
    notification: i,
    modal: a,
    heldButton: o,
    updater: s,
    spectate: u
  };
export {
  l as
  default, e as frame, o as heldButton, t as logoutConfirm, a as modal, r as nav, i as notification, u as spectate, n as statusBanner, s as updater
};
