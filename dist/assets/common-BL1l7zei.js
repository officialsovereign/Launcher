const e = {
    version: "v{{version}}",
    staging: "Staging",
    vbucksIcon: "Icono de paVos",
    userMenu: {
      settings: "Configuración",
      logOut: "Cerrar sesión"
    },
    minimize: "Minimizar",
    close: "Cerrar",
    bell: {
      label: "Notificaciones",
      clearAll: "Borrar todo",
      empty: "Aún no hay notificaciones",
      now: "ahora"
    }
  },
  a = {
    roulette: "Ruleta",
    drops: "Cajas",
    battles: "Batallas",
    account: "Cuenta",
    redeem: "Canjear",
    referrals: "Referidos",
    appearance: "Apariencia",
    language: "Idioma",
    home: "Inicio",
    library: "Biblioteca",
    shop: "Tienda",
    casino: "Casino",
    return: "Volver",
    settings: "Configuración",
    support: "Soporte"
  },
  i = {
    title: "¿Cerrar sesión?",
    body: "Tendrás que volver a iniciar sesión para usar Sovereign en este dispositivo.",
    cancel: "Cancelar",
    confirm: "Cerrar sesión"
  },
  r = {
    maintenance: "Mantenimiento",
    launcherUnavailable: "Launcher no disponible",
    updateRequired: {
      title: "Actualización necesaria",
      body: "Actualiza el launcher a la versión {{version}} o posterior."
    },
    dismiss: "Descartar"
  },
  n = {
    defaultTitle: {
      success: "Hecho",
      gift: "Regalo recibido",
      warning: "Atención",
      error: "Algo salió mal"
    },
    region: "Notificaciones",
    dismiss: "Descartar notificación",
    invite: {
      title: "Invitación a batalla",
      message: "{{name}} te invitó a una batalla {{format}}",
      join: "Unirse por",
      view: "Ver",
      notEnough: "No tienes suficientes paVos"
    },
    partyInvite: {
      title: "{{name}} quiere jugar",
      message: "Invitación al grupo",
      launch: "Iniciar",
      mode: {
        solo: "Solo",
        duos: "Dúos",
        trios: "Tríos",
        squads: "Escuadrones",
        party: "Grupo"
      }
    },
    noSpace: {
      title: "No hay espacio suficiente en {{drive}}",
      message: "Borra algunos de tus archivos para liberar {{amount}} GB. La actualización va a continuar sola."
    },
    support: {
      reply: "Nueva respuesta en el ticket #{{number}}",
      closed: "El ticket #{{number}} está cerrado",
      closedMessage: "Escribe en él si todavía necesitas ayuda.",
      open: "Abrir ticket"
    }
  },
  o = {
    close: "Cerrar"
  },
  t = {
    purchase: "Comprar",
    confirm: "¿Confirmar?",
    owned: "Adquirido"
  },
  s = {
    installFailed: "The launcher update could not be installed. Restart the launcher to try again."
  },
  c = {
    joining: "Entrando a la partida como espectador.",
    expired: "Este enlace de espectador venció. Vuelve a iniciarlo desde el panel de administración.",
    refused: "No se pudo ver esta partida."
  },
  l = {
    frame: e,
    nav: a,
    logoutConfirm: i,
    statusBanner: r,
    notification: n,
    modal: o,
    heldButton: t,
    updater: s,
    spectate: c
  };
export {
  l as
  default, e as frame, t as heldButton, i as logoutConfirm, o as modal, a as nav, n as notification, c as spectate, r as statusBanner, s as updater
};
